"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Botchat from "@/components/Botchat";
import { motion } from "framer-motion";
import {
  Shield,
  CheckCircle,
  Phone,
  Mail,
  Building2,
  MapPin,
  Landmark,
  FileText,
} from "lucide-react";
import { useSiteSettings } from "@/lib/hooks/useSiteSettings";
import { LEGAL_ENTITY, LEGAL_POLICIES } from "@/data/legalPolicies";

export default function ChinhSachPage() {
  const { settings } = useSiteSettings();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-600 to-green-700 py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/15 text-white px-4 py-1.5 rounded-full text-sm font-medium mb-4">
              <FileText className="w-4 h-4" />
              Hồ sơ công bố minh bạch theo quy định TMĐT
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Chính sách &amp; Quy định Giao dịch
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto">
              Toàn bộ chính sách bảo mật, giá bán, giao nhận, thanh toán, bảo hành chính hãng / 6 tháng tại {LEGAL_ENTITY.brandName}, đổi trả 7 ngày, giải quyết khiếu nại và tiêu chuẩn thiết bị tân trang.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <main className="py-10 md:py-14 px-4">
        <div className="max-w-6xl mx-auto space-y-10">
          {/* Quick Navigation Pills */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 md:p-5">
            <div className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
              Mục lục chính sách công bố
            </div>
            <div className="flex flex-wrap gap-2">
              {LEGAL_POLICIES.map((policy) => (
                <a
                  key={policy.id}
                  href={`#${policy.id}`}
                  className="px-3.5 py-2 rounded-xl bg-green-50 hover:bg-green-600 text-green-800 hover:text-white border border-green-200 text-xs md:text-sm font-semibold transition-colors"
                >
                  {policy.shortTitle}
                </a>
              ))}
            </div>
          </div>

          {/* Legal Entity Info Box */}
          <div className="bg-white rounded-2xl border border-green-200 shadow-sm p-6 md:p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-green-600 text-white flex items-center justify-center">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg md:text-xl font-bold text-gray-900">
                  Thông tin đơn vị vận hành
                </h2>
                <p className="text-sm text-gray-500">
                  Công bố theo Nghị định 52/2013/NĐ-CP &amp; Nghị định 85/2021/NĐ-CP
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 space-y-1.5">
                <p className="font-bold text-gray-900">{LEGAL_ENTITY.companyName}</p>
                <p>
                  Mã số thuế / ĐKDN:{" "}
                  <span className="font-semibold text-gray-900">{LEGAL_ENTITY.taxId}</span>
                </p>
                <p className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                  <span>
                    <strong>Trụ sở chính:</strong> {LEGAL_ENTITY.headquarters}
                  </span>
                </p>
                <p className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                  <span>
                    <strong>Điểm tiếp nhận BH &amp; khiếu nại:</strong> {LEGAL_ENTITY.servicePoint}
                  </span>
                </p>
              </div>

              <div className="bg-green-50/70 rounded-xl p-4 border border-green-100 space-y-1.5">
                <p className="flex items-center gap-2 font-semibold text-gray-900">
                  <Landmark className="w-4 h-4 text-green-600 shrink-0" />
                  Tài khoản nhận thanh toán chính thức
                </p>
                <p>
                  Chủ tài khoản: <span className="font-semibold">{LEGAL_ENTITY.bankAccount.owner}</span>
                </p>
                <p>
                  Số tài khoản:{" "}
                  <span className="font-bold text-green-700">{LEGAL_ENTITY.bankAccount.accountNumber}</span>
                </p>
                <p>{LEGAL_ENTITY.bankAccount.bankName}</p>
              </div>
            </div>
          </div>

          {/* 8 Legal Policy Sections */}
          <div className="space-y-8">
            {LEGAL_POLICIES.map((policy) => (
              <section
                key={policy.id}
                id={policy.id}
                className="scroll-mt-28 bg-white rounded-2xl border border-gray-200 shadow-sm p-6 md:p-8"
              >
                <div className="border-b border-gray-100 pb-4 mb-6">
                  <div className="flex items-center gap-2 text-green-600 text-xs font-bold uppercase tracking-wider mb-1">
                    <Shield className="w-4 h-4" />
                    {policy.shortTitle}
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                    {policy.title}
                  </h2>
                  <p className="text-gray-600 mt-2">{policy.summary}</p>
                </div>

                <div className="space-y-6">
                  {policy.subSections.map((sub, idx) => (
                    <div key={idx} className="bg-gray-50 rounded-xl p-5 border border-gray-100">
                      <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">
                        {sub.heading}
                      </h3>

                      {sub.paragraphs?.map((para, pIdx) => (
                        <p key={pIdx} className="text-gray-700 text-sm md:text-base leading-relaxed mb-2 last:mb-0">
                          {para}
                        </p>
                      ))}

                      {sub.bullets && (
                        <ul className="space-y-2 text-gray-700 text-sm md:text-base">
                          {sub.bullets.map((bullet, bIdx) => (
                            <li key={bIdx} className="flex items-start gap-2.5">
                              <CheckCircle className="w-4 h-4 text-green-600 mt-1 shrink-0" />
                              <span className="leading-relaxed">{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Contact Support */}
          <section className="pt-4">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center justify-center gap-3">
                <Phone className="w-7 h-7 text-green-600" />
                Kênh tiếp nhận hỗ trợ &amp; khiếu nại chính thức
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-green-50 rounded-2xl p-6 md:p-8 border border-green-200">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Hotline hỗ trợ</h3>
                    <p className="text-sm text-gray-600">{LEGAL_ENTITY.supportHours}</p>
                  </div>
                </div>
                <p className="text-2xl font-bold text-green-700">
                  {settings.phone || LEGAL_ENTITY.hotline}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  Hotline pháp lý &amp; phản ánh: {LEGAL_ENTITY.secondaryHotline}
                </p>
              </div>

              <div className="bg-teal-50 rounded-2xl p-6 md:p-8 border border-teal-200">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Email tiếp nhận</h3>
                    <p className="text-sm text-gray-600">Phản hồi trong 24 giờ làm việc</p>
                  </div>
                </div>
                <p className="text-lg font-bold text-teal-700">
                  {settings.email || LEGAL_ENTITY.emails.admin}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  Bảo hành &amp; hủy đơn: {LEGAL_ENTITY.emails.warranty} • Dữ liệu: {LEGAL_ENTITY.emails.corporate}
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
      <Botchat />
    </div>
  );
}
