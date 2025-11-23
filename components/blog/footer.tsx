'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Facebook, Twitter, Instagram, Youtube, Linkedin } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

interface FooterProps {
  locale: string;
}

export function Footer({ locale }: FooterProps) {
  const t = useTranslations();

  const categories = [
    { name: t('navigation.politics'), href: `/${locale}/category/politics` },
    { name: t('navigation.sports'), href: `/${locale}/category/sports` },
    { name: t('navigation.entertainment'), href: `/${locale}/category/entertainment` },
    { name: t('navigation.technology'), href: `/${locale}/category/technology` },
    { name: t('navigation.health'), href: `/${locale}/category/health` },
    { name: t('navigation.education'), href: `/${locale}/category/education` },
  ];

  const quickLinks = [
    { name: t('footer.about'), href: `/${locale}/about` },
    { name: t('footer.contact'), href: `/${locale}/contact` },
    { name: t('footer.privacyPolicy'), href: `/${locale}/privacy` },
    { name: t('footer.termsOfService'), href: `/${locale}/terms` },
  ];

  const socialLinks = [
    { name: 'Facebook', icon: Facebook, href: '#' },
    { name: 'Twitter', icon: Twitter, href: '#' },
    { name: 'Instagram', icon: Instagram, href: '#' },
    { name: 'Youtube', icon: Youtube, href: '#' },
    { name: 'LinkedIn', icon: Linkedin, href: '#' },
  ];

  return (
    <footer className="bg-secondary mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-lg font-bold mb-4">{t('footer.about')}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {t('footer.aboutText')}
            </p>
            <div className="flex items-center gap-3 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-bold mb-4">
              {locale === 'ur' ? 'زمرے' : locale === 'ar' ? 'الفئات' : 'Categories'}
            </h3>
            <ul className="space-y-2">
              {categories.map((category) => (
                <li key={category.href}>
                  <Link
                    href={category.href}
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">{t('footer.quickLinks')}</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-bold mb-4">{t('newsletter.title')}</h3>
            <p className="text-muted-foreground text-sm mb-4">
              {t('newsletter.description')}
            </p>
            <form className="flex flex-col gap-2">
              <Input
                type="email"
                placeholder={t('newsletter.emailPlaceholder')}
                className="bg-background"
              />
              <Button type="submit">{t('newsletter.subscribe')}</Button>
            </form>
            <p className="text-xs text-muted-foreground mt-2">
              {t('newsletter.privacy')}
            </p>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} {t('common.siteName')}. {t('footer.copyright')}.
          </p>
          <div className="flex items-center gap-4">
            <Link href={`/${locale}/privacy`} className="hover:text-foreground transition-colors">
              {t('footer.privacyPolicy')}
            </Link>
            <Link href={`/${locale}/terms`} className="hover:text-foreground transition-colors">
              {t('footer.termsOfService')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
