export interface PolicySubSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface LegalPolicySection {
  id: string;
  shortTitle: string;
  title: string;
  summary: string;
  subSections: PolicySubSection[];
}

export const LEGAL_ENTITY = {
  companyName: "CÔNG TY TNHH SẢN XUẤT THƯƠNG MẠI DỊCH VỤ XUẤT NHẬP KHẨU TẦM NHÌN MỚI",
  brandName: "Refurbest",
  taxId: "0318821079",
  headquarters: "146 Nguyễn Văn Trỗi, Phường Phú Nhuận, Tp.Hồ Chí Minh",
  servicePoint: "146 Nguyễn Văn Trỗi, Phường Phú Nhuận, Tp.Hồ Chí Minh",
  hotline: "0288 8993 889",
  secondaryHotline: "0901 541 682",
  supportHours: "07h30 – 22h00 hàng ngày",
  emails: {
    admin: "info@tnmgroup.vn",
    corporate: "info@tnmgroup.vn",
    warranty: "baohanh@refurbest.vn",
  },
  bankAccount: {
    owner: "CÔNG TY TNHH SẢN XUẤT THƯƠNG MẠI DỊCH VỤ XUẤT NHẬP KHẨU TẦM NHÌN MỚI",
    accountNumber: "1054836272",
    bankName: "Vietcombank - Ngân hàng TMCP Ngoại Thương Việt Nam - Chi nhánh Hùng Vương",
  },
} as const;

