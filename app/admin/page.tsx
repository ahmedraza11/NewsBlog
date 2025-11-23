import { Metadata } from 'next';
import Link from 'next/link';
import {
  FileText,
  Eye,
  MessageSquare,
  Users,
  TrendingUp,
  TrendingDown,
  Clock,
  PlusCircle,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

export const metadata: Metadata = {
  title: 'Dashboard | Admin',
  description: 'Admin Dashboard Overview',
};

// Placeholder stats - in production, fetch from database
const stats = [
  {
    title: 'Total Posts',
    value: '156',
    change: '+12%',
    trend: 'up',
    icon: FileText,
    href: '/admin/posts',
  },
  {
    title: 'Page Views',
    value: '45.2K',
    change: '+8%',
    trend: 'up',
    icon: Eye,
    href: '/admin/analytics',
  },
  {
    title: 'Comments',
    value: '328',
    change: '-3%',
    trend: 'down',
    icon: MessageSquare,
    href: '/admin/comments',
  },
  {
    title: 'Users',
    value: '24',
    change: '+2',
    trend: 'up',
    icon: Users,
    href: '/admin/users',
  },
];

const recentPosts = [
  {
    id: '1',
    title: 'پاکستان میں تعلیم کا مستقبل',
    status: 'PUBLISHED',
    author: 'Ali Ahmad',
    date: '2024-03-15',
    views: 1520,
  },
  {
    id: '2',
    title: 'عالمی معیشت میں پاکستان کا کردار',
    status: 'PUBLISHED',
    author: 'Sara Khan',
    date: '2024-03-14',
    views: 1340,
  },
  {
    id: '3',
    title: 'کرکٹ ورلڈ کپ: پاکستان کی تیاریاں',
    status: 'DRAFT',
    author: 'Ahmad Raza',
    date: '2024-03-13',
    views: 0,
  },
  {
    id: '4',
    title: 'نئی ٹیکنالوجی کے رجحانات',
    status: 'PENDING_REVIEW',
    author: 'Fatima Ali',
    date: '2024-03-12',
    views: 0,
  },
];

const pendingComments = [
  {
    id: '1',
    author: 'محمد علی',
    content: 'بہت عمدہ مضمون ہے۔ مزید ایسے مضامین لکھیں۔',
    post: 'پاکستان میں تعلیم کا مستقبل',
    date: '2024-03-15',
  },
  {
    id: '2',
    author: 'سارہ احمد',
    content: 'اس موضوع پر مزید تفصیل سے لکھیں۔',
    post: 'عالمی معیشت میں پاکستان کا کردار',
    date: '2024-03-14',
  },
];

const statusColors: Record<string, 'default' | 'secondary' | 'destructive' | 'success' | 'warning'> = {
  PUBLISHED: 'success',
  DRAFT: 'secondary',
  PENDING_REVIEW: 'warning',
  SCHEDULED: 'default',
};

const statusLabels: Record<string, string> = {
  PUBLISHED: 'Published',
  DRAFT: 'Draft',
  PENDING_REVIEW: 'Pending',
  SCHEDULED: 'Scheduled',
};

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here's what's happening with your blog.
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/posts/new">
            <PlusCircle className="me-2 h-4 w-4" />
            New Post
          </Link>
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Link key={stat.title} href={stat.href}>
            <Card className="hover:bg-accent/50 transition-colors cursor-pointer">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <stat.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="flex items-center text-xs text-muted-foreground">
                  {stat.trend === 'up' ? (
                    <TrendingUp className="me-1 h-3 w-3 text-green-500" />
                  ) : (
                    <TrendingDown className="me-1 h-3 w-3 text-red-500" />
                  )}
                  <span className={stat.trend === 'up' ? 'text-green-500' : 'text-red-500'}>
                    {stat.change}
                  </span>
                  <span className="ms-1">from last month</span>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Recent Posts */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Posts</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/admin/posts">View All</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentPosts.map((post, index) => (
                <div key={post.id}>
                  <div className="flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                      <Link
                        href={`/admin/posts/${post.id}`}
                        className="font-medium hover:text-primary transition-colors line-clamp-1"
                      >
                        {post.title}
                      </Link>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                        <span>{post.author}</span>
                        <span>•</span>
                        <span>{post.date}</span>
                        {post.views > 0 && (
                          <>
                            <span>•</span>
                            <span>{post.views} views</span>
                          </>
                        )}
                      </div>
                    </div>
                    <Badge variant={statusColors[post.status]}>
                      {statusLabels[post.status]}
                    </Badge>
                  </div>
                  {index < recentPosts.length - 1 && (
                    <Separator className="mt-4" />
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pending Comments */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Pending Comments</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/admin/comments?status=pending">View All</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingComments.map((comment, index) => (
                <div key={comment.id}>
                  <div className="flex items-start gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium">{comment.author}</span>
                        <span className="text-sm text-muted-foreground">
                          on "{comment.post}"
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {comment.content}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <Button variant="outline" size="sm">
                          Approve
                        </Button>
                        <Button variant="ghost" size="sm">
                          Spam
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-destructive"
                        >
                          Delete
                        </Button>
                      </div>
                    </div>
                  </div>
                  {index < pendingComments.length - 1 && (
                    <Separator className="mt-4" />
                  )}
                </div>
              ))}
              {pendingComments.length === 0 && (
                <p className="text-center text-muted-foreground py-4">
                  No pending comments
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" asChild>
              <Link href="/admin/posts/new">
                <PlusCircle className="me-2 h-4 w-4" />
                New Post
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/admin/pages/new">
                <PlusCircle className="me-2 h-4 w-4" />
                New Page
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/admin/categories">
                <PlusCircle className="me-2 h-4 w-4" />
                New Category
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/admin/users/new">
                <PlusCircle className="me-2 h-4 w-4" />
                New User
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/admin/media">
                <PlusCircle className="me-2 h-4 w-4" />
                Upload Media
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
