'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Save,
  Eye,
  Calendar,
  Globe,
  Settings,
  ImageIcon,
  X,
  Loader2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { RichTextEditor } from '@/components/editor/rich-text-editor';
import { toast } from '@/hooks/use-toast';
import { generateSlug } from '@/lib/utils';

const postSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200),
  slug: z.string().min(1, 'Slug is required'),
  excerpt: z.string().min(10, 'Excerpt must be at least 10 characters').max(500),
  content: z.string().min(1, 'Content is required'),
  language: z.enum(['ur', 'ar']),
  postType: z.enum(['STANDARD', 'FEATURE_STORY', 'NEWS', 'OPINION', 'PHOTO_ESSAY', 'VIDEO', 'LIVE_BLOG']),
  status: z.enum(['DRAFT', 'PENDING_REVIEW', 'SCHEDULED', 'PUBLISHED']),
  visibility: z.enum(['PUBLIC', 'PRIVATE', 'PASSWORD_PROTECTED']),
  categories: z.array(z.string()),
  tags: z.array(z.string()),
  featuredImage: z.string().optional(),
  isSticky: z.boolean(),
  isBreakingNews: z.boolean(),
  allowComments: z.boolean(),
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
  scheduledAt: z.string().optional(),
});

type PostForm = z.infer<typeof postSchema>;

// Placeholder categories
const categories = [
  { id: '1', name: 'سیاست', nameEn: 'Politics' },
  { id: '2', name: 'کھیل', nameEn: 'Sports' },
  { id: '3', name: 'تفریح', nameEn: 'Entertainment' },
  { id: '4', name: 'ٹیکنالوجی', nameEn: 'Technology' },
  { id: '5', name: 'صحت', nameEn: 'Health' },
  { id: '6', name: 'تعلیم', nameEn: 'Education' },
  { id: '7', name: 'معیشت', nameEn: 'Economy' },
];

