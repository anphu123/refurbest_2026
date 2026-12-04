/**
 * Tập trung toàn bộ chuỗi văn bản (strings) & hàm tạo mô tả theo biến
 * cho dữ liệu mẫu Refurbest.
 */

export const BRAND_PROMISE_SHORT =
  "Đã qua kiểm định hơn 20 điểm tại Refurbest, bảo hành theo hãng (nếu còn) hoặc 6 tháng tại Refurbest (còn tem niêm phong) và đổi trả trong 7 ngày.";

export const GRADE_LABELS = {
  grade1: "Loại 1 (99%)",
  grade2: "Loại 2 (97%)",
  grade3: "Loại 3 (95%)",
} as const;

export interface DeviceDescVars {
  model: string;
  highlight: string;
  grade?: string;
  battery?: number;
}

export function buildPhoneDescription({
  model,
  highlight,
  grade = GRADE_LABELS.grade1,
  battery = 95,
}: DeviceDescVars): string {
  return `${model} (${grade}) — ${highlight}. Pin thực tế đạt ${battery}%, vệ sinh khử khuẩn UV-C sạch sẽ. ${BRAND_PROMISE_SHORT}`;
}

export function buildLaptopDescription({
  model,
  highlight,
  grade = GRADE_LABELS.grade1,
  battery = 95,
}: DeviceDescVars): string {
  return `${model} (${grade}) — ${highlight}. Đã vệ sinh tản nhiệt, tra keo mới, pin đạt ${battery}%. ${BRAND_PROMISE_SHORT}`;
}

export function buildWatchDescription({
  model,
  highlight,
  grade = GRADE_LABELS.grade1,
  battery = 96,
}: DeviceDescVars): string {
  return `${model} (${grade}) — ${highlight}. Kèm dây đeo vệ sinh sạch chuẩn, pin đạt ${battery}%. ${BRAND_PROMISE_SHORT}`;
}

export function buildAccessoryDescription({
  model,
  highlight,
}: Omit<DeviceDescVars, "grade" | "battery">): string {
  return `${model} — ${highlight}. Đã kiểm tra dòng điện & độ ổn định an toàn. Bảo hành 6 tháng (còn tem niêm phong) tại Refurbest.`;
}

export function buildSmartHomeDescription({
  model,
  highlight,
  grade = GRADE_LABELS.grade1,
}: Omit<DeviceDescVars, "battery">): string {
  return `${model} (${grade}) — ${highlight}. Đã vệ sinh màng lọc & kiểm định động cơ êm ái. ${BRAND_PROMISE_SHORT}`;
}

export const NEWS_CONTENT = {
  qc8Steps: {
    excerpt:
      "Khám phá cách Refurbest kiểm tra nguồn, bảo mật, màn hình, chức năng và dung lượng pin thực tế trước khi cấp tem QR.",
    body: `## Chuẩn kiểm định 6 giai đoạn, hơn 20 điểm minh bạch

Mỗi thiết bị tân trang tại **Refurbest** đều trải qua quy trình kiểm định 6 giai đoạn với hơn 20 điểm kiểm tra: Nguồn, Bảo mật, Màn hình, Chức năng, Mặt kính trước, Mặt kính sau, Khung viền và Dung lượng Pin thực tế.

- **Loại 1**: Không trầy xước, pin đạt từ **87% trở lên**.
- **Loại 2**: 1–3 vết trầy cực mảnh, tiết kiệm thêm đến 1,5 triệu đồng.
- **Bảo hành theo hãng (nếu còn) hoặc 6 tháng tại Refurbest** (điều kiện còn tem niêm phong), đổi trả trong **7 ngày** (máy nguyên vẹn, có video mở hộp).`,
  },
  ecoImpact: {
    excerpt:
      "Kéo dài vòng đời smartphone thêm 2–3 năm là cách thiết thực nhất để giảm rác thải điện tử và khai thác đất hiếm.",
    body: `## Hơi Thở Xanh từ lựa chọn công nghệ bền vững

Theo các nghiên cứu vòng đời sản phẩm, hơn **75% lượng phát thải carbon** của một chiếc điện thoại đến từ khâu khai thác nguyên liệu và sản xuất mới.

Khi chọn thiết bị tân trang chuẩn sạch tại Refurbest, bạn vừa tiết kiệm 25–40% chi phí, vừa góp phần giảm trung bình **60–72kg CO₂** ra môi trường.`,
  },
  ecoBoxLaunch: {
    excerpt:
      "Loại bỏ hoàn toàn xốp nhựa, sử dụng khay bã mía phân hủy sinh học và mã QR tra cứu trực tiếp hồ sơ máy.",
    body: `## Bao bì xanh không nhựa dùng một lần

Từ tháng 12/2026, toàn bộ đơn hàng tại Refurbest được đóng gói trong hộp **Eco-Box** làm từ giấy Kraft 3 lớp tái chế, in mực đậu nành và khay định hình bằng bột bã mía.

Mỗi hộp đều dán **Tem niêm phong QR** giúp khách hàng quét và đối chiếu IMEI, phần trăm pin cũng như tên kỹ thuật viên kiểm định.`,
  },
  laptopGuide: {
    excerpt:
      "Với số chu kỳ sạc thấp và ngoại hình 99%, laptop tân trang giúp bạn tiết kiệm ngay 30% chi phí.",
    body: `## Hiệu năng tương đương, chi phí tối ưu

Những chiếc laptop thu hồi từ doanh nghiệp hoặc trưng bày thường có pin trên **94%** và ngoại hình gần như nguyên vẹn.

Tại Refurbest, toàn bộ máy đều được vệ sinh tản nhiệt, tra keo mới và bảo hành theo hãng (nếu còn) hoặc 6 tháng tại Refurbest (còn tem niêm phong).`,
  },
  batteryCare: {
    excerpt:
      "Sử dụng củ sạc chính hãng chuẩn PD, bật giới hạn sạc 80% và tránh vừa sạc vừa chơi game nặng.",
    body: `## 3 thói quen vàng bảo vệ pin Lithium-ion

1. Ưu tiên củ sạc có chip điều chỉnh dòng ổn định.
2. Bật tính năng **Sạc pin được tối ưu hóa** trong Cài đặt.
3. Tránh để máy cạn kiệt về 0% quá thường xuyên.`,
  },
};

export const QA_COPY = {
  q1: {
    question: "Máy Loại 1 tại Refurbest pin còn bao nhiêu phần trăm ạ?",
    answer:
      "Các máy Loại 1 (đẹp keng 99%) đều được kiểm định pin thực tế đạt từ 87% trở lên (đa số 92%–98%) và đi kèm phiếu kiểm định QR.",
  },
  q2: {
    question: "Mua hàng online có được kiểm tra tem QR trước khi thanh toán không?",
    answer:
      "Có ạ! Bạn được đồng kiểm ngoại hình, quét mã QR trên tem niêm phong để xem hồ sơ kiểm định hơn 20 điểm trước khi nhận hàng.",
  },
};
