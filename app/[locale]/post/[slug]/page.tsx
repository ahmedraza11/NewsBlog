import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import {
  Facebook,
  Twitter,
  Linkedin,
  Link as LinkIcon,
  Clock,
  Eye,
  MessageSquare,
  Calendar,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';
import { Header } from '@/components/blog/header';
import { Footer } from '@/components/blog/footer';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatDate, formatNumber } from '@/lib/utils';

interface PostPageProps {
  params: {
    locale: string;
    slug: string;
  };
}

// Placeholder data - in production, fetch from database
const post = {
  id: '1',
  title: 'پاکستان میں تعلیم کا مستقبل: نئے چیلنجز اور امکانات',
  titleAr: 'مستقبل التعليم في باكستان: تحديات وفرص جديدة',
  titleEn: 'The Future of Education in Pakistan: New Challenges and Opportunities',
  content: `
    <p>پاکستان میں تعلیمی نظام کو درپیش چیلنجز اور ان کے حل کے لیے نئے امکانات کا جائزہ۔</p>

    <h2>تعارف</h2>
    <p>تعلیم کسی بھی ملک کی ترقی کی بنیاد ہے۔ پاکستان میں تعلیمی نظام کو کئی چیلنجز کا سامنا ہے۔ اس مضمون میں ہم ان چیلنجز اور ان کے ممکنہ حل پر بات کریں گے۔</p>

    <h2>موجودہ چیلنجز</h2>
    <p>پاکستان میں تعلیمی نظام کو درج ذیل چیلنجز کا سامنا ہے:</p>
    <ul>
      <li>اسکولوں سے باہر بچوں کی بڑی تعداد</li>
      <li>تعلیم کا معیار</li>
      <li>اساتذہ کی تربیت</li>
      <li>بنیادی ڈھانچے کی کمی</li>
      <li>صنفی تفاوت</li>
    </ul>

    <h2>نئے امکانات</h2>
    <p>ٹیکنالوجی اور جدید طریقوں سے تعلیمی نظام کو بہتر بنایا جا سکتا ہے۔ آن لائن تعلیم، ڈیجیٹل لرننگ، اور جدید نصاب سے طلباء کو بہتر تعلیم فراہم کی جا سکتی ہے۔</p>

    <blockquote>
      <p>"تعلیم وہ طاقت ہے جو دنیا کو بدل سکتی ہے۔" - نیلسن منڈیلا</p>
    </blockquote>

    <h2>نتیجہ</h2>
    <p>پاکستان میں تعلیمی نظام کو بہتر بنانے کے لیے مشترکہ کوشش کی ضرورت ہے۔ حکومت، نجی شعبے، اور سول سوسائٹی کو مل کر کام کرنا ہوگا۔</p>
  `,
  excerpt: 'پاکستان میں تعلیمی نظام کو درپیش چیلنجز اور ان کے حل کے لیے نئے امکانات کا جائزہ۔',
  slug: 'future-of-education-pakistan',
  featuredImage: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200',
  featuredImageAlt: 'تعلیم کا مستقبل',
  author: {
    id: '1',
    name: 'علی احمد',
    nameEn: 'Ali Ahmad',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
    bio: 'علی احمد ایک تجربہ کار صحافی ہیں جو تعلیم اور سماجی مسائل پر لکھتے ہیں۔',
    twitter: 'aliahmad',
  },
  categories: [
    { id: '1', name: 'تعلیم', slug: 'education' },
  ],
  tags: [
    { id: '1', name: 'تعلیم', slug: 'education' },
    { id: '2', name: 'پاکستان', slug: 'pakistan' },
    { id: '3', name: 'ترقی', slug: 'development' },
  ],
  publishedAt: new Date('2024-03-15'),
  updatedAt: new Date('2024-03-16'),
  readingTime: 5,
  viewCount: 1520,
  commentCount: 23,
  language: 'ur',
};

const relatedPosts = [
  {
    id: '2',
    title: 'پاکستان میں خواتین کی تعلیم',
    slug: 'women-education-pakistan',
    featuredImage: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=400',
    publishedAt: new Date('2024-03-14'),
  },
  {
    id: '3',
    title: 'ڈیجیٹل لرننگ کا کردار',
    slug: 'digital-learning-role',
    featuredImage: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=400',
    publishedAt: new Date('2024-03-13'),
  },
  {
    id: '4',
    title: 'اعلیٰ تعلیم کے مسائل',
    slug: 'higher-education-issues',
    featuredImage: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400',
    publishedAt: new Date('2024-03-12'),
  },
];

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  // In production, fetch post from database
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.publishedAt.toISOString(),
      authors: [post.author.name],
      images: [
        {
          url: post.featuredImage,
          width: 1200,
          height: 630,
          alt: post.featuredImageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [post.featuredImage],
    },
  };
}

