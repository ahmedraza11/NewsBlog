'use client';

import { useState } from 'react';
import {
  Eye,
  Users,
  Clock,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
} from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

// Placeholder analytics data
const stats = [
  {
    title: 'Total Page Views',
    value: '124,592',
    change: '+12.5%',
    trend: 'up',
    icon: Eye,
  },
  {
    title: 'Unique Visitors',
    value: '45,231',
    change: '+8.2%',
    trend: 'up',
    icon: Users,
  },
  {
    title: 'Avg. Session Duration',
    value: '4m 32s',
    change: '-2.1%',
    trend: 'down',
    icon: Clock,
  },
  {
    title: 'Bounce Rate',
    value: '42.3%',
    change: '-5.4%',
    trend: 'up',
    icon: TrendingUp,
  },
];

const topPosts = [
  {
    id: '1',
    title: 'پاکستان میں تعلیم کا مستقبل',
    views: 15420,
    visitors: 12350,
    avgTime: '5m 12s',
    bounceRate: '35%',
  },
  {
    id: '2',
    title: 'عالمی معیشت میں پاکستان کا کردار',
    views: 12340,
    visitors: 9870,
    avgTime: '4m 45s',
    bounceRate: '38%',
  },
  {
    id: '3',
    title: 'کرکٹ ورلڈ کپ: پاکستان کی تیاریاں',
    views: 9870,
    visitors: 7650,
    avgTime: '3m 30s',
    bounceRate: '42%',
  },
  {
    id: '4',
    title: 'نئی ٹیکنالوجی کے رجحانات',
    views: 8540,
    visitors: 6320,
    avgTime: '4m 15s',
    bounceRate: '40%',
  },
  {
    id: '5',
    title: 'صحت مند زندگی کے راز',
    views: 7230,
    visitors: 5890,
    avgTime: '3m 55s',
    bounceRate: '45%',
  },
];

const trafficSources = [
  { source: 'Direct', visits: 45230, percentage: 36 },
  { source: 'Organic Search', visits: 38450, percentage: 31 },
  { source: 'Social Media', visits: 24560, percentage: 20 },
  { source: 'Referral', visits: 12340, percentage: 10 },
  { source: 'Email', visits: 4012, percentage: 3 },
];

const deviceBreakdown = [
  { device: 'Mobile', percentage: 58, color: 'bg-blue-500' },
  { device: 'Desktop', percentage: 35, color: 'bg-green-500' },
  { device: 'Tablet', percentage: 7, color: 'bg-yellow-500' },
];

const languageBreakdown = [
  { language: 'Urdu', views: 89450, percentage: 72 },
  { language: 'Arabic', views: 35142, percentage: 28 },
];

export default function AnalyticsPage() {
  const [dateRange, setDateRange] = useState('7d');

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Analytics</h1>
          <p className="text-muted-foreground">
            Track your blog performance and visitor insights
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-[160px]">
              <Calendar className="me-2 h-4 w-4" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="yesterday">Yesterday</SelectItem>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">Export</Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="flex items-center text-xs">
                {stat.trend === 'up' ? (
                  <ArrowUpRight className="me-1 h-3 w-3 text-green-500" />
                ) : (
                  <ArrowDownRight className="me-1 h-3 w-3 text-red-500" />
                )}
                <span className={stat.trend === 'up' ? 'text-green-500' : 'text-red-500'}>
                  {stat.change}
                </span>
                <span className="ms-1 text-muted-foreground">vs last period</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Top Posts */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Top Performing Posts</CardTitle>
            <CardDescription>
              Posts with the most views in the selected period
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Post Title</TableHead>
                  <TableHead className="text-end">Views</TableHead>
                  <TableHead className="text-end">Visitors</TableHead>
                  <TableHead className="text-end">Avg. Time</TableHead>
                  <TableHead className="text-end">Bounce Rate</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {topPosts.map((post, index) => (
                  <TableRow key={post.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">{index + 1}</Badge>
                        <span className="font-medium line-clamp-1">{post.title}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-end">
                      {post.views.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-end">
                      {post.visitors.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-end">{post.avgTime}</TableCell>
                    <TableCell className="text-end">{post.bounceRate}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Traffic Sources */}
        <Card>
          <CardHeader>
            <CardTitle>Traffic Sources</CardTitle>
            <CardDescription>Where your visitors come from</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {trafficSources.map((source) => (
                <div key={source.source} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{source.source}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-muted-foreground">
                      {source.visits.toLocaleString()} visits
                    </span>
                    <div className="w-24">
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full"
                          style={{ width: `${source.percentage}%` }}
                        />
                      </div>
                    </div>
                    <span className="w-12 text-end text-sm font-medium">
                      {source.percentage}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Device & Language Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Audience Breakdown</CardTitle>
            <CardDescription>Device and language distribution</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Device Breakdown */}
            <div>
              <h4 className="text-sm font-medium mb-3">By Device</h4>
              <div className="flex h-4 rounded-full overflow-hidden">
                {deviceBreakdown.map((device) => (
                  <div
                    key={device.device}
                    className={`${device.color}`}
                    style={{ width: `${device.percentage}%` }}
                  />
                ))}
              </div>
              <div className="flex justify-between mt-2">
                {deviceBreakdown.map((device) => (
                  <div key={device.device} className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${device.color}`} />
                    <span className="text-sm">
                      {device.device} ({device.percentage}%)
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Language Breakdown */}
            <div>
              <h4 className="text-sm font-medium mb-3">By Language</h4>
              <div className="space-y-3">
                {languageBreakdown.map((lang) => (
                  <div key={lang.language} className="flex items-center justify-between">
                    <span className="font-medium">{lang.language}</span>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-muted-foreground">
                        {lang.views.toLocaleString()} views
                      </span>
                      <div className="w-24">
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full"
                            style={{ width: `${lang.percentage}%` }}
                          />
                        </div>
                      </div>
                      <span className="w-12 text-end text-sm font-medium">
                        {lang.percentage}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
