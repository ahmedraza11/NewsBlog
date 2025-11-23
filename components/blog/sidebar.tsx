import Link from 'next/link';
import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { formatDate } from '@/lib/utils';

interface SidebarProps {
  locale: string;
}

// Placeholder data
const popularPosts = [
  {
    id: '1',
    title: 'مقبول خبر کا عنوان',
    titleAr: 'عنوان الخبر الشائع',
    titleEn: 'Popular news title',
    slug: 'popular-post-1',
    publishedAt: new Date('2024-03-15'),
    viewCount: 1520,
    featuredImage: 'https://images.unsplash.com/photo-1495020689067-958852a7765e?w=200',
  },
  {
    id: '2',
    title: 'دوسری مقبول خبر',
    titleAr: 'الخبر الشائع الثاني',
    titleEn: 'Second popular news',
    slug: 'popular-post-2',
    publishedAt: new Date('2024-03-14'),
    viewCount: 1340,
    featuredImage: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=200',
  },
  {
    id: '3',
    title: 'تیسری مقبول خبر',
    titleAr: 'الخبر الشائع الثالث',
    titleEn: 'Third popular news',
    slug: 'popular-post-3',
    publishedAt: new Date('2024-03-13'),
    viewCount: 980,
    featuredImage: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=200',
  },
  {
    id: '4',
    title: 'چوتھی مقبول خبر',
    titleAr: 'الخبر الشائع الرابع',
    titleEn: 'Fourth popular news',
    slug: 'popular-post-4',
    publishedAt: new Date('2024-03-12'),
    viewCount: 750,
    featuredImage: 'https://images.unsplash.com/photo-1508921340878-ba53e1f016ec?w=200',
  },
];

const categories = [
  { name: 'سیاست', nameAr: 'السياسة', nameEn: 'Politics', slug: 'politics', count: 45 },
  { name: 'کھیل', nameAr: 'الرياضة', nameEn: 'Sports', slug: 'sports', count: 38 },
  { name: 'تفریح', nameAr: 'الترفيه', nameEn: 'Entertainment', slug: 'entertainment', count: 32 },
  { name: 'ٹیکنالوجی', nameAr: 'التكنولوجيا', nameEn: 'Technology', slug: 'technology', count: 28 },
  { name: 'صحت', nameAr: 'الصحة', nameEn: 'Health', slug: 'health', count: 25 },
  { name: 'تعلیم', nameAr: 'التعليم', nameEn: 'Education', slug: 'education', count: 22 },
];

const tags = [
  { name: 'پاکستان', nameAr: 'باكستان', nameEn: 'Pakistan', slug: 'pakistan' },
  { name: 'کرکٹ', nameAr: 'الكريكيت', nameEn: 'Cricket', slug: 'cricket' },
  { name: 'معیشت', nameAr: 'الاقتصاد', nameEn: 'Economy', slug: 'economy' },
  { name: 'سیاست', nameAr: 'السياسة', nameEn: 'Politics', slug: 'politics' },
  { name: 'تعلیم', nameAr: 'التعليم', nameEn: 'Education', slug: 'education' },
  { name: 'صحت', nameAr: 'الصحة', nameEn: 'Health', slug: 'health' },
  { name: 'ٹیکنالوجی', nameAr: 'التكنولوجيا', nameEn: 'Technology', slug: 'technology' },
  { name: 'کھیل', nameAr: 'الرياضة', nameEn: 'Sports', slug: 'sports' },
];

function getLocalizedContent(item: { title?: string; titleAr?: string; titleEn?: string; name?: string; nameAr?: string; nameEn?: string }, locale: string) {
  if (locale === 'ur') return item.title || item.name;
  if (locale === 'ar') return item.titleAr || item.nameAr;
  return item.titleEn || item.nameEn;
}

export async function Sidebar({ locale }: SidebarProps) {
  const t = await getTranslations({ locale, namespace: 'home' });
  const tNewsletter = await getTranslations({ locale, namespace: 'newsletter' });
  const tCategories = await getTranslations({ locale, namespace: 'categories' });
  const tCommon = await getTranslations({ locale, namespace: 'common' });

  return (
    <div className="space-y-8 sticky top-24">
      {/* Newsletter */}
      <Card>
        <CardHeader>
          <CardTitle>{tNewsletter('title')}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">
            {tNewsletter('description')}
          </p>
          <form className="space-y-2">
            <Input
              type="email"
              placeholder={tNewsletter('emailPlaceholder')}
            />
            <Button type="submit" className="w-full">
              {tNewsletter('subscribe')}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Popular Posts */}
      <Card>
        <CardHeader>
          <CardTitle>{t('popular')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {popularPosts.map((post, index) => (
            <div key={post.id}>
              <Link
                href={`/${locale}/post/${post.slug}`}
                className="group flex gap-3"
              >
                <div className="relative w-16 h-16 flex-shrink-0 rounded overflow-hidden">
                  <Image
                    src={post.featuredImage}
                    alt={getLocalizedContent(post, locale) || ''}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold group-hover:text-primary transition-colors line-clamp-2">
                    {getLocalizedContent(post, locale)}
                  </h4>
                  <p className="text-xs text-muted-foreground mt-1">
                    {tCommon('views', { count: post.viewCount })}
                  </p>
                </div>
              </Link>
              {index < popularPosts.length - 1 && <Separator className="mt-4" />}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Categories */}
      <Card>
        <CardHeader>
          <CardTitle>{tCategories('all')}</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/${locale}/category/${category.slug}`}
                  className="flex items-center justify-between py-1 text-sm hover:text-primary transition-colors"
                >
                  <span>{getLocalizedContent(category, locale)}</span>
                  <Badge variant="secondary">{category.count}</Badge>
                </Link>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Tags */}
      <Card>
        <CardHeader>
          <CardTitle>
            {locale === 'ur' ? 'ٹیگز' : locale === 'ar' ? 'الوسوم' : 'Tags'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Link key={tag.slug} href={`/${locale}/tag/${tag.slug}`}>
                <Badge variant="outline" className="hover:bg-accent cursor-pointer">
                  {getLocalizedContent(tag, locale)}
                </Badge>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
