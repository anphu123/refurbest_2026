import { Package, ShoppingCart, CreditCard, Shield, Info } from "lucide-react";

export interface FAQItem {
  q: string;
  a: string;
}

export interface FAQCategory {
  category: string;
  icon: any;
  color: string;
  questions: FAQItem[];
}

export const faqCategories: FAQCategory[] = [
  {
    category: "Về sản phẩm",
    icon: Package,
    color: "blue",
    questions: [
      {
        q: "Thiết bị Refurbish là gì?",
        a: "Là thiết bị công nghệ đã qua sử dụng (secondary devices) hoặc hàng trưng bày được Refurbest tuyển chọn, kiểm định minh bạch nguồn gốc, kiểm tra nghiêm ngặt hơn 20 điểm kỹ thuật, làm sạch và phân loại rõ ràng (Loại 1–5) kèm đầy đủ chứng từ và chính sách bảo hành chính quy."
      },
      {
        q: "Có khác gì hàng cũ thông thường không?",
        a: "Có. Hàng cũ trôi nổi thường không rõ nguồn gốc, thiếu kiểm định và bảo hành mơ hồ. Thiết bị tại Refurbest có nguồn gốc hợp pháp, được kiểm tra phần cứng/pin bài bản, công bố trung thực tình trạng thực tế, gửi ảnh thật đúng máy trước khi giao và có bảo hành rõ ràng."
      },
      {
        q: "Máy refurbish dùng có ổn định như máy mới không?",
        a: "Thiết bị đủ điều kiện bán lẻ được kiểm tra toàn diện phần cứng, pin và chức năng nhằm đảm bảo hoạt động ổn định, đồng thời công bố rõ ngoại hình và phần trăm pin thực tế để bạn lựa chọn."
      },
      {
        q: "Pin còn bao nhiêu %?",
        a: "Pin luôn đảm bảo từ 80–100%. Loại A+ thường trên 87%. Có thể thay pin mới nếu yêu cầu."
      },
      {
        q: "Phân loại ngoại hình thế nào?",
        a: "Refurbest chia làm 5 loại: Loại 1 (A+): Như mới, không trầy, pin cao. Loại 2 (A): Xước nhẹ, pin trung bình. Loại 3 (B): Trầy rõ, ngoại hình kém hơn nhưng vẫn dùng tốt. Loại 4: Móp, nứt nhẹ, có thể lỗi phụ. Loại 5: Lỗi chức năng hoặc vỡ – bán cho kỹ thuật, linh kiện."
      },
      {
        q: "Có kèm phụ kiện gì không?",
        a: "Có sạc và cáp (zin hoặc loại tốt), không bao gồm hộp hoặc tai nghe trừ khi có ghi rõ."
      },
      {
        q: "Chọn được màu hoặc cấu hình không?",
        a: "Có. Tùy mẫu máy, khách có thể chọn màu/cấu hình trong tùy chọn khi đặt hàng."
      },
      {
        q: "Còn bảo hành chính hãng thì sao?",
        a: "Nếu sản phẩm còn thời hạn bảo hành chính hãng thì bảo hành theo chính sách của hãng. Nếu hết thời hạn bảo hành chính hãng thì Refurbest bảo hành trong vòng 6 tháng với điều kiện máy còn nguyên tem niêm phong, không bị mất tem."
      },
      {
        q: "Có bị dính iCloud/FRP không?",
        a: "Không. Chúng tôi chỉ bán thiết bị đã gỡ sạch toàn bộ tài khoản cũ."
      },
      {
        q: "Đã thay linh kiện chưa?",
        a: "Nếu có thay, sẽ ghi rõ trong mô tả và chỉ dùng linh kiện đạt chuẩn."
      }
    ]
  },
  {
    category: "Về mua hàng",
    icon: ShoppingCart,
    color: "green",
    questions: [
      {
        q: "Làm sao để đặt hàng?",
        a: "Chọn sản phẩm → chọn loại hàng → điền thông tin → nhận ảnh thật đúng máy qua email trong vòng 5 phút → xác nhận giữ đơn trong 2 giờ qua Zalo hoặc gọi điện (0288 8993 889)."
      },
      {
        q: "Bao lâu nhận được ảnh thật?",
        a: "Refurbest cam kết gửi ảnh thật đúng máy qua email trong vòng 5 phút sau khi đặt đơn."
      },
      {
        q: "Không ưng ảnh thật thì sao?",
        a: "Bạn có quyền từ chối, không bắt buộc phải mua."
      },
      {
        q: "Giữ máy rồi thanh toán sau được không?",
        a: "Có. Sau khi bạn xác nhận giữ máy trong 2 giờ qua Zalo hoặc gọi điện, chúng tôi mới tiến hành giao hàng."
      },
      {
        q: "Có showroom không?",
        a: "Có. Showroom Công ty Tầm Nhìn Mới / Refurbest — điểm tiếp nhận tại 146 Nguyễn Văn Trỗi, Phường Phú Nhuận, Tp.Hồ Chí Minh. Bạn có thể đặt online và đến nhận máy trực tiếp."
      }
    ]
  },
  {
    category: "Về thanh toán",
    icon: CreditCard,
    color: "purple",
    questions: [
      {
        q: "Có thanh toán COD không?",
        a: "Có, hỗ trợ toàn quốc."
      },
      {
        q: "Chuyển khoản trước được không?",
        a: "Có. Bạn sẽ nhận được thông tin tài khoản sau khi xác nhận đơn."
      },
      {
        q: "Hỗ trợ Momo/VNPay không?",
        a: "Sắp triển khai. Hiện ưu tiên COD và chuyển khoản."
      },
      {
        q: "Lỡ đặt nhầm đơn thì sao?",
        a: "Bạn có thể huỷ bằng cách phản hồi email hoặc gọi hotline."
      },
      {
        q: "Có tính phí giao hàng không?",
        a: "Phí vận chuyển được tính theo biểu phí thực tế của đơn vị vận chuyển dựa trên địa chỉ giao nhận, khối lượng và phương thức vận chuyển."
      }
    ]
  },
  {
    category: "Bảo hành – đổi trả",
    icon: Shield,
    color: "orange",
    questions: [
      {
        q: "Chính sách bảo hành tại Refurbest như thế nào?",
        a: "Nếu sản phẩm còn thời hạn bảo hành chính hãng thì bảo hành theo chính hãng. Nếu đã hết bảo hành chính hãng, Refurbest bảo hành trong vòng 6 tháng với điều kiện còn nguyên tem niêm phong, không bị mất tem."
      },
      {
        q: "Lỗi có được đổi máy khác không?",
        a: "Có, đổi trả trong vòng 7 ngày kể từ ngày nhận hàng với điều kiện máy còn nguyên vẹn, còn nguyên tem niêm phong và có video mở hộp/khui hàng đối với tất cả thiết bị nhận về."
      },
      {
        q: "Bảo hành mất bao lâu?",
        a: "3–7 ngày làm việc tuỳ lỗi và loại thiết bị."
      },
      {
        q: "Có hỗ trợ kỹ thuật online không?",
        a: "Có qua Zalo, điện thoại (0288 8993 889) và email (info@tnmgroup.vn) trong khung giờ 07h30 – 22h00 hàng ngày."
      },
      {
        q: "Hết bảo hành rồi thì sao?",
        a: "Bạn vẫn được sửa chữa tính phí với mức giá ưu đãi tại Refurbest."
      }
    ]
  },
  {
    category: "Khác",
    icon: Info,
    color: "teal",
    questions: [
      {
        q: "Có thu mua máy cũ không?",
        a: "Có. Bạn gửi thông tin và ảnh để chúng tôi định giá."
      },
      {
        q: "Có trả góp không?",
        a: "Đang phát triển dịch vụ này. Sẽ cập nhật khi triển khai."
      },
      {
        q: "Mua số lượng lớn có giá sỉ không?",
        a: "Có chính sách riêng cho đại lý và cộng tác viên."
      },
      {
        q: "Thông tin của tôi có được bảo mật không?",
        a: "Có. Chúng tôi tuân thủ luật bảo vệ dữ liệu cá nhân."
      },
      {
        q: "Mua ở đây có giúp bảo vệ môi trường không?",
        a: "Có. Bạn góp phần giảm rác thải điện tử và tiêu dùng bền vững."
      }
    ]
  }
];
