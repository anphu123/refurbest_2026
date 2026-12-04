"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, Truck, Package, Home } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Botchat from "@/components/Botchat";

export default function SuccessPage() {
  const [showConfetti, setShowConfetti] = useState(false);
  const [orderNumber, setOrderNumber] = useState<string>("");

  useEffect(() => {
    setShowConfetti(true);
    const timer = setTimeout(() => setShowConfetti(false), 3000);
    
    // Get order number from URL params
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const orderParam = params.get('order');
      if (orderParam) {
        setOrderNumber(orderParam);
      }
    }
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 flex flex-col">
      <Header />
      <div className="flex-1 flex justify-center py-6 sm:py-8 px-4 relative overflow-hidden">
      {/* Confetti Animation */}
      {showConfetti && (
          <div className="absolute inset-0 pointer-events-none z-10">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ 
                  x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
                y: -10,
                rotate: 0,
                scale: 1
              }}
              animate={{ 
                  y: (typeof window !== 'undefined' ? window.innerHeight : 800) + 10,
                rotate: 360,
                scale: 0
              }}
              transition={{ 
                duration: 3,
                delay: Math.random() * 2,
                ease: "easeOut"
              }}
              className="absolute w-2 h-2 rounded-full"
              style={{
                backgroundColor: ['#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'][Math.floor(Math.random() * 5)]
              }}
            />
          ))}
        </div>
      )}

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="bg-white rounded-3xl shadow-lg p-6 sm:p-8 max-w-2xl w-full text-center relative overflow-hidden"
        style={{ boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' }}
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-8 right-8 w-32 h-32 rounded-full bg-green-500"></div>
          <div className="absolute bottom-8 left-8 w-24 h-24 rounded-full bg-emerald-500"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-green-400"></div>
        </div>

        <div className="relative z-10">
          {/* Success Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ 
              type: "spring", 
              damping: 10, 
              stiffness: 100,
              delay: 0.2 
            }}
            className="w-24 h-24 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg"
          >
            <CheckCircle className="w-12 h-12 text-white" />
          </motion.div>

          {/* Success Message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Đặt hàng thành công! 🎉
            </h1>
            <p className="text-lg text-gray-600 mb-2">
              Cảm ơn bạn đã tin tưởng và mua sắm tại cửa hàng của chúng tôi
            </p>
            <p className="text-sm text-gray-600 max-w-lg mx-auto">
              Refurbest cam kết gửi ảnh thực tế đúng máy qua email trong vòng <strong>5 phút</strong>. Quý khách vui lòng xác nhận giữ đơn trong vòng <strong>2 giờ</strong> qua Zalo hoặc gọi điện (<strong className="text-green-700">0288 8993 889</strong>) trước khi đơn hàng được giao đi.
            </p>
          </motion.div>

          {/* Order Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-gradient-to-r from-green-50 to-green-50 border border-green-200 rounded-2xl p-6 mb-8"
          >
            <h2 className="text-xl font-bold text-gray-900 mb-4">Thông tin đơn hàng</h2>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <Package className="w-4 h-4 text-green-600" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-gray-900">Mã đơn hàng</p>
                  <p className="text-gray-600">{orderNumber ? `#${orderNumber}` : 'Đang tải...'}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <Truck className="w-4 h-4 text-green-600" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-gray-900">Dự kiến giao hàng</p>
                  <p className="text-gray-600">2-4 giờ tới</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Next Steps */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mb-8"
          >
            <h3 className="text-lg font-bold text-gray-900 mb-4">Bước tiếp theo</h3>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div className="flex flex-col items-center gap-2 p-4 bg-gray-50 rounded-xl">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <Package className="w-5 h-5 text-green-600" />
                </div>
                <p className="font-semibold text-gray-900">Chuẩn bị hàng</p>
                <p className="text-gray-600 text-center">Đơn hàng đang được chuẩn bị</p>
              </div>
              <div className="flex flex-col items-center gap-2 p-4 bg-gray-50 rounded-xl">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                  <Truck className="w-5 h-5 text-orange-600" />
                </div>
                <p className="font-semibold text-gray-900">Giao hàng</p>
                <p className="text-gray-600 text-center">Shipper sẽ liên hệ bạn</p>
              </div>
              <div className="flex flex-col items-center gap-2 p-4 bg-gray-50 rounded-xl">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <p className="font-semibold text-gray-900">Hoàn thành</p>
                <p className="text-gray-600 text-center">Nhận hàng và thanh toán</p>
              </div>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="flex justify-center"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button asChild className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-8 py-3">
                <Link href="/" className="flex items-center gap-2">
                  <Home className="w-4 h-4" />
                  <span>Về trang chủ</span>
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
      </div>
      <Footer />
      <Botchat />
    </div>
  );
}