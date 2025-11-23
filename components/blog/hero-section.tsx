import Link from 'next/link';
import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { Badge } from '@/components/ui/badge';
import { formatDate } from '@/lib/utils';

interface HeroSectionProps {
  locale: string;
}

// Placeholder data - in production, this would come from the database
const featuredPosts = [
  {
    id: '1',
    title: 'پاکستان میں تعلیم کا مستقبل: نئے چیلنجز اور امکانات',
    titleAr: 'مستقبل التعليم في باكستان: تحديات وفرص جديدة',
    titleEn: 'The Future of Education in Pakistan: New Challenges and Opportunities',
    excerpt: 'پاکستان میں تعلیمی نظام کو درپیش چیلنجز اور ان کے حل کے لیے نئے امکانات کا جائزہ۔',
    excerptAr: 'استعراض التحديات التي تواجه النظام التعليمي في باكستان والفرص الجديدة للحلول.',
    excerptEn: 'A review of challenges facing Pakistan\'s education system and new opportunities for solutions.',
    slug: 'future-of-education-pakistan',
    category: { name: 'تعلیم', nameAr: 'التعليم', nameEn: 'Education', slug: 'education' },
    author: { name: 'علی احمد', nameAr: 'علي أحمد', nameEn: 'Ali Ahmad' },
    publishedAt: new Date('2024-03-15'),
    featuredImage: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800',
  },
  {
    id: '2',
    title: 'عالمی معیشت میں پاکستان کا کردار',
    titleAr: 'دور باكستان في الاقتصاد العالمي',
    titleEn: 'Pakistan\'s Role in the Global Economy',
    excerpt: 'عالمی معیشت میں پاکستان کی اہمیت اور مستقبل کے امکانات',
    excerptAr: 'أهمية باكستان في الاقتصاد العالمي وآفاق المستقبل',
    excerptEn: 'Pakistan\'s importance in the global economy and future prospects',
    slug: 'pakistan-global-economy',
    category: { name: 'معیشت', nameAr: 'الاقتصاد', nameEn: 'Economy', slug: 'economy' },
    author: { name: 'سارہ خان', nameAr: 'سارة خان', nameEn: 'Sara Khan' },
    publishedAt: new Date('2024-03-14'),
    featuredImage: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800',
  },
  {
    id: '3',
    title: 'کرکٹ ورلڈ کپ: پاکستان کی تیاریاں',
    titleAr: 'كأس العالم للكريكيت: استعدادات باكستان',
    titleEn: 'Cricket World Cup: Pakistan\'s Preparations',
    excerpt: 'کرکٹ ورلڈ کپ کے لیے پاکستانی ٹیم کی تیاریوں کا جائزہ',
    excerptAr: 'مراجعة استعدادات المنتخب الباكستاني لكأس العالم للكريكيت',
    excerptEn: 'A review of Pakistan team\'s preparations for Cricket World Cup',
    slug: 'cricket-world-cup-pakistan',
    category: { name: 'کھیل', nameAr: 'الرياضة', nameEn: 'Sports', slug: 'sports' },
    author: { name: 'احمد رضا', nameAr: 'أحمد رضا', nameEn: 'Ahmad Raza' },
    publishedAt: new Date('2024-03-13'),
    featuredImage: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800',
  },
];

function getLocalizedContent(post: typeof featuredPosts[0], locale: string, field: 'title' | 'excerpt') {
  if (locale === 'ur') return field === 'title' ? post.title : post.excerpt;
  if (locale === 'ar') return field === 'title' ? post.titleAr : post.excerptAr;
  return field === 'title' ? post.titleEn : post.excerptEn;
}

function getLocalizedCategoryName(category: typeof featuredPosts[0]['category'], locale: string) {
  if (locale === 'ur') return category.name;
  if (locale === 'ar') return category.nameAr;
  return category.nameEn;
}

function getLocalizedAuthorName(author: typeof featuredPosts[0]['author'], locale: string) {
  if (locale === 'ur') return author.name;
  if (locale === 'ar') return author.nameAr;
  return author.nameEn;
}

export async function HeroSection({ locale }: HeroSectionProps) {
  const t = await getTranslations({ locale, namespace: 'home' });
  const mainPost = featuredPosts[0];
  const secondaryPosts = featuredPosts.slice(1);

  return (
    <section>
      <h2 className="text-2xl font-bold mb-6">{t('featuredStories')}</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Main Featured Post */}
        <Link
          href={`/${locale}/post/${mainPost.slug}`}
          className="group relative overflow-hidden rounded-xl aspect-[4/3] lg:aspect-auto lg:row-span-2"
        >
          <Image
            src={mainPost.featuredImage}
            alt={getLocalizedContent(mainPost, locale, 'title')}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <Badge variant="destructive" className="mb-3">
              {getLocalizedCategoryName(mainPost.category, locale)}
            </Badge>
            <h3 className="text-2xl lg:text-3xl font-bold mb-2 group-hover:underline">
              {getLocalizedContent(mainPost, locale, 'title')}
            </h3>
            <p className="text-white/80 mb-3 line-clamp-2">
              {getLocalizedContent(mainPost, locale, 'excerpt')}
            </p>
            <div className="flex items-center gap-2 text-sm text-white/70">
              <span>{getLocalizedAuthorName(mainPost.author, locale)}</span>
              <span>•</span>
              <time dateTime={mainPost.publishedAt.toISOString()}>
                {formatDate(mainPost.publishedAt, locale)}
              </time>
            </div>
          </div>
        </Link>

        {/* Secondary Featured Posts */}
        <div className="grid gap-6">
          {secondaryPosts.map((post) => (
            <Link
              key={post.id}
              href={`/${locale}/post/${post.slug}`}
              className="group relative overflow-hidden rounded-xl aspect-[16/9]"
            >
              <Image
                src={post.featuredImage}
                alt={getLocalizedContent(post, locale, 'title')}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <Badge variant="secondary" className="mb-2">
                  {getLocalizedCategoryName(post.category, locale)}
                </Badge>
                <h3 className="text-lg font-bold mb-1 group-hover:underline line-clamp-2">
                  {getLocalizedContent(post, locale, 'title')}
                </h3>
                <div className="flex items-center gap-2 text-sm text-white/70">
                  <span>{getLocalizedAuthorName(post.author, locale)}</span>
                  <span>•</span>
                  <time dateTime={post.publishedAt.toISOString()}>
                    {formatDate(post.publishedAt, locale)}
                  </time>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
