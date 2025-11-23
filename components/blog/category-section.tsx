import Link from 'next/link';
import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatDate } from '@/lib/utils';

interface CategorySectionProps {
  locale: string;
  title: string;
  categorySlug: string;
  showViewAll?: boolean;
}

// Placeholder data - in production, this would come from the database
const samplePosts = [
  {
    id: '1',
    title: 'خبر کا عنوان یہاں آئے گا',
    titleAr: 'عنوان الخبر هنا',
    titleEn: 'News title will appear here',
    excerpt: 'خبر کا خلاصہ یہاں نظر آئے گا۔ یہ ایک مختصر تعارف ہے۔',
    excerptAr: 'ملخص الخبر سيظهر هنا. هذه مقدمة موجزة.',
    excerptEn: 'News summary will appear here. This is a brief introduction.',
    slug: 'sample-post-1',
    author: { name: 'مصنف', nameAr: 'الكاتب', nameEn: 'Author' },
    publishedAt: new Date('2024-03-15'),
    featuredImage: 'https://images.unsplash.com/photo-1495020689067-958852a7765e?w=400',
    readingTime: 5,
  },
  {
    id: '2',
    title: 'دوسری خبر کا عنوان',
    titleAr: 'عنوان الخبر الثاني',
    titleEn: 'Second news title',
    excerpt: 'دوسری خبر کا خلاصہ۔ یہ بھی ایک مختصر تعارف ہے۔',
    excerptAr: 'ملخص الخبر الثاني. هذه أيضاً مقدمة موجزة.',
    excerptEn: 'Second news summary. This is also a brief introduction.',
    slug: 'sample-post-2',
    author: { name: 'مصنف', nameAr: 'الكاتب', nameEn: 'Author' },
    publishedAt: new Date('2024-03-14'),
    featuredImage: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=400',
    readingTime: 3,
  },
  {
    id: '3',
    title: 'تیسری خبر کا عنوان',
    titleAr: 'عنوان الخبر الثالث',
    titleEn: 'Third news title',
    excerpt: 'تیسری خبر کا خلاصہ۔ مزید تفصیلات کے لیے کلک کریں۔',
    excerptAr: 'ملخص الخبر الثالث. انقر لمزيد من التفاصيل.',
    excerptEn: 'Third news summary. Click for more details.',
    slug: 'sample-post-3',
    author: { name: 'مصنف', nameAr: 'الكاتب', nameEn: 'Author' },
    publishedAt: new Date('2024-03-13'),
    featuredImage: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=400',
    readingTime: 4,
  },
  {
    id: '4',
    title: 'چوتھی خبر کا عنوان',
    titleAr: 'عنوان الخبر الرابع',
    titleEn: 'Fourth news title',
    excerpt: 'چوتھی خبر کا خلاصہ۔ یہ آخری خبر ہے۔',
    excerptAr: 'ملخص الخبر الرابع. هذا هو الخبر الأخير.',
    excerptEn: 'Fourth news summary. This is the last news.',
    slug: 'sample-post-4',
    author: { name: 'مصنف', nameAr: 'الكاتب', nameEn: 'Author' },
    publishedAt: new Date('2024-03-12'),
    featuredImage: 'https://images.unsplash.com/photo-1508921340878-ba53e1f016ec?w=400',
    readingTime: 6,
  },
];

function getLocalizedContent(post: typeof samplePosts[0], locale: string, field: 'title' | 'excerpt') {
  if (locale === 'ur') return field === 'title' ? post.title : post.excerpt;
  if (locale === 'ar') return field === 'title' ? post.titleAr : post.excerptAr;
  return field === 'title' ? post.titleEn : post.excerptEn;
}

function getLocalizedAuthorName(author: typeof samplePosts[0]['author'], locale: string) {
  if (locale === 'ur') return author.name;
  if (locale === 'ar') return author.nameAr;
  return author.nameEn;
}

export async function CategorySection({
  locale,
  title,
  categorySlug,
  showViewAll = false,
}: CategorySectionProps) {
  const t = await getTranslations({ locale, namespace: 'home' });
  const tCommon = await getTranslations({ locale, namespace: 'common' });
  const isRTL = locale === 'ur' || locale === 'ar';

  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">{title}</h2>
        {showViewAll && (
          <Button variant="ghost" asChild className="gap-2">
            <Link href={`/${locale}/category/${categorySlug}`}>
              {t('viewAll')}
              {isRTL ? (
                <ArrowLeft className="h-4 w-4" />
              ) : (
                <ArrowRight className="h-4 w-4" />
              )}
            </Link>
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Featured Post */}
        <Link
          href={`/${locale}/post/${samplePosts[0].slug}`}
          className="group"
        >
          <Card className="overflow-hidden h-full">
            <div className="relative aspect-[16/9]">
              <Image
                src={samplePosts[0].featuredImage}
                alt={getLocalizedContent(samplePosts[0], locale, 'title')}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <CardContent className="p-4">
              <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                {getLocalizedContent(samplePosts[0], locale, 'title')}
              </h3>
              <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
                {getLocalizedContent(samplePosts[0], locale, 'excerpt')}
              </p>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span>{getLocalizedAuthorName(samplePosts[0].author, locale)}</span>
                <span>•</span>
                <time dateTime={samplePosts[0].publishedAt.toISOString()}>
                  {formatDate(samplePosts[0].publishedAt, locale)}
                </time>
                <span>•</span>
                <span>{tCommon('readingTime', { minutes: samplePosts[0].readingTime })}</span>
              </div>
            </CardContent>
          </Card>
        </Link>

        {/* List of Posts */}
        <div className="space-y-4">
          {samplePosts.slice(1).map((post) => (
            <Link
              key={post.id}
              href={`/${locale}/post/${post.slug}`}
              className="group flex gap-4"
            >
              <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden">
                <Image
                  src={post.featuredImage}
                  alt={getLocalizedContent(post, locale, 'title')}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors line-clamp-2">
                  {getLocalizedContent(post, locale, 'title')}
                </h3>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <time dateTime={post.publishedAt.toISOString()}>
                    {formatDate(post.publishedAt, locale)}
                  </time>
                  <span>•</span>
                  <span>{tCommon('readingTime', { minutes: post.readingTime })}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
