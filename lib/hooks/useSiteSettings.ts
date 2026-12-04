import { useState, useEffect } from 'react';
import { createClient } from '@/lib/database/client';

export interface SiteSettings {
  siteName: string;
  siteDescription: string;
  email: string;
  phone: string;
  address?: string;
  facebookUrl?: string;
  instagramUrl?: string;
  youtubeUrl?: string;
  zaloUrl?: string;
}

const defaultSettings: SiteSettings = {
  siteName: 'Refurbest',
  siteDescription: 'Thiết bị công nghệ đã qua sử dụng kiểm định minh bạch - Tiết kiệm thông minh, bảo hành theo hãng hoặc 6 tháng tại Refurbest',
  email: 'info@tnmgroup.vn',
  phone: '0288 8993 889',
  address: '146 Nguyễn Văn Trỗi, Phường Phú Nhuận, Tp.Hồ Chí Minh',
};

export function useSiteSettings() {
  const [settings, setSettings] = useState<SiteSettings>(defaultSettings);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const database = createClient();
        const { data, error } = await database
          .from('site_settings')
          .select('*')
          .single();

        if (!error && data) {
          setSettings({
            siteName: data.site_name || defaultSettings.siteName,
            siteDescription: data.site_description || defaultSettings.siteDescription,
            email: data.email || defaultSettings.email,
            phone: data.phone || defaultSettings.phone,

            // ĐIỂM QUAN TRỌNG: Chỉ dùng địa chỉ tĩnh, KHÔNG dùng data.address từ database nữa
            address: defaultSettings.address,

            facebookUrl: data.facebook_url,
            instagramUrl: data.instagram_url,
            youtubeUrl: data.youtube_url,
            zaloUrl: data.zalo_url,
          });
        }
      } catch (error) {
        console.error('Error loading site settings:', error);
      } finally {
        setLoading(false);
      }
    };

    loadSettings();
  }, []);

  return { settings, loading };
}
