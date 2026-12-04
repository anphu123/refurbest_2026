import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Refurbest - Thiết bị công nghệ đã qua sử dụng kiểm định minh bạch",
  description: "Refurbest - Nền tảng thiết bị công nghệ đã qua sử dụng kiểm định minh bạch nguồn gốc, kiểm tra hơn 20 điểm kỹ thuật, bảo hành theo hãng hoặc 6 tháng tại Refurbest, giao hàng toàn quốc.",
  icons: {
    icon: "/Refurbest.png",
    shortcut: "/Refurbest.png",
    apple: "/Refurbest.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

