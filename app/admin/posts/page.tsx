'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  PlusCircle,
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  Pencil,
  Trash2,
  Copy,
  ExternalLink,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Checkbox } from '@/components/ui/checkbox';
import { formatDate } from '@/lib/utils';

// Placeholder data
const posts = [
  {
    id: '1',
    title: 'پاکستان میں تعلیم کا مستقبل: نئے چیلنجز اور امکانات',
    slug: 'future-of-education-pakistan',
    status: 'PUBLISHED',
    author: { name: 'Ali Ahmad' },
    categories: [{ name: 'تعلیم' }],
    language: 'ur',
    publishedAt: new Date('2024-03-15'),
    viewCount: 1520,
  },
  {
    id: '2',
    title: 'عالمی معیشت میں پاکستان کا کردار',
    slug: 'pakistan-global-economy',
    status: 'PUBLISHED',
    author: { name: 'Sara Khan' },
    categories: [{ name: 'معیشت' }],
    language: 'ur',
    publishedAt: new Date('2024-03-14'),
    viewCount: 1340,
  },
  {
    id: '3',
    title: 'کرکٹ ورلڈ کپ: پاکستان کی تیاریاں',
    slug: 'cricket-world-cup-pakistan',
    status: 'DRAFT',
    author: { name: 'Ahmad Raza' },
    categories: [{ name: 'کھیل' }],
    language: 'ur',
    publishedAt: null,
    viewCount: 0,
  },
  {
    id: '4',
    title: 'نئی ٹیکنالوجی کے رجحانات',
    slug: 'technology-trends',
    status: 'PENDING_REVIEW',
    author: { name: 'Fatima Ali' },
    categories: [{ name: 'ٹیکنالوجی' }],
    language: 'ur',
    publishedAt: null,
    viewCount: 0,
  },
  {
    id: '5',
    title: 'صحت مند زندگی کے راز',
    slug: 'healthy-living-secrets',
    status: 'SCHEDULED',
    author: { name: 'Dr. Ayesha' },
    categories: [{ name: 'صحت' }],
    language: 'ur',
    publishedAt: new Date('2024-03-20'),
    viewCount: 0,
  },
];

const statusColors: Record<string, 'default' | 'secondary' | 'destructive' | 'success' | 'warning'> = {
  PUBLISHED: 'success',
  DRAFT: 'secondary',
  PENDING_REVIEW: 'warning',
  SCHEDULED: 'default',
  ARCHIVED: 'destructive',
};

const statusLabels: Record<string, string> = {
  PUBLISHED: 'Published',
  DRAFT: 'Draft',
  PENDING_REVIEW: 'Pending',
  SCHEDULED: 'Scheduled',
  ARCHIVED: 'Archived',
};

export default function PostsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [selectedPosts, setSelectedPosts] = useState<string[]>([]);

  const statusFilter = searchParams.get('status') || 'all';
  const languageFilter = searchParams.get('language') || 'all';

  const filteredPosts = posts.filter((post) => {
    if (statusFilter !== 'all' && post.status !== statusFilter) return false;
    if (languageFilter !== 'all' && post.language !== languageFilter) return false;
    return true;
  });

  const toggleSelectAll = () => {
    if (selectedPosts.length === filteredPosts.length) {
      setSelectedPosts([]);
    } else {
      setSelectedPosts(filteredPosts.map((p) => p.id));
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedPosts((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Posts</h1>
          <p className="text-muted-foreground">
            Manage your blog posts
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/posts/new">
            <PlusCircle className="me-2 h-4 w-4" />
            New Post
          </Link>
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search posts..."
                className="ps-9"
              />
            </div>
            <Select
              value={statusFilter}
              onValueChange={(value) => {
                const params = new URLSearchParams(searchParams);
                params.set('status', value);
                router.push(`?${params.toString()}`);
              }}
            >
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="PUBLISHED">Published</SelectItem>
                <SelectItem value="DRAFT">Draft</SelectItem>
                <SelectItem value="PENDING_REVIEW">Pending</SelectItem>
                <SelectItem value="SCHEDULED">Scheduled</SelectItem>
              </SelectContent>
            </Select>
            <Select
              value={languageFilter}
              onValueChange={(value) => {
                const params = new URLSearchParams(searchParams);
                params.set('language', value);
                router.push(`?${params.toString()}`);
              }}
            >
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Languages</SelectItem>
                <SelectItem value="ur">Urdu</SelectItem>
                <SelectItem value="ar">Arabic</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Bulk Actions */}
      {selectedPosts.length > 0 && (
        <Card>
          <CardContent className="py-3">
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">
                {selectedPosts.length} selected
              </span>
              <Button variant="outline" size="sm">
                Publish
              </Button>
              <Button variant="outline" size="sm">
                Move to Draft
              </Button>
              <Button variant="destructive" size="sm">
                Delete
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Posts Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">
                  <Checkbox
                    checked={selectedPosts.length === filteredPosts.length}
                    onCheckedChange={toggleSelectAll}
                  />
                </TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Author</TableHead>
                <TableHead>Categories</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Language</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Views</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPosts.map((post) => (
                <TableRow key={post.id}>
                  <TableCell>
                    <Checkbox
                      checked={selectedPosts.includes(post.id)}
                      onCheckedChange={() => toggleSelect(post.id)}
                    />
                  </TableCell>
                  <TableCell>
                    <Link
                      href={`/admin/posts/${post.id}`}
                      className="font-medium hover:text-primary transition-colors line-clamp-1"
                    >
                      {post.title}
                    </Link>
                    <p className="text-sm text-muted-foreground">
                      /{post.slug}
                    </p>
                  </TableCell>
                  <TableCell>{post.author.name}</TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      {post.categories.map((cat) => (
                        <Badge key={cat.name} variant="outline">
                          {cat.name}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={statusColors[post.status]}>
                      {statusLabels[post.status]}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">
                      {post.language === 'ur' ? 'Urdu' : 'Arabic'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {post.publishedAt
                      ? formatDate(post.publishedAt, 'en')
                      : '-'}
                  </TableCell>
                  <TableCell>{post.viewCount.toLocaleString()}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem asChild>
                          <Link href={`/admin/posts/${post.id}`}>
                            <Pencil className="me-2 h-4 w-4" />
                            Edit
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`/ur/post/${post.slug}`} target="_blank">
                            <ExternalLink className="me-2 h-4 w-4" />
                            View
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Copy className="me-2 h-4 w-4" />
                          Duplicate
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="me-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