export default async function PostPage({ params: { locale, slug } }: PostPageProps) {
  const t = await getTranslations({ locale, namespace: 'post' });
  const tCommon = await getTranslations({ locale, namespace: 'common' });
  const isRTL = locale === 'ur' || locale === 'ar';

  // In production, fetch post from database
  // const post = await getPost(slug, locale);
  // if (!post) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    image: post.featuredImage,
    datePublished: post.publishedAt.toISOString(),
    dateModified: post.updatedAt.toISOString(),
    author: {
      '@type': 'Person',
      name: post.author.name,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="min-h-screen bg-background">
        <Header locale={locale} />

        <main className="container mx-auto px-4 py-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <Link href={`/${locale}`} className="hover:text-foreground">
              {tCommon('home')}
            </Link>
            {isRTL ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
            <Link
              href={`/${locale}/category/${post.categories[0].slug}`}
              className="hover:text-foreground"
            >
              {post.categories[0].name}
            </Link>
            {isRTL ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
            <span className="text-foreground">{post.title}</span>
          </nav>

          <article className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Categories */}
              <div className="flex gap-2 mb-4">
                {post.categories.map((category) => (
                  <Link key={category.id} href={`/${locale}/category/${category.slug}`}>
                    <Badge variant="destructive">{category.name}</Badge>
                  </Link>
                ))}
              </div>

              {/* Title */}
              <h1 className="text-3xl md:text-4xl font-bold mb-4">{post.title}</h1>

              {/* Meta */}
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
                <div className="flex items-center gap-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={post.author.image} alt={post.author.name} />
                    <AvatarFallback>{post.author.name[0]}</AvatarFallback>
                  </Avatar>
                  <Link
                    href={`/${locale}/author/${post.author.id}`}
                    className="font-medium hover:text-foreground"
                  >
                    {post.author.name}
                  </Link>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <time dateTime={post.publishedAt.toISOString()}>
                    {formatDate(post.publishedAt, locale)}
                  </time>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{tCommon('readingTime', { minutes: post.readingTime })}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Eye className="h-4 w-4" />
                  <span>{formatNumber(post.viewCount, locale)}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MessageSquare className="h-4 w-4" />
                  <span>{post.commentCount}</span>
                </div>
              </div>

              {/* Featured Image */}
              <div className="relative aspect-video mb-8 rounded-lg overflow-hidden">
                <Image
                  src={post.featuredImage}
                  alt={post.featuredImageAlt}
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* Content */}
              <div
                className="prose prose-lg max-w-none mb-8"
                dir={isRTL ? 'rtl' : 'ltr'}
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                {post.tags.map((tag) => (
                  <Link key={tag.id} href={`/${locale}/tag/${tag.slug}`}>
                    <Badge variant="outline" className="hover:bg-accent">
                      #{tag.name}
                    </Badge>
                  </Link>
                ))}
              </div>

              {/* Share */}
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle>{t('sharePost')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-2">
                    <Button variant="outline" size="icon">
                      <Facebook className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon">
                      <Twitter className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon">
                      <Linkedin className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon">
                      <LinkIcon className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Author Bio */}
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle>{t('authorBio')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-start gap-4">
                    <Avatar className="h-16 w-16">
                      <AvatarImage src={post.author.image} alt={post.author.name} />
                      <AvatarFallback>{post.author.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <Link
                        href={`/${locale}/author/${post.author.id}`}
                        className="text-lg font-bold hover:text-primary"
                      >
                        {post.author.name}
                      </Link>
                      <p className="text-muted-foreground mt-1">{post.author.bio}</p>
                      {post.author.twitter && (
                        <a
                          href={`https://twitter.com/${post.author.twitter}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 mt-2 text-sm text-primary hover:underline"
                        >
                          <Twitter className="h-4 w-4" />
                          @{post.author.twitter}
                        </a>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Related Posts */}
              <Card>
                <CardHeader>
                  <CardTitle>{t('relatedPosts')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {relatedPosts.map((relatedPost) => (
                      <Link
                        key={relatedPost.id}
                        href={`/${locale}/post/${relatedPost.slug}`}
                        className="group"
                      >
                        <div className="relative aspect-video rounded-lg overflow-hidden mb-2">
                          <Image
                            src={relatedPost.featuredImage}
                            alt={relatedPost.title}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                        <h3 className="font-semibold group-hover:text-primary transition-colors line-clamp-2">
                          {relatedPost.title}
                        </h3>
                        <time className="text-sm text-muted-foreground">
                          {formatDate(relatedPost.publishedAt, locale)}
                        </time>
                      </Link>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* Table of Contents */}
                <Card>
                  <CardHeader>
                    <CardTitle>{t('tableOfContents')}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <nav className="space-y-2">
                      <a href="#intro" className="block text-sm hover:text-primary">
                        تعارف
                      </a>
                      <a href="#challenges" className="block text-sm hover:text-primary">
                        موجودہ چیلنجز
                      </a>
                      <a href="#opportunities" className="block text-sm hover:text-primary">
                        نئے امکانات
                      </a>
                      <a href="#conclusion" className="block text-sm hover:text-primary">
                        نتیجہ
                      </a>
                    </nav>
                  </CardContent>
                </Card>

                {/* Newsletter */}
                <Card>
                  <CardHeader>
                    <CardTitle>
                      {locale === 'ur' ? 'نیوز لیٹر' : locale === 'ar' ? 'النشرة الإخبارية' : 'Newsletter'}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      {locale === 'ur'
                        ? 'تازہ ترین خبریں اپنے ای میل میں حاصل کریں'
                        : locale === 'ar'
                        ? 'احصل على آخر الأخبار في بريدك الإلكتروني'
                        : 'Get the latest news in your inbox'}
                    </p>
                    <form className="space-y-2">
                      <input
                        type="email"
                        placeholder={
                          locale === 'ur'
                            ? 'ای میل درج کریں'
                            : locale === 'ar'
                            ? 'أدخل بريدك الإلكتروني'
                            : 'Enter your email'
                        }
                        className="w-full px-3 py-2 border rounded-md"
                      />
                      <Button type="submit" className="w-full">
                        {locale === 'ur' ? 'سبسکرائب کریں' : locale === 'ar' ? 'اشترك' : 'Subscribe'}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </aside>
          </article>
        </main>

        <Footer locale={locale} />
      </div>
    </>
  );
}
