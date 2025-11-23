import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getAuthSession, canPublishPosts, canEditAllPosts } from '@/lib/auth';
import { z } from 'zod';
import { calculateReadingTime, generateSlug } from '@/lib/utils';

const createPostSchema = z.object({
  title: z.string().min(1).max(200),
  slug: z.string().min(1).optional(),
  excerpt: z.string().min(10).max(500),
  content: z.string().min(1),
  language: z.enum(['ur', 'ar']),
  postType: z.enum(['STANDARD', 'FEATURE_STORY', 'NEWS', 'OPINION', 'PHOTO_ESSAY', 'VIDEO', 'LIVE_BLOG']).default('STANDARD'),
  status: z.enum(['DRAFT', 'PENDING_REVIEW', 'SCHEDULED', 'PUBLISHED']).default('DRAFT'),
  visibility: z.enum(['PUBLIC', 'PRIVATE', 'PASSWORD_PROTECTED']).default('PUBLIC'),
  categories: z.array(z.string()).optional(),
  tags: z.array(z.string()).optional(),
  featuredImage: z.string().optional(),
  featuredImageAlt: z.string().optional(),
  isSticky: z.boolean().default(false),
  isBreakingNews: z.boolean().default(false),
  allowComments: z.boolean().default(true),
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
  scheduledAt: z.string().optional(),
});

// GET /api/posts - List all posts
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const status = searchParams.get('status');
    const language = searchParams.get('language');
    const categoryId = searchParams.get('category');
    const authorId = searchParams.get('author');
    const search = searchParams.get('search');

    const where: any = {};

    if (status && status !== 'all') {
      where.status = status;
    }

    if (language && language !== 'all') {
      where.language = language;
    }

    if (categoryId) {
      where.categories = {
        some: {
          categoryId,
        },
      };
    }

    if (authorId) {
      where.authorId = authorId;
    }

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { content: { contains: search, mode: 'insensitive' } },
      ];
    }

    const [posts, total] = await Promise.all([
      prisma.post.findMany({
        where,
        include: {
          author: {
            select: {
              id: true,
              name: true,
              username: true,
              image: true,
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
        orderBy: {
          createdAt: 'desc',
        },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.post.count({ where }),
    ]);

    return NextResponse.json({
      posts,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Error fetching posts:', error);
    return NextResponse.json(
      { error: 'Failed to fetch posts' },
      { status: 500 }
    );
  }
}

// POST /api/posts - Create a new post
export async function POST(request: NextRequest) {
  try {
    const session = await getAuthSession();

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const validatedData = createPostSchema.parse(body);

    // Generate slug if not provided
    const slug = validatedData.slug || generateSlug(validatedData.title);

    // Check for duplicate slug
    const existingPost = await prisma.post.findUnique({
      where: {
        slug_language: {
          slug,
          language: validatedData.language,
        },
      },
    });

    if (existingPost) {
      return NextResponse.json(
        { error: 'A post with this slug already exists' },
        { status: 400 }
      );
    }

    // Check permissions for publishing
    if (validatedData.status === 'PUBLISHED' && !canPublishPosts(session.user.role)) {
      validatedData.status = 'PENDING_REVIEW';
    }

    // Calculate reading time
    const readingTime = calculateReadingTime(validatedData.content);

    // Create the post
    const post = await prisma.post.create({
      data: {
        title: validatedData.title,
        slug,
        excerpt: validatedData.excerpt,
        content: validatedData.content,
        language: validatedData.language,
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
        authorId: session.user.id,
        publishedAt: validatedData.status === 'PUBLISHED' ? new Date() : null,
        scheduledAt: validatedData.scheduledAt ? new Date(validatedData.scheduledAt) : null,
        categories: validatedData.categories
          ? {
              create: validatedData.categories.map((categoryId) => ({
                categoryId,
              })),
            }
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
      },
    });

    // Handle tags (create if they don't exist)
    if (validatedData.tags && validatedData.tags.length > 0) {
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

    // Create audit log
    await prisma.auditLog.create({
      data: {
        action: 'CREATE',
        entity: 'post',
        entityId: post.id,
        userId: session.user.id,
        details: {
          title: post.title,
          status: post.status,
        },
      },
    });

    return NextResponse.json(post, { status: 201 });
  } catch (error) {
    console.error('Error creating post:', error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation error', details: error.errors },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to create post' },
      { status: 500 }
    );
  }
}