export const LEGAL_POLICIES: LegalPolicySection[] = [
  {
    id: "bao-mat",
    shortTitle: "Bảo mật thông tin",
    title: "1. Chính sách bảo mật và dữ liệu cá nhân",
    summary:
      "Quy định về chủ thể xử lý, phạm vi thu thập, mục đích sử dụng, chia sẻ, lưu trữ, bảo vệ dữ liệu và quyền của khách hàng.",
    subSections: [
      {
        heading: "1.1. Chủ thể xử lý & phạm vi áp dụng",
        paragraphs: [
          `${LEGAL_ENTITY.companyName} (đơn vị vận hành ${LEGAL_ENTITY.brandName}), địa chỉ trụ sở: ${LEGAL_ENTITY.headquarters}; email: ${LEGAL_ENTITY.emails.corporate} / ${LEGAL_ENTITY.emails.admin}; hotline: ${LEGAL_ENTITY.secondaryHotline} / ${LEGAL_ENTITY.hotline}. Áp dụng cho khách truy cập, mua hàng, yêu cầu bảo hành hoặc liên hệ hỗ trợ.`,
        ],
      },
      {
        heading: "1.2. Phạm vi thu thập & mục đích sử dụng",
        bullets: [
          "Thông tin cá nhân: họ và tên, số điện thoại, email, địa chỉ giao nhận.",
          "Thông tin giao dịch & sản phẩm: đơn hàng, lịch sử mua hàng, thông tin thanh toán, hóa đơn, IMEI, số serial, lịch sử bảo hành và đổi trả.",
          "Thông tin kỹ thuật: địa chỉ IP, nhật ký truy cập, trình duyệt, thiết bị và cookie (cookie không thiết yếu cho phân tích/quảng cáo có thể được từ chối).",
          "Mục đích: quản lý tài khoản, xác nhận và giao đơn hàng, thanh toán, xuất hóa đơn, bảo hành/đổi trả, chăm sóc khách hàng, phòng chống gian lận và thực hiện nghĩa vụ pháp luật. Chỉ gửi tin tiếp thị khi có sự đồng ý của khách hàng.",
        ],
      },
      {
        heading: "1.3. Chia sẻ, lưu trữ & bảo mật thông tin",
        bullets: [
          "Chỉ chia sẻ trong phạm vi cần thiết với: đơn vị vận chuyển, ngân hàng/đơn vị thanh toán, đơn vị bảo hành và cơ quan nhà nước có thẩm quyền khi có yêu cầu hợp pháp. Không mua bán trái phép dữ liệu khách hàng.",
          "Dữ liệu được lưu trữ trong thời gian cần thiết để thực hiện giao dịch, bảo hành, khiếu nại và nghĩa vụ pháp lý; sau đó được xóa hoặc khử nhận dạng.",
          "Áp dụng kiểm soát phân quyền truy cập, bảo vệ dữ liệu truyền tải/lưu trữ, giám sát nguy cơ và xử lý sự cố (thông báo cho khách hàng và cơ quan có thẩm quyền khi có sự cố theo luật).",
        ],
      },
      {
        heading: "1.4. Quyền của khách hàng & tiếp nhận yêu cầu",
        paragraphs: [
          `Khách hàng có quyền được biết, đồng ý/rút lại sự đồng ý, truy cập, chỉnh sửa, yêu cầu cung cấp, xóa, hạn chế xử lý, phản đối và khiếu nại. Yêu cầu gửi về ${LEGAL_ENTITY.emails.admin} hoặc ${LEGAL_ENTITY.emails.corporate} (hoặc hotline ${LEGAL_ENTITY.hotline}). Công ty không yêu cầu khách cung cấp mật khẩu, mã OTP vượt quá nhu cầu xác minh.`,
        ],
      },
    ],
  },
  {
    id: "gia",
    shortTitle: "Chính sách giá",
    title: "2. Chính sách giá",
    summary:
      "Nguyên tắc niêm yết giá VND minh bạch, khuyến mại, xử lý sai giá, đặt trước và phí giao hàng.",
    subSections: [
      {
        heading: "2.1. Niêm yết giá & chương trình khuyến mại",
        bullets: [
          "Giá sản phẩm niêm yết bằng đồng Việt Nam (VND) theo từng model, màu sắc, dung lượng và tình trạng thiết bị, bao gồm các khoản thuế áp dụng.",
          "Chương trình khuyến mại công bố rõ giá ưu đãi, thời gian, đối tượng, số lượng, điều kiện mã giảm giá và quà tặng trước khi đặt mua. Không tự động thêm dịch vụ trả phí hoặc quảng cáo giảm giá sai sự thật.",
        ],
      },
      {
        heading: "2.2. Xử lý sai giá, hết hàng & đặt trước",
        bullets: [
          "Nếu phát hiện sai giá hoặc hết hàng trước khi hợp đồng giao kết, Refurbest thông báo để khách hàng chọn tiếp tục với điều kiện mới hoặc hủy giao dịch. Sau giao kết không tự ý tăng giá.",
          "Với sản phẩm đặt trước, công bố rõ giá bán, tiền đặt cọc (nếu có), thời gian giao dự kiến, điều kiện hủy và hoàn tiền. Nếu không thể cung cấp đúng thỏa thuận, khách hàng có quyền chờ hoặc hủy nhận lại toàn bộ tiền đã thanh toán.",
        ],
      },
      {
        heading: "2.3. Chi phí & phí giao hàng",
        bullets: [
          "Tổng tiền thanh toán chỉ gồm giá sản phẩm, thuế, phí giao hàng và dịch vụ bổ sung đã được khách hàng đồng ý sau khi trừ ưu đãi hợp lệ.",
          "Phí giao hàng được tính theo biểu phí thực tế của đơn vị vận chuyển (dựa trên địa chỉ, khoảng cách, khối lượng, kích thước kiện hàng và phương thức vận chuyển) và được hiển thị/thông báo cho khách hàng trước khi xác nhận đơn hàng. Mọi thay đổi phí do đổi địa chỉ/số lượng phải được khách hàng đồng ý trước.",
        ],
      },
    ],
  },
  {
    id: "dieu-kien-cung-cap",
    shortTitle: "Điều kiện cung cấp",
    title: "3. Các điều kiện hoặc hạn chế trong việc cung cấp hàng hóa, dịch vụ",
    summary:
      "Phạm vi giao hàng, thời gian phục vụ, giới hạn tồn kho, điều kiện chất lượng và xác nhận tình trạng máy.",
    subSections: [
      {
        heading: "3.1. Phạm vi, thời gian & giới hạn số lượng",
        bullets: [
          "Phạm vi cung cấp: toàn quốc (bao gồm hải đảo, vùng sâu, vùng xa tùy khả năng phục vụ của đơn vị vận chuyển).",
          `Đặt hàng trực tuyến 24/7; hỗ trợ khách hàng từ ${LEGAL_ENTITY.supportHours}.`,
          "Giới hạn số lượng đặt mua phụ thuộc tồn kho thực tế và thể lệ từng chương trình khuyến mại nhằm ngăn ngừa đầu cơ/gian lận; mọi giới hạn được công bố trước khi xác nhận đơn.",
        ],
      },
      {
        heading: "3.2. Chất lượng, an toàn & dịch vụ đi kèm",
        bullets: [
          "Hàng hóa có nguồn gốc hợp pháp, đáp ứng yêu cầu chất lượng, an toàn, nhãn và hợp quy; công bố rõ giới hạn tương thích SIM/mạng, xuất xứ và tình trạng.",
          "Nếu phát hiện sản phẩm có khuyết tật nguy hiểm, Refurbest dừng cung cấp, thông báo thu hồi, khắc phục và chịu toàn bộ chi phí thuộc trách nhiệm của mình.",
          "Khách hàng có quyền từ chối các dịch vụ bổ sung không bắt buộc; không tự ý thu thêm phí chưa thỏa thuận.",
        ],
      },
      {
        heading: "3.3. Công bố tình trạng thiết bị đã qua sử dụng",
        paragraphs: [
          "Refurbest công bố thông tin thực tế qua kết quả kiểm định: ngoại hình, chức năng, tình trạng pin, linh kiện đã thay thế (nếu có), phụ kiện đi kèm và phạm vi bảo hành. Khách hàng được xem hình ảnh thực tế của thiết bị trước khi xác nhận mua hàng.",
        ],
      },
    ],
  },
  {
    id: "van-chuyen",
    shortTitle: "Giao hàng, Đổi trả & Bảo hành",
    title: "4. Chính sách giao hàng, đổi trả, hoàn tiền và bảo hành",
    summary:
      "Quy định giao nhận, đồng kiểm COD, đổi trả 7 ngày, hoàn tiền và bảo hành 6 tháng (hoặc theo hãng nếu còn).",
    subSections: [
      {
        heading: "4.1. Giao hàng & đồng kiểm khi nhận",
        bullets: [
          "Đối tác vận chuyển: Nhất Tín, GHTK, Viettel Post, 247 Express, J&T Express và các đối tác uy tín khác; hỗ trợ nhận trực tiếp tại showroom Công ty Tầm Nhìn Mới / Refurbest (146 Nguyễn Văn Trỗi, Phường Phú Nhuận, Tp.Hồ Chí Minh).",
          "Thời gian giao dự kiến: Nội thành 1–2 ngày làm việc; Ngoại thành/ngoại tỉnh 2–4 ngày làm việc; Hải đảo/vùng xa theo thông báo cụ thể.",
          "Đồng kiểm COD: khách hàng được mở kiện kiểm tra ngoại hình, đúng máy, model, màu sắc, số lượng trước khi thanh toán (không dùng thử phần mềm trước khi thanh toán; không tự ý bóc/kích hoạt máy nguyên seal khi chưa đồng ý). Khách hàng cần quay video mở hộp/khui hàng khi nhận để làm căn cứ đối chiếu nếu phát sinh đổi trả.",
        ],
      },
      {
        heading: "4.2. Đổi trả & hoàn tiền",
        bullets: [
          "Thời hạn đổi trả: trong vòng 07 ngày kể từ ngày nhận hàng nếu sản phẩm có lỗi kỹ thuật thuộc trách nhiệm Refurbest/nhà cung cấp, giao sai model/màu/dung lượng hoặc không đúng tình trạng đã xác nhận.",
          "Điều kiện đổi trả: máy còn nguyên vẹn, còn nguyên tem niêm phong (không bị mất hoặc rách tem) và tất cả các thiết bị nhận về yêu cầu có video mở hộp / khui hàng để đủ điều kiện đổi trả.",
          "Refurbest chịu chi phí vận chuyển khi lỗi thuộc trách nhiệm Refurbest. Thời hạn hoàn tiền: trong vòng 03 ngày làm việc (hoặc tối đa 15 ngày làm việc đối với trường hợp cần đối soát ngân hàng). Không ép khách hàng nhận voucher thay tiền mặt.",
        ],
      },
      {
        heading: "4.3. Chính sách bảo hành",
        bullets: [
          "Thời hạn: Nếu sản phẩm còn thời hạn bảo hành chính hãng thì bảo hành theo chính sách của hãng sản xuất. Nếu sản phẩm đã hết thời hạn bảo hành chính hãng thì Refurbest bảo hành trong vòng 06 tháng kể từ ngày nhận sản phẩm với điều kiện máy còn nguyên tem niêm phong, không bị mất tem.",
          "Phạm vi: lỗi kỹ thuật phần cứng, màn hình, cảm ứng, camera, âm thanh, pin suy giảm bất thường không do người dùng gây ra. Thời gian xử lý dự kiến 3–7 ngày làm việc (thời gian bảo hành không tính vào thời hạn bảo hành).",
          "Nếu không khắc phục được hoặc đã bảo hành từ 03 lần trở lên trong thời hạn mà vẫn còn lỗi, Refurbest thực hiện đổi sản phẩm tương tự hoặc thu hồi và hoàn tiền theo luật.",
          "Loại trừ bảo hành miễn phí: mất/rách tem niêm phong; hết hạn bảo hành; rơi vỡ, va đập, vào nước/chất lỏng, dùng nguồn điện/sạc sai chuẩn, tự ý tháo lắp sửa chữa, hao mòn tự nhiên hoặc đánh tráo/giả mạo IMEI.",
        ],
      },
    ],
  },
  {
    id: "thanh-toan",
    shortTitle: "Thanh toán",
    title: "5. Chính sách về thanh toán",
    summary:
      "Phương thức thanh toán COD, chuyển khoản ngân hàng chính thức, an toàn giao dịch và xử lý hoàn tiền.",
    subSections: [
      {
        heading: "5.1. Thanh toán khi nhận hàng (COD) & Chuyển khoản",
        bullets: [
          "COD: kiểm tra tổng tiền trước khi đặt và đồng kiểm ngoại hình/mã hàng khi nhận. Có quyền từ chối nhận nếu không đúng đơn.",
          `Chuyển khoản: Chủ tài khoản ${LEGAL_ENTITY.bankAccount.owner} — Số tài khoản: ${LEGAL_ENTITY.bankAccount.accountNumber} — Ngân hàng: ${LEGAL_ENTITY.bankAccount.bankName}.`,
          "Đơn hàng chỉ xác nhận đã thanh toán sau khi Refurbest nhận tiền hoặc có kết quả đối soát hợp lệ (không chỉ dựa vào ảnh chụp chuyển khoản).",
        ],
      },
      {
        heading: "5.2. An toàn thanh toán, xử lý lỗi & thanh toán thừa",
        bullets: [
          "Khách hàng không cung cấp mã OTP, PIN hoặc mật khẩu qua điện thoại/tin nhắn; kiểm tra kỹ thông tin người thụ hưởng trước khi chuyển.",
          `Nếu đã bị trừ tiền nhưng chưa được xác nhận thanh toán, liên hệ ${LEGAL_ENTITY.hotline} hoặc ${LEGAL_ENTITY.emails.admin}; Refurbest đối soát trong vòng 03 ngày làm việc và không yêu cầu thanh toán lại khi chưa xác minh xong.`,
          "Refurbest đối soát và hoàn trả các khoản thanh toán thừa hoặc trùng cho người có quyền nhận; hoàn tiền trong tối đa 15 ngày làm việc theo phương thức ban đầu hoặc thỏa thuận.",
        ],
      },
    ],
  },
  {
    id: "ho-tro",
    shortTitle: "Hỗ trợ trực tuyến",
    title: "6. Hình thức hỗ trợ trực tuyến",
    summary:
      "Kênh liên hệ, khung giờ phục vụ, phạm vi tư vấn và thời hạn phản hồi cam kết.",
    subSections: [
      {
        heading: "6.1. Kênh hỗ trợ & thời gian làm việc",
        bullets: [
          `Hotline: ${LEGAL_ENTITY.hotline} (hỗ trợ trực tiếp từ ${LEGAL_ENTITY.supportHours}).`,
          `Email: ${LEGAL_ENTITY.emails.admin} (phản hồi dự kiến trong vòng 24 giờ làm việc; yêu cầu ngoài giờ được xử lý vào khung giờ làm việc tiếp theo).`,
          "Phạm vi hỗ trợ: tư vấn sản phẩm, cấu hình, tương thích SIM, phụ kiện, giá, tồn kho, đặt hàng, thanh toán, vận chuyển, hóa đơn, bảo hành, đổi trả và dữ liệu cá nhân.",
        ],
      },
      {
        heading: "6.2. Cam kết chất lượng hỗ trợ",
        paragraphs: [
          "Refurbest xác nhận tiếp nhận phản ánh/yêu cầu trong tối đa 03 ngày làm việc. Không yêu cầu mật khẩu/OTP không cần thiết; không yêu cầu khách hàng từ bỏ khiếu nại hoặc rút đánh giá tiêu cực để được bảo hành, đổi trả.",
        ],
      },
    ],
  },
  {
    id: "phan-anh",
    shortTitle: "Giải quyết phản ánh",
    title: "7. Phương thức tiếp nhận và giải quyết phản ánh, yêu cầu, khiếu nại",
    summary:
      "Quy trình 4 bước tiếp nhận, xác minh, thời hạn xử lý và phương thức giải quyết tranh chấp.",
    subSections: [
      {
        heading: "7.1. Đầu mối tiếp nhận & quy trình 4 bước",
        bullets: [
          `Kênh tiếp nhận: Hotline ${LEGAL_ENTITY.hotline}, Email ${LEGAL_ENTITY.emails.admin}, hoặc trực tiếp tại ${LEGAL_ENTITY.servicePoint} (${LEGAL_ENTITY.supportHours}).`,
          "Bước 1 — Tiếp nhận: cung cấp mã đơn, thông tin liên hệ, nội dung và chứng cứ (nếu có). Xác nhận tiếp nhận trong tối đa 03 ngày làm việc.",
          "Bước 2 — Xác minh: đối chiếu IMEI/serial, hồ sơ kiểm định, chứng từ thanh toán và giao nhận (không bắt buộc video mở hộp là chứng cứ duy nhất).",
          "Bước 3 — Đề xuất phương án: thông báo kết quả xác minh và thời gian xử lý (giao sai/thiếu hàng báo trong 03 ngày; hoàn tiền/thanh toán trong 03 ngày làm việc; lỗi kỹ thuật 3–7 ngày làm việc).",
          "Bước 4 — Hoàn tất & xem xét lại: thực hiện phương án đã thống nhất; khách hàng có quyền bổ sung chứng cứ và yêu cầu xem xét lại nếu chưa đồng ý.",
        ],
      },
      {
        heading: "7.2. Giải quyết tranh chấp",
        paragraphs: [
          "Hai bên ưu tiên thương lượng, hòa giải tự nguyện (Refurbest tiếp nhận và tiến hành thương lượng trong 07 ngày làm việc kể từ khi nhận yêu cầu thương lượng). Trường hợp không đạt thỏa thuận, các bên có quyền đưa tranh chấp ra cơ quan có thẩm quyền, trọng tài hoặc Tòa án theo quy định pháp luật Việt Nam.",
        ],
      },
    ],
  },
];
