import { PrismaClient, UserRole, UserStatus, PostStatus, Language } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 12);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@newsblog.com' },
    update: {},
    create: {
      email: 'admin@newsblog.com',
      username: 'admin',
      password: hashedPassword,
      name: 'Admin User',
      nameUrdu: 'ایڈمن',
      nameArabic: 'المسؤول',
      role: UserRole.SUPER_ADMIN,
      status: UserStatus.ACTIVE,
      emailVerified: new Date(),
      bio: 'System administrator',
      bioUrdu: 'سسٹم ایڈمنسٹریٹر',
      bioArabic: 'مسؤول النظام',
    },
  });

  console.log('Created admin user:', admin.email);

  // Create sample authors
  const author1 = await prisma.user.upsert({
    where: { email: 'ali@newsblog.com' },
    update: {},
    create: {
      email: 'ali@newsblog.com',
      username: 'ali_ahmad',
      password: hashedPassword,
      name: 'Ali Ahmad',
      nameUrdu: 'علی احمد',
      nameArabic: 'علي أحمد',
      role: UserRole.AUTHOR,
      status: UserStatus.ACTIVE,
      emailVerified: new Date(),
      bio: 'Senior journalist covering education and social issues',
      bioUrdu: 'سینئر صحافی جو تعلیم اور سماجی مسائل پر لکھتے ہیں',
      twitter: 'aliahmad',
    },
  });

  const author2 = await prisma.user.upsert({
    where: { email: 'sara@newsblog.com' },
    update: {},
    create: {
      email: 'sara@newsblog.com',
      username: 'sara_khan',
      password: hashedPassword,
      name: 'Sara Khan',
      nameUrdu: 'سارہ خان',
      nameArabic: 'سارة خان',
      role: UserRole.AUTHOR,
      status: UserStatus.ACTIVE,
      emailVerified: new Date(),
      bio: 'Economic analyst and business journalist',
      bioUrdu: 'معاشی تجزیہ کار اور بزنس صحافی',
    },
  });

  console.log('Created sample authors');

  // Create categories
  const categories = [
    { name: 'Politics', nameUrdu: 'سیاست', nameArabic: 'السياسة', slug: 'politics', color: '#e74c3c' },
    { name: 'Sports', nameUrdu: 'کھیل', nameArabic: 'الرياضة', slug: 'sports', color: '#27ae60' },
    { name: 'Entertainment', nameUrdu: 'تفریح', nameArabic: 'الترفيه', slug: 'entertainment', color: '#9b59b6' },
    { name: 'Technology', nameUrdu: 'ٹیکنالوجی', nameArabic: 'التكنولوجيا', slug: 'technology', color: '#3498db' },
    { name: 'Health', nameUrdu: 'صحت', nameArabic: 'الصحة', slug: 'health', color: '#1abc9c' },
    { name: 'Education', nameUrdu: 'تعلیم', nameArabic: 'التعليم', slug: 'education', color: '#f39c12' },
    { name: 'Economy', nameUrdu: 'معیشت', nameArabic: 'الاقتصاد', slug: 'economy', color: '#34495e' },
    { name: 'Culture', nameUrdu: 'ثقافت', nameArabic: 'الثقافة', slug: 'culture', color: '#e67e22' },
    { name: 'World', nameUrdu: 'دنیا', nameArabic: 'العالم', slug: 'world', color: '#16a085' },
    { name: 'Opinion', nameUrdu: 'رائے', nameArabic: 'رأي', slug: 'opinion', color: '#8e44ad' },
  ];

  for (const cat of categories) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: {
        name: cat.name,
        nameUrdu: cat.nameUrdu,
        nameArabic: cat.nameArabic,
        slug: cat.slug,
        color: cat.color,
        isActive: true,
      },
    });
  }

  console.log('Created categories');

  // Create tags
  const tags = [
    { name: 'Pakistan', nameUrdu: 'پاکستان', nameArabic: 'باكستان', slug: 'pakistan' },
    { name: 'Cricket', nameUrdu: 'کرکٹ', nameArabic: 'الكريكيت', slug: 'cricket' },
    { name: 'Economy', nameUrdu: 'معیشت', nameArabic: 'الاقتصاد', slug: 'economy-tag' },
    { name: 'Education', nameUrdu: 'تعلیم', nameArabic: 'التعليم', slug: 'education-tag' },
    { name: 'Technology', nameUrdu: 'ٹیکنالوجی', nameArabic: 'التكنولوجيا', slug: 'technology-tag' },
    { name: 'Development', nameUrdu: 'ترقی', nameArabic: 'التنمية', slug: 'development' },
    { name: 'Youth', nameUrdu: 'نوجوان', nameArabic: 'الشباب', slug: 'youth' },
    { name: 'Future', nameUrdu: 'مستقبل', nameArabic: 'المستقبل', slug: 'future' },
  ];

  for (const tag of tags) {
    await prisma.tag.upsert({
      where: { slug: tag.slug },
      update: {},
      create: {
        name: tag.name,
        nameUrdu: tag.nameUrdu,
        nameArabic: tag.nameArabic,
        slug: tag.slug,
      },
    });
  }

  console.log('Created tags');

  // Get category IDs
  const educationCategory = await prisma.category.findUnique({ where: { slug: 'education' } });
  const economyCategory = await prisma.category.findUnique({ where: { slug: 'economy' } });
  const sportsCategory = await prisma.category.findUnique({ where: { slug: 'sports' } });

  // Create sample posts in Urdu
  const post1 = await prisma.post.upsert({
    where: { slug_language: { slug: 'future-of-education-pakistan', language: 'ur' } },
    update: {},
    create: {
      title: 'پاکستان میں تعلیم کا مستقبل: نئے چیلنجز اور امکانات',
      slug: 'future-of-education-pakistan',
      excerpt: 'پاکستان میں تعلیمی نظام کو درپیش چیلنجز اور ان کے حل کے لیے نئے امکانات کا جائزہ۔',
      content: `<p>پاکستان میں تعلیمی نظام کو درپیش چیلنجز اور ان کے حل کے لیے نئے امکانات کا جائزہ۔</p>
<h2>تعارف</h2>
<p>تعلیم کسی بھی ملک کی ترقی کی بنیاد ہے۔ پاکستان میں تعلیمی نظام کو کئی چیلنجز کا سامنا ہے۔ اس مضمون میں ہم ان چیلنجز اور ان کے ممکنہ حل پر بات کریں گے۔</p>
<h2>موجودہ چیلنجز</h2>
<ul>
<li>اسکولوں سے باہر بچوں کی بڑی تعداد</li>
<li>تعلیم کا معیار</li>
<li>اساتذہ کی تربیت</li>
<li>بنیادی ڈھانچے کی کمی</li>
</ul>
<h2>نتیجہ</h2>
<p>پاکستان میں تعلیمی نظام کو بہتر بنانے کے لیے مشترکہ کوشش کی ضرورت ہے۔</p>`,
      language: 'ur' as Language,
      status: 'PUBLISHED' as PostStatus,
      featuredImage: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200',
      featuredImageAlt: 'تعلیم کا مستقبل',
      readingTime: 5,
      viewCount: 1520,
      isSticky: true,
      publishedAt: new Date('2024-03-15'),
      authorId: author1.id,
    },
  });

  // Connect post to category
  if (educationCategory) {
    await prisma.categoriesOnPosts.upsert({
      where: { postId_categoryId: { postId: post1.id, categoryId: educationCategory.id } },
      update: {},
      create: { postId: post1.id, categoryId: educationCategory.id },
    });
  }

  const post2 = await prisma.post.upsert({
    where: { slug_language: { slug: 'pakistan-global-economy', language: 'ur' } },
    update: {},
    create: {
      title: 'عالمی معیشت میں پاکستان کا کردار',
      slug: 'pakistan-global-economy',
      excerpt: 'عالمی معیشت میں پاکستان کی اہمیت اور مستقبل کے امکانات',
      content: `<p>عالمی معیشت میں پاکستان کی اہمیت اور مستقبل کے امکانات</p>
<h2>پاکستان کی معاشی صورتحال</h2>
<p>پاکستان کی معیشت مختلف چیلنجز سے گزر رہی ہے۔ لیکن ساتھ ہی کئی مواقع بھی موجود ہیں۔</p>
<h2>مستقبل کے امکانات</h2>
<p>سی پیک اور دیگر منصوبوں سے پاکستان کی معیشت کو تقویت مل سکتی ہے۔</p>`,
      language: 'ur' as Language,
      status: 'PUBLISHED' as PostStatus,
      featuredImage: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200',
      readingTime: 4,
      viewCount: 1340,
      publishedAt: new Date('2024-03-14'),
      authorId: author2.id,
    },
  });

  if (economyCategory) {
    await prisma.categoriesOnPosts.upsert({
      where: { postId_categoryId: { postId: post2.id, categoryId: economyCategory.id } },
      update: {},
      create: { postId: post2.id, categoryId: economyCategory.id },
    });
  }

  const post3 = await prisma.post.upsert({
    where: { slug_language: { slug: 'cricket-world-cup-pakistan', language: 'ur' } },
    update: {},
    create: {
      title: 'کرکٹ ورلڈ کپ: پاکستان کی تیاریاں',
      slug: 'cricket-world-cup-pakistan',
      excerpt: 'کرکٹ ورلڈ کپ کے لیے پاکستانی ٹیم کی تیاریوں کا جائزہ',
      content: `<p>کرکٹ ورلڈ کپ کے لیے پاکستانی ٹیم کی تیاریوں کا جائزہ</p>
<h2>ٹیم کی تشکیل</h2>
<p>پاکستان کرکٹ بورڈ نے ورلڈ کپ کے لیے مضبوط ٹیم تشکیل دی ہے۔</p>`,
      language: 'ur' as Language,
      status: 'DRAFT' as PostStatus,
      featuredImage: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=1200',
      readingTime: 3,
      viewCount: 0,
      isBreakingNews: true,
      authorId: author1.id,
    },
  });

  if (sportsCategory) {
    await prisma.categoriesOnPosts.upsert({
      where: { postId_categoryId: { postId: post3.id, categoryId: sportsCategory.id } },
      update: {},
      create: { postId: post3.id, categoryId: sportsCategory.id },
    });
  }

  console.log('Created sample posts');

  // Create default settings
  const defaultSettings = [
    { key: 'site_name', value: { en: 'NewsBlog', ur: 'نیوز بلاگ', ar: 'مدونة الأخبار' }, group: 'general' },
    { key: 'site_tagline', value: { en: 'Your trusted news source', ur: 'آپ کا قابل اعتماد خبری ذریعہ', ar: 'مصدرك الإخباري الموثوق' }, group: 'general' },
    { key: 'default_language', value: 'ur', group: 'language' },
    { key: 'posts_per_page', value: 10, group: 'reading' },
    { key: 'comments_enabled', value: true, group: 'discussion' },
    { key: 'comment_moderation', value: true, group: 'discussion' },
    { key: 'primary_color', value: '#1a1a2e', group: 'appearance' },
    { key: 'secondary_color', value: '#16213e', group: 'appearance' },
  ];

  for (const setting of defaultSettings) {
    await prisma.setting.upsert({
      where: { key: setting.key },
      update: { value: setting.value },
      create: setting,
    });
  }

  console.log('Created default settings');

  // Create menus
  const primaryMenu = await prisma.menu.upsert({
    where: { location: 'PRIMARY' },
    update: {},
    create: {
      name: 'Primary Menu',
      location: 'PRIMARY',
    },
  });

  // Create menu items
  const menuItems = [
    { label: 'Politics', labelUrdu: 'سیاست', labelArabic: 'السياسة', url: '/politics', order: 1 },
    { label: 'Sports', labelUrdu: 'کھیل', labelArabic: 'الرياضة', url: '/sports', order: 2 },
    { label: 'Entertainment', labelUrdu: 'تفریح', labelArabic: 'الترفيه', url: '/entertainment', order: 3 },
    { label: 'Technology', labelUrdu: 'ٹیکنالوجی', labelArabic: 'التكنولوجيا', url: '/technology', order: 4 },
    { label: 'Health', labelUrdu: 'صحت', labelArabic: 'الصحة', url: '/health', order: 5 },
  ];

  for (const item of menuItems) {
    await prisma.menuItem.create({
      data: {
        label: item.label,
        labelUrdu: item.labelUrdu,
        labelArabic: item.labelArabic,
        url: item.url,
        displayOrder: item.order,
        menuId: primaryMenu.id,
      },
    });
  }

  console.log('Created menus');

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