export default function NewPostPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [tagInput, setTagInput] = useState('');
  const [content, setContent] = useState('');

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<PostForm>({
    resolver: zodResolver(postSchema),
    defaultValues: {
      title: '',
      slug: '',
      excerpt: '',
      content: '',
      language: 'ur',
      postType: 'STANDARD',
      status: 'DRAFT',
      visibility: 'PUBLIC',
      categories: [],
      tags: [],
      isSticky: false,
      isBreakingNews: false,
      allowComments: true,
    },
  });

  const watchTitle = watch('title');
  const watchLanguage = watch('language');
  const watchCategories = watch('categories');
  const watchTags = watch('tags');
  const watchStatus = watch('status');

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value;
    setValue('title', title);
    setValue('slug', generateSlug(title));
  };

  const addTag = () => {
    if (tagInput.trim() && !watchTags.includes(tagInput.trim())) {
      setValue('tags', [...watchTags, tagInput.trim()]);
      setTagInput('');
    }
  };

  const removeTag = (tag: string) => {
    setValue('tags', watchTags.filter((t) => t !== tag));
  };

  const toggleCategory = (categoryId: string) => {
    if (watchCategories.includes(categoryId)) {
      setValue('categories', watchCategories.filter((c) => c !== categoryId));
    } else {
      setValue('categories', [...watchCategories, categoryId]);
    }
  };

  const onSubmit = async (data: PostForm) => {
    setIsLoading(true);

    try {
      // In production, this would be an API call
      console.log('Submitting post:', { ...data, content });

      toast({
        title: 'Success',
        description: 'Post saved successfully!',
      });

      router.push('/admin/posts');
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to save post. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">New Post</h1>
          <p className="text-muted-foreground">Create a new blog post</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" type="button">
            <Eye className="me-2 h-4 w-4" />
            Preview
          </Button>
          <Button
            type="submit"
            form="post-form"
            disabled={isLoading}
          >
            {isLoading ? (
              <Loader2 className="me-2 h-4 w-4 animate-spin" />
            ) : (
              <Save className="me-2 h-4 w-4" />
            )}
            {watchStatus === 'PUBLISHED' ? 'Publish' : 'Save Draft'}
          </Button>
        </div>
      </div>

      <form id="post-form" onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Title */}
            <Card>
              <CardContent className="pt-6 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    placeholder="Enter post title..."
                    className="text-2xl font-semibold h-14"
                    dir={watchLanguage === 'ur' || watchLanguage === 'ar' ? 'rtl' : 'ltr'}
                    {...register('title')}
                    onChange={handleTitleChange}
                  />
                  {errors.title && (
                    <p className="text-sm text-destructive">{errors.title.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="slug">Slug</Label>
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">/{watchLanguage}/post/</span>
                    <Input
                      id="slug"
                      placeholder="post-slug"
                      {...register('slug')}
                    />
                  </div>
                  {errors.slug && (
                    <p className="text-sm text-destructive">{errors.slug.message}</p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Content Editor */}
            <Card>
              <CardHeader>
                <CardTitle>Content</CardTitle>
              </CardHeader>
              <CardContent>
                <RichTextEditor
                  content={content}
                  onChange={(newContent) => {
                    setContent(newContent);
                    setValue('content', newContent);
                  }}
                  placeholder="Write your post content..."
                  direction={watchLanguage === 'ur' || watchLanguage === 'ar' ? 'rtl' : 'ltr'}
                />
                {errors.content && (
                  <p className="text-sm text-destructive mt-2">{errors.content.message}</p>
                )}
              </CardContent>
            </Card>

            {/* Excerpt */}
            <Card>
              <CardHeader>
                <CardTitle>Excerpt</CardTitle>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="Write a short summary of your post..."
                  className="min-h-[100px]"
                  dir={watchLanguage === 'ur' || watchLanguage === 'ar' ? 'rtl' : 'ltr'}
                  {...register('excerpt')}
                />
                {errors.excerpt && (
                  <p className="text-sm text-destructive mt-2">{errors.excerpt.message}</p>
                )}
              </CardContent>
            </Card>

            {/* SEO Settings */}
            <Card>
              <CardHeader>
                <CardTitle>SEO Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="metaTitle">Meta Title</Label>
                  <Input
                    id="metaTitle"
                    placeholder="SEO title (leave blank to use post title)"
                    {...register('metaTitle')}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="metaDescription">Meta Description</Label>
                  <Textarea
                    id="metaDescription"
                    placeholder="SEO description (leave blank to use excerpt)"
                    {...register('metaDescription')}
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Publish Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-4 w-4" />
                  Publish
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Status</Label>
                  <Select
                    value={watchStatus}
                    onValueChange={(value) => setValue('status', value as PostForm['status'])}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="DRAFT">Draft</SelectItem>
                      <SelectItem value="PENDING_REVIEW">Pending Review</SelectItem>
                      <SelectItem value="SCHEDULED">Scheduled</SelectItem>
                      <SelectItem value="PUBLISHED">Published</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Visibility</Label>
                  <Select
                    defaultValue="PUBLIC"
                    onValueChange={(value) => setValue('visibility', value as PostForm['visibility'])}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="PUBLIC">Public</SelectItem>
                      <SelectItem value="PRIVATE">Private</SelectItem>
                      <SelectItem value="PASSWORD_PROTECTED">Password Protected</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {watchStatus === 'SCHEDULED' && (
                  <div className="space-y-2">
                    <Label>Schedule Date</Label>
                    <Input
                      type="datetime-local"
                      {...register('scheduledAt')}
                    />
                  </div>
                )}

                <Separator />

                <div className="space-y-3">
                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <Checkbox
                      id="isSticky"
                      checked={watch('isSticky')}
                      onCheckedChange={(checked) => setValue('isSticky', !!checked)}
                    />
                    <Label htmlFor="isSticky">Sticky Post</Label>
                  </div>
                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <Checkbox
                      id="isBreakingNews"
                      checked={watch('isBreakingNews')}
                      onCheckedChange={(checked) => setValue('isBreakingNews', !!checked)}
                    />
                    <Label htmlFor="isBreakingNews">Breaking News</Label>
                  </div>
                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <Checkbox
                      id="allowComments"
                      checked={watch('allowComments')}
                      onCheckedChange={(checked) => setValue('allowComments', !!checked)}
                    />
                    <Label htmlFor="allowComments">Allow Comments</Label>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Language */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  Language
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Select
                  value={watchLanguage}
                  onValueChange={(value) => setValue('language', value as PostForm['language'])}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ur">اردو (Urdu)</SelectItem>
                    <SelectItem value="ar">العربية (Arabic)</SelectItem>
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>

            {/* Post Type */}
            <Card>
              <CardHeader>
                <CardTitle>Post Type</CardTitle>
              </CardHeader>
              <CardContent>
                <Select
                  defaultValue="STANDARD"
                  onValueChange={(value) => setValue('postType', value as PostForm['postType'])}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="STANDARD">Standard Article</SelectItem>
                    <SelectItem value="FEATURE_STORY">Feature Story</SelectItem>
                    <SelectItem value="NEWS">News Article</SelectItem>
                    <SelectItem value="OPINION">Opinion</SelectItem>
                    <SelectItem value="PHOTO_ESSAY">Photo Essay</SelectItem>
                    <SelectItem value="VIDEO">Video</SelectItem>
                    <SelectItem value="LIVE_BLOG">Live Blog</SelectItem>
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>

            {/* Featured Image */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ImageIcon className="h-4 w-4" />
                  Featured Image
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed rounded-lg p-6 text-center">
                  <ImageIcon className="h-10 w-10 mx-auto text-muted-foreground mb-2" />
                  <p className="text-sm text-muted-foreground mb-2">
                    Click to upload or drag and drop
                  </p>
                  <Button variant="outline" size="sm" type="button">
                    Select Image
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Categories */}
            <Card>
              <CardHeader>
                <CardTitle>Categories</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 max-h-[200px] overflow-y-auto">
                  {categories.map((category) => (
                    <div key={category.id} className="flex items-center space-x-2 rtl:space-x-reverse">
                      <Checkbox
                        id={`cat-${category.id}`}
                        checked={watchCategories.includes(category.id)}
                        onCheckedChange={() => toggleCategory(category.id)}
                      />
                      <Label htmlFor={`cat-${category.id}`}>{category.name}</Label>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Tags */}
            <Card>
              <CardHeader>
                <CardTitle>Tags</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex gap-2">
                  <Input
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    placeholder="Add tag..."
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addTag();
                      }
                    }}
                  />
                  <Button type="button" variant="outline" onClick={addTag}>
                    Add
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {watchTags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="gap-1">
                      {tag}
                      <button
                        type="button"
                        onClick={() => removeTag(tag)}
                        className="ms-1 hover:text-destructive"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
}
