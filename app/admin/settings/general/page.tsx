'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Save, Loader2, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardContent,
  CardDescription,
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
import { Separator } from '@/components/ui/separator';
import { toast } from '@/hooks/use-toast';

const settingsSchema = z.object({
  siteNameEn: z.string().min(1, 'Site name is required'),
  siteNameUr: z.string().min(1, 'Urdu site name is required'),
  siteNameAr: z.string().min(1, 'Arabic site name is required'),
  taglineEn: z.string().optional(),
  taglineUr: z.string().optional(),
  taglineAr: z.string().optional(),
  siteUrl: z.string().url('Must be a valid URL'),
  adminEmail: z.string().email('Must be a valid email'),
  timezone: z.string(),
  dateFormat: z.string(),
  defaultLanguage: z.enum(['ur', 'ar', 'en']),
});

type SettingsForm = z.infer<typeof settingsSchema>;

export default function GeneralSettingsPage() {
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<SettingsForm>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      siteNameEn: 'NewsBlog',
      siteNameUr: 'نیوز بلاگ',
      siteNameAr: 'مدونة الأخبار',
      taglineEn: 'Your trusted news source',
      taglineUr: 'آپ کا قابل اعتماد خبری ذریعہ',
      taglineAr: 'مصدرك الإخباري الموثوق',
      siteUrl: 'https://newsblog.com',
      adminEmail: 'admin@newsblog.com',
      timezone: 'Asia/Karachi',
      dateFormat: 'DD/MM/YYYY',
      defaultLanguage: 'ur',
    },
  });

  const onSubmit = async (data: SettingsForm) => {
    setIsLoading(true);

    try {
      // In production, save to database via API
      console.log('Saving settings:', data);

      toast({
        title: 'Success',
        description: 'Settings saved successfully!',
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to save settings. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">General Settings</h1>
          <p className="text-muted-foreground">
            Configure your site's basic settings
          </p>
        </div>
        <Button
          type="submit"
          form="settings-form"
          disabled={isLoading}
        >
          {isLoading ? (
            <Loader2 className="me-2 h-4 w-4 animate-spin" />
          ) : (
            <Save className="me-2 h-4 w-4" />
          )}
          Save Changes
        </Button>
      </div>

      <form id="settings-form" onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Site Identity */}
        <Card>
          <CardHeader>
            <CardTitle>Site Identity</CardTitle>
            <CardDescription>
              Configure your site name and tagline in multiple languages
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="siteNameEn">Site Name (English)</Label>
                <Input id="siteNameEn" {...register('siteNameEn')} />
                {errors.siteNameEn && (
                  <p className="text-sm text-destructive">{errors.siteNameEn.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="siteNameUr">Site Name (Urdu)</Label>
                <Input id="siteNameUr" dir="rtl" {...register('siteNameUr')} />
                {errors.siteNameUr && (
                  <p className="text-sm text-destructive">{errors.siteNameUr.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="siteNameAr">Site Name (Arabic)</Label>
                <Input id="siteNameAr" dir="rtl" {...register('siteNameAr')} />
                {errors.siteNameAr && (
                  <p className="text-sm text-destructive">{errors.siteNameAr.message}</p>
                )}
              </div>
            </div>

            <Separator />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="taglineEn">Tagline (English)</Label>
                <Input id="taglineEn" {...register('taglineEn')} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="taglineUr">Tagline (Urdu)</Label>
                <Input id="taglineUr" dir="rtl" {...register('taglineUr')} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="taglineAr">Tagline (Arabic)</Label>
                <Input id="taglineAr" dir="rtl" {...register('taglineAr')} />
              </div>
            </div>

            <Separator />

            {/* Logo Upload */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>Site Logo</Label>
                <div className="border-2 border-dashed rounded-lg p-6 text-center">
                  <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                  <p className="text-sm text-muted-foreground mb-2">
                    Recommended: 200x50px, PNG or SVG
                  </p>
                  <Button variant="outline" size="sm" type="button">
                    Upload Logo
                  </Button>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Favicon</Label>
                <div className="border-2 border-dashed rounded-lg p-6 text-center">
                  <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                  <p className="text-sm text-muted-foreground mb-2">
                    Recommended: 32x32px, ICO or PNG
                  </p>
                  <Button variant="outline" size="sm" type="button">
                    Upload Favicon
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Site Address */}
        <Card>
          <CardHeader>
            <CardTitle>Site Address</CardTitle>
            <CardDescription>
              Configure your site's URL and admin email
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="siteUrl">Site URL</Label>
                <Input id="siteUrl" type="url" {...register('siteUrl')} />
                {errors.siteUrl && (
                  <p className="text-sm text-destructive">{errors.siteUrl.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="adminEmail">Admin Email</Label>
                <Input id="adminEmail" type="email" {...register('adminEmail')} />
                {errors.adminEmail && (
                  <p className="text-sm text-destructive">{errors.adminEmail.message}</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Regional Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Regional Settings</CardTitle>
            <CardDescription>
              Configure timezone, date format, and default language
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Timezone</Label>
                <Select
                  value={watch('timezone')}
                  onValueChange={(value) => setValue('timezone', value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Asia/Karachi">Asia/Karachi (PKT)</SelectItem>
                    <SelectItem value="Asia/Riyadh">Asia/Riyadh (AST)</SelectItem>
                    <SelectItem value="Asia/Dubai">Asia/Dubai (GST)</SelectItem>
                    <SelectItem value="UTC">UTC</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Date Format</Label>
                <Select
                  value={watch('dateFormat')}
                  onValueChange={(value) => setValue('dateFormat', value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                    <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                    <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Default Language</Label>
                <Select
                  value={watch('defaultLanguage')}
                  onValueChange={(value) => setValue('defaultLanguage', value as 'ur' | 'ar' | 'en')}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ur">اردو (Urdu)</SelectItem>
                    <SelectItem value="ar">العربية (Arabic)</SelectItem>
                    <SelectItem value="en">English</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}
