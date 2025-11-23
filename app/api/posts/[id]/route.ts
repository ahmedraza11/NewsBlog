import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getAuthSession, canEditAllPosts, canPublishPosts } from '@/lib/auth';
import { z } from 'zod';
import { calculateReadingTime, generateSlug } from '@/lib/utils';

const updatePostSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  slug: z.string().min(1).optional(),
  excerpt: z.string().min(10).max(500).optional(),
  content: z.string().min(1).optional(),
  postType: z.enum(['STANDARD', 'FEATURE_STORY', 'NEWS', 'OPINION', 'PHOTO_ESSAY', 'VIDEO', 'LIVE_BLOG']).optional(),
  status: z.enum(['DRAFT', 'PENDING_REVIEW', 'SCHEDULED', 'PUBLISHED', 'ARCHIVED']).optional(),
  visibility: z.enum(['PUBLIC', 'PRIVATE', 'PASSWORD_PROTECTED']).optional(),
  categories: z.array(z.string()).optional(),
  tags: z.array(z.string()).optional(),
  featuredImage: z.string().optional(),
  featuredImageAlt: z.string().optional(),
  isSticky: z.boolean().optional(),
  isBreakingNews: z.boolean().optional(),
  allowComments: z.boolean().optional(),
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
  scheduledAt: z.string().optional(),
});

// GET /api/posts/[id] - Get a single post
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const post = await prisma.post.findUnique({
      where: { id: params.id },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            nameUrdu: true,
            nameArabic: true,
            username: true,
            image: true,
            bio: true,
            bioUrdu: true,
            bioArabic: true,
            twitter: true,
            facebook: true,
          },
        },
        categories: {
          include: {
            category: true,
          },
        },
        tags: {
          include: {
            tag: true,
          },
        },
        revisions: {
          orderBy: {
            createdAt: 'desc',
          },
          take: 10,
        },
      },
    });

    if (!post) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 });
    }

    return NextResponse.json(post);
  } catch (error) {
    console.error('Error fetching post:', error);
    return NextResponse.json(
      { error: 'Failed to fetch post' },
      { status: 500 }
    );
  }
}

// PUT /api/posts/[id] - Update a post
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getAuthSession();

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const post = await prisma.post.findUnique({
      where: { id: params.id },
    });

    if (!post) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 });
    }

    // Check permissions
    const canEdit = canEditAllPosts(session.user.role) || post.authorId === session.user.id;
    if (!canEdit) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();
    const validatedData = updatePostSchema.parse(body);

    // Create revision before updating
    await prisma.postRevision.create({
      data: {
        postId: post.id,
        title: post.title,
        content: post.content,
        excerpt: post.excerpt,
      },
    });

    // Check permissions for publishing
    if (validatedData.status === 'PUBLISHED' && !canPublishPosts(session.user.role)) {
      validatedData.status = 'PENDING_REVIEW';
    }

    // Calculate reading time if content changed
    const readingTime = validatedData.content
      ? calculateReadingTime(validatedData.content)
      : undefined;

    // Update categories
    if (validatedData.categories) {
      // Remove existing categories
      await prisma.categoriesOnPosts.deleteMany({
        where: { postId: post.id },
      });

      // Add new categories
      await prisma.categoriesOnPosts.createMany({
        data: validatedData.categories.map((categoryId) => ({
          postId: post.id,
          categoryId,
        })),
      });
    }

    // Update tags
    if (validatedData.tags) {
      // Remove existing tags
      await prisma.tagsOnPosts.deleteMany({
        where: { postId: post.id },
      });

      // Add new tags
      for (const tagName of validatedData.tags) {
        const tagSlug = generateSlug(tagName);

        const tag = await prisma.tag.upsert({
          where: { slug: tagSlug },
          update: {},
          create: {
            name: tagName,
            slug: tagSlug,
          },
        });

        await prisma.tagsOnPosts.create({
          data: {
            postId: post.id,
            tagId: tag.id,
          },
        });
      }
    }

    // Update the post
    const updatedPost = await prisma.post.update({
      where: { id: params.id },
      data: {
        title: validatedData.title,
        slug: validatedData.slug,
        excerpt: validatedData.excerpt,
        content: validatedData.content,
        postType: validatedData.postType,
        status: validatedData.status,
        visibility: validatedData.visibility,
        featuredImage: validatedData.featuredImage,
        featuredImageAlt: validatedData.featuredImageAlt,
        isSticky: validatedData.isSticky,
        isBreakingNews: validatedData.isBreakingNews,
        allowComments: validatedData.allowComments,
        metaTitle: validatedData.metaTitle,
        metaDescription: validatedData.metaDescription,
        readingTime,
        publishedAt:
          validatedData.status === 'PUBLISHED' && !post.publishedAt
            ? new Date()
            : undefined,
        scheduledAt: validatedData.scheduledAt
          ? new Date(validatedData.scheduledAt)
          : undefined,
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            username: true,
          },
        },
        categories: {
          include: {
            category: true,
          },
        },
        tags: {
          include: {
            tag: true,
          },
        },
      },
    });

    // Create audit log
    await prisma.auditLog.create({
      data: {
        action: 'UPDATE',
        entity: 'post',
        entityId: post.id,
        userId: session.user.id,
        details: {
          changes: validatedData,
        },
      },
    });

    return NextResponse.json(updatedPost);
  } catch (error) {
    console.error('Error updating post:', error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation error', details: error.errors },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to update post' },
      { status: 500 }
    );
  }
}

// DELETE /api/posts/[id] - Delete a post
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getAuthSession();

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const post = await prisma.post.findUnique({
      where: { id: params.id },
    });

    if (!post) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 });
    }

    // Check permissions - only admins or post owner (for drafts) can delete
    const canDelete =
      canEditAllPosts(session.user.role) ||
      (post.authorId === session.user.id && post.status === 'DRAFT');

    if (!canDelete) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    // Delete related records first
    await prisma.categoriesOnPosts.deleteMany({
      where: { postId: post.id },
    });

    await prisma.tagsOnPosts.deleteMany({
      where: { postId: post.id },
    });

    await prisma.postRevision.deleteMany({
      where: { postId: post.id },
    });

    await prisma.comment.deleteMany({
      where: { postId: post.id },
    });

    await prisma.postAnalytics.deleteMany({
      where: { postId: post.id },
    });

    // Delete the post
    await prisma.post.delete({
      where: { id: params.id },
    });

    // Create audit log
    await prisma.auditLog.create({
      data: {
        action: 'DELETE',
        entity: 'post',
        entityId: post.id,
        userId: session.user.id,
        details: {
          title: post.title,
        },
      },
    });

    return NextResponse.json({ message: 'Post deleted successfully' });
  } catch (error) {
    console.error('Error deleting post:', error);
    return NextResponse.json(
      { error: 'Failed to delete post' },
      { status: 500 }
    );
  }
}
