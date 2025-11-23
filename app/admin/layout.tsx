import { Inter } from 'next/font/google';
import { redirect } from 'next/navigation';
import { getAuthSession } from '@/lib/auth';
import { SessionProvider } from '@/components/providers/session-provider';
import { QueryProvider } from '@/components/providers/query-provider';
import { ThemeProvider } from '@/components/providers/theme-provider';
import { Toaster } from '@/components/ui/toaster';
import { AdminSidebar } from '@/components/admin/sidebar';
import { AdminHeader } from '@/components/admin/header';
import '@/app/globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Admin Dashboard | NewsBlog',
  description: 'Manage your blog content',
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getAuthSession();

  if (!session) {
    redirect('/admin/login');
  }

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <SessionProvider>
          <QueryProvider>
            <ThemeProvider
              attribute="class"
              defaultTheme="light"
              enableSystem
              disableTransitionOnChange
            >
              <div className="min-h-screen bg-background">
                <div className="flex">
                  {/* Sidebar */}
                  <AdminSidebar user={session.user} />

                  {/* Main Content */}
                  <div className="flex-1 lg:ps-64">
                    <AdminHeader user={session.user} />
                    <main className="p-6">{children}</main>
                  </div>
                </div>
              </div>
              <Toaster />
            </ThemeProvider>
          </QueryProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
