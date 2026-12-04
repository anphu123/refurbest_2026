"use client";

import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";
import FadeInWhenVisible from "@/components/animations/FadeInWhenVisible";
import { useState, useEffect } from "react";
import { createClient } from "@/lib/database/client";

interface WhyChooseItem {
  icon: string;
  title: string;
  subtitle: string;
  description: string;
}

export default function WhyChooseUs() {
  const [mounted, setMounted] = useState(false);
  const [title, setTitle] = useState("Lý do nên chọn thiết bị tân trang");
  const [subtitle, setSubtitle] = useState("Tiết kiệm thông minh, chất lượng đảm bảo, bảo vệ môi trường");
  const [features, setFeatures] = useState<WhyChooseItem[]>([
    {
      icon: "Award",
      title: "Như mới",
      subtitle: "Chất lượng đảm bảo",
      description: "Thiết bị được kiểm định nghiêm ngặt, thay thế linh kiện nếu cần, đảm bảo hoạt động ổn định như máy mới",
    },
    {
      icon: "Percent",
      title: "50%",
      subtitle: "Tiết kiệm đến 50%",
      description: "So với thiết bị mới, bạn có thể tiết kiệm từ 20–80%, mà vẫn được bảo hành rõ ràng",
    },
    {
      icon: "Shield",
      title: "6 tháng",
      subtitle: "Bảo hành 6 tháng / Hãng",
      description: "Còn bảo hành hãng sẽ bảo hành theo hãng; hết bảo hành hãng, Refurbest bảo hành 6 tháng (còn tem niêm phong)",
    },
    {
      icon: "RefreshCw",
      title: "7 ngày",
      subtitle: "Đổi trả 7 ngày",
      description: "Đổi trả trong 7 ngày khi máy nguyên vẹn, còn tem niêm phong và có video mở hộp/khui hàng",
    },
    {
      icon: "Truck",
      title: "Toàn quốc",
      subtitle: "Giao hàng toàn quốc",
      description: "Phí vận chuyển tính theo biểu phí đơn vị vận chuyển. Giao nhanh 1–2 ngày nội thành",
    },
    {
      icon: "Headphones",
      title: "07h30–22h00",
      subtitle: "Hỗ trợ 07h30 – 22h00",
      description: "Đội ngũ kỹ thuật sẵn sàng hỗ trợ từ 07h30 đến 22h00 hàng ngày qua hotline, Zalo và email",
    },
  ]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    
    const loadSettings = async () => {
      const database = createClient();
      const { data } = await database
        .from('site_settings')
        .select('why_choose_title, why_choose_subtitle, why_choose_items')
        .single();
      
      if (data) {
        if (data.why_choose_title) setTitle(data.why_choose_title);
        if (data.why_choose_subtitle) setSubtitle(data.why_choose_subtitle);
        if (data.why_choose_items && Array.isArray(data.why_choose_items)) {
          setFeatures(data.why_choose_items);
        }
      }
    };
    
    loadSettings();
  }, [mounted]);

  const getIcon = (iconName: string) => {
    const Icon = (LucideIcons as any)[iconName] || LucideIcons.CheckCircle;
    return Icon;
  };

  return (
    <section className="py-16 md:py-20 bg-white relative overflow-hidden">
      {/* Subtle green grid */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(#16a34a 1px, transparent 1px), linear-gradient(90deg, #16a34a 1px, transparent 1px)',
          backgroundSize: '48px 48px'
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <FadeInWhenVisible>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display text-gray-900 mb-4">
              {title}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              {subtitle}
            </p>
          </div>
        </FadeInWhenVisible>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = getIcon(feature.icon);
            return (
              <FadeInWhenVisible key={feature.title} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -2 }}
                  className="group relative bg-white rounded-2xl p-6 md:p-7 shadow-soft hover:shadow-medium transition-all duration-200 border border-gray-200/80 overflow-hidden"
                >
                  {/* Gradient background on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-green-500 to-green-600 opacity-0 group-hover:opacity-5 transition-opacity duration-300" />

                  {/* Icon */}
                  <motion.div
                    whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                    transition={{ duration: 0.5 }}
                    className="relative w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:shadow-xl transition-shadow"
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </motion.div>

                  {/* Stats badge */}
                  <div className="absolute top-6 right-6 bg-gray-900 text-white px-3 py-1.5 rounded-full text-xs font-bold">
                    {feature.title}
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-red-600 transition-colors">
                    {feature.subtitle}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Decorative element */}
                  <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-gray-50 to-transparent rounded-tl-full" />
                </motion.div>
              </FadeInWhenVisible>
            );
          })}
        </div>

        {/* CTA Section */}
        <FadeInWhenVisible delay={0.6}>
          <div className="mt-16 text-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="inline-block"
            >
              <a
                href="#products"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-red-600 to-orange-600 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl-colored hover:shadow-2xl transition-all"
              >
                Khám phá sản phẩm ngay
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  →
                </motion.span>
              </a>
            </motion.div>
          </div>
        </FadeInWhenVisible>
      </div>
    </section>
  );
}

