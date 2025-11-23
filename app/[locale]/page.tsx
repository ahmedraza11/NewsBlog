import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import { Header } from '@/components/blog/header';
import { Footer } from '@/components/blog/footer';
import { HeroSection } from '@/components/blog/hero-section';
import { CategorySection } from '@/components/blog/category-section';
import { Sidebar } from '@/components/blog/sidebar';

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'common' });

  return {
    title: t('siteName'),
    description: 'Multi-language blogging platform for Urdu and Arabic content',
    openGraph: {
      title: t('siteName'),
      description: 'Multi-language blogging platform for Urdu and Arabic content',
      type: 'website',
    },
  };
}

export default async function HomePage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  const t = await getTranslations({ locale, namespace: 'home' });

  return (
    <div className="min-h-screen bg-background">
      <Header locale={locale} />

      <main className="container mx-auto px-4 py-8">
        {/* Hero Section with Featured Posts */}
        <HeroSection locale={locale} />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Latest News Section */}
            <CategorySection
              locale={locale}
              title={t('latestNews')}
              categorySlug="latest"
              showViewAll
            />

            {/* Politics Section */}
            <CategorySection
              locale={locale}
              title={locale === 'ur' ? 'سیاست' : locale === 'ar' ? 'السياسة' : 'Politics'}
              categorySlug="politics"
              showViewAll
            />

            {/* Sports Section */}
            <CategorySection
              locale={locale}
              title={locale === 'ur' ? 'کھیل' : locale === 'ar' ? 'الرياضة' : 'Sports'}
              categorySlug="sports"
              showViewAll
            />

            {/* Technology Section */}
            <CategorySection
              locale={locale}
              title={locale === 'ur' ? 'ٹیکنالوجی' : locale === 'ar' ? 'التكنولوجيا' : 'Technology'}
              categorySlug="technology"
              showViewAll
            />
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <Sidebar locale={locale} />
          </aside>
        </div>
      </main>

      <Footer locale={locale} />
    </div>
  );
}
