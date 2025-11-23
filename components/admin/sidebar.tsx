'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  FileText,
  FolderTree,
  Tags,
  Image,
  MessageSquare,
  Users,
  BarChart3,
  Settings,
  Palette,
  Mail,
  Shield,
  ChevronDown,
  Menu,
  X,
  PlusCircle,
  List,
  Newspaper,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { hasPermission, type roleHierarchy } from '@/lib/auth';
import { UserRole } from '@prisma/client';

interface SidebarProps {
  user: {
    name: string;
    email: string;
    role: UserRole;
    image?: string;
  };
}

interface NavItem {
  title: string;
  href?: string;
  icon: React.ComponentType<{ className?: string }>;
  children?: { title: string; href: string }[];
  requiredRole?: UserRole;
}

const navigation: NavItem[] = [
  {
    title: 'Dashboard',
    href: '/admin',
    icon: LayoutDashboard,
  },
  {
    title: 'Posts',
    icon: FileText,
    children: [
      { title: 'All Posts', href: '/admin/posts' },
      { title: 'Add New', href: '/admin/posts/new' },
    ],
  },
  {
    title: 'Pages',
    icon: Newspaper,
    children: [
      { title: 'All Pages', href: '/admin/pages' },
      { title: 'Add New', href: '/admin/pages/new' },
    ],
  },
  {
    title: 'Categories',
    href: '/admin/categories',
    icon: FolderTree,
    requiredRole: 'EDITOR',
  },
  {
    title: 'Tags',
    href: '/admin/tags',
    icon: Tags,
  },
  {
    title: 'Media Library',
    href: '/admin/media',
    icon: Image,
  },
  {
    title: 'Comments',
    href: '/admin/comments',
    icon: MessageSquare,
    requiredRole: 'EDITOR',
  },
  {
    title: 'Users',
    href: '/admin/users',
    icon: Users,
    requiredRole: 'ADMIN',
  },
  {
    title: 'Analytics',
    href: '/admin/analytics',
    icon: BarChart3,
    requiredRole: 'AUTHOR',
  },
  {
    title: 'Appearance',
    icon: Palette,
    requiredRole: 'ADMIN',
    children: [
      { title: 'Theme Settings', href: '/admin/appearance/theme' },
      { title: 'Menus', href: '/admin/appearance/menus' },
      { title: 'Widgets', href: '/admin/appearance/widgets' },
    ],
  },
  {
    title: 'Newsletter',
    href: '/admin/newsletter',
    icon: Mail,
    requiredRole: 'EDITOR',
  },
  {
    title: 'Settings',
    icon: Settings,
    requiredRole: 'ADMIN',
    children: [
      { title: 'General', href: '/admin/settings/general' },
      { title: 'Reading', href: '/admin/settings/reading' },
      { title: 'Writing', href: '/admin/settings/writing' },
      { title: 'Discussion', href: '/admin/settings/discussion' },
      { title: 'Media', href: '/admin/settings/media' },
      { title: 'SEO', href: '/admin/settings/seo' },
      { title: 'Languages', href: '/admin/settings/languages' },
      { title: 'White Label', href: '/admin/settings/white-label' },
    ],
  },
  {
    title: 'Security',
    icon: Shield,
    requiredRole: 'SUPER_ADMIN',
    children: [
      { title: 'Audit Logs', href: '/admin/security/audit-logs' },
      { title: 'API Keys', href: '/admin/security/api-keys' },
    ],
  },
];

export function AdminSidebar({ user }: SidebarProps) {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [expandedItems, setExpandedItems] = useState<string[]>(['Posts']);

  const toggleExpand = (title: string) => {
    setExpandedItems((prev) =>
      prev.includes(title)
        ? prev.filter((item) => item !== title)
        : [...prev, title]
    );
  };

  const filteredNavigation = navigation.filter((item) => {
    if (!item.requiredRole) return true;
    return hasPermission(user.role, item.requiredRole);
  });

  const SidebarContent = () => (
    <ScrollArea className="h-full py-6">
      <div className="px-3 py-2">
        <Link href="/admin" className="flex items-center px-2 mb-6">
          <span className="text-xl font-bold">NewsBlog</span>
          <span className="text-xs ms-2 bg-primary text-primary-foreground px-2 py-0.5 rounded">
            Admin
          </span>
        </Link>

        <nav className="space-y-1">
          {filteredNavigation.map((item) => {
            const isActive = item.href
              ? pathname === item.href
              : item.children?.some((child) => pathname === child.href);
            const isExpanded = expandedItems.includes(item.title);

            if (item.children) {
              return (
                <div key={item.title}>
                  <button
                    onClick={() => toggleExpand(item.title)}
                    className={cn(
                      'w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-md transition-colors',
                      isActive
                        ? 'bg-accent text-accent-foreground'
                        : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <item.icon className="h-4 w-4" />
                      {item.title}
                    </span>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 transition-transform',
                        isExpanded && 'rotate-180'
                      )}
                    />
                  </button>
                  {isExpanded && (
                    <div className="ms-4 mt-1 space-y-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={cn(
                            'flex items-center gap-3 px-3 py-2 text-sm rounded-md transition-colors',
                            pathname === child.href
                              ? 'bg-accent text-accent-foreground'
                              : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                          )}
                          onClick={() => setIsMobileOpen(false)}
                        >
                          {child.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.title}
                href={item.href!}
                className={cn(
                  'flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors',
                  isActive
                    ? 'bg-accent text-accent-foreground'
                    : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                )}
                onClick={() => setIsMobileOpen(false)}
              >
                <item.icon className="h-4 w-4" />
                {item.title}
              </Link>
            );
          })}
        </nav>
      </div>
    </ScrollArea>
  );

  return (
    <>
      {/* Mobile Toggle */}
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-4 start-4 z-50 lg:hidden"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
      >
        {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      {/* Mobile Sidebar */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
      <aside
        className={cn(
          'fixed inset-y-0 start-0 z-40 w-64 bg-background border-e transform transition-transform duration-200 lg:hidden',
          isMobileOpen ? 'translate-x-0' : '-translate-x-full rtl:translate-x-full'
        )}
      >
        <SidebarContent />
      </aside>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:start-0 lg:z-40 lg:flex lg:w-64 lg:flex-col lg:border-e lg:bg-background">
        <SidebarContent />
      </aside>
    </>
  );
}
