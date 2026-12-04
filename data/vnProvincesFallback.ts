export interface ProvinceItem {
  code: string;
  name: string;
}

export interface DistrictItem {
  code: string;
  name: string;
}

export interface WardItem {
  code: string;
  name: string;
}

export const FALLBACK_PROVINCES: ProvinceItem[] = [
  { code: "79", name: "Thành phố Hồ Chí Minh" },
  { code: "01", name: "Thành phố Hà Nội" },
  { code: "48", name: "Thành phố Đà Nẵng" },
  { code: "92", name: "Thành phố Cần Thơ" },
  { code: "31", name: "Thành phố Hải Phòng" },
  { code: "74", name: "Tỉnh Bình Dương" },
  { code: "75", name: "Tỉnh Đồng Nai" },
  { code: "77", name: "Tỉnh Bà Rịa - Vũng Tàu" },
  { code: "56", name: "Tỉnh Khánh Hòa" },
  { code: "46", name: "Tỉnh Thừa Thiên Huế" },
];

export const FALLBACK_DISTRICTS: Record<string, DistrictItem[]> = {
  "79": [
    { code: "768", name: "Quận Phú Nhuận" },
    { code: "771", name: "Quận 10" },
    { code: "760", name: "Quận 1" },
    { code: "770", name: "Quận 3" },
    { code: "765", name: "Quận Bình Thạnh" },
    { code: "766", name: "Quận Tân Bình" },
    { code: "769", name: "Thành phố Thủ Đức" },
    { code: "778", name: "Quận 7" },
  ],
  "01": [
    { code: "001", name: "Quận Ba Đình" },
    { code: "002", name: "Quận Hoàn Kiếm" },
    { code: "005", name: "Quận Cầu Giấy" },
    { code: "006", name: "Quận Đống Đa" },
    { code: "007", name: "Quận Hai Bà Trưng" },
    { code: "009", name: "Quận Thanh Xuân" },
  ],
  "48": [
    { code: "492", name: "Quận Hải Châu" },
    { code: "491", name: "Quận Thanh Khê" },
    { code: "493", name: "Quận Sơn Trà" },
    { code: "494", name: "Quận Ngũ Hành Sơn" },
  ],
  "92": [
    { code: "916", name: "Quận Ninh Kiều" },
    { code: "918", name: "Quận Bình Thủy" },
    { code: "919", name: "Quận Cái Răng" },
  ],
  "31": [
    { code: "303", name: "Quận Hồng Bàng" },
    { code: "304", name: "Quận Ngô Quyền" },
    { code: "305", name: "Quận Lê Chân" },
  ],
  "74": [
    { code: "718", name: "Thành phố Thủ Dầu Một" },
    { code: "724", name: "Thành phố Dĩ An" },
    { code: "725", name: "Thành phố Thuận An" },
  ],
  "75": [
    { code: "731", name: "Thành phố Biên Hòa" },
    { code: "732", name: "Thành phố Long Khánh" },
  ],
};

export const FALLBACK_WARDS: Record<string, WardItem[]> = {
  "768": [
    { code: "27043", name: "Phường 09" },
    { code: "27046", name: "Phường 10" },
    { code: "27049", name: "Phường 11" },
    { code: "27055", name: "Phường 15" },
  ],
  "771": [
    { code: "27181", name: "Phường Diên Hồng" },
    { code: "27187", name: "Phường 12" },
    { code: "27190", name: "Phường 13" },
    { code: "27193", name: "Phường 14" },
  ],
  "760": [
    { code: "26734", name: "Phường Tân Định" },
    { code: "26737", name: "Phường Đa Kao" },
    { code: "26740", name: "Phường Bến Nghé" },
    { code: "26743", name: "Phường Bến Thành" },
  ],
  "001": [
    { code: "00001", name: "Phường Phúc Xá" },
    { code: "00004", name: "Phường Trúc Bạch" },
    { code: "00008", name: "Phường Ngọc Hà" },
  ],
  "005": [
    { code: "00160", name: "Phường Nghĩa Đô" },
    { code: "00166", name: "Phường Dịch Vọng" },
    { code: "00167", name: "Phường Dịch Vọng Hậu" },
  ],
  "492": [
    { code: "20209", name: "Phường Hải Châu I" },
    { code: "20215", name: "Phường Thạch Thang" },
    { code: "20224", name: "Phường Phước Ninh" },
  ],
};

export function getFallbackDistricts(provinceCode: string): DistrictItem[] {
  return (
    FALLBACK_DISTRICTS[provinceCode] || [
      { code: `${provinceCode}-01`, name: "Quận / Huyện Trung tâm" },
      { code: `${provinceCode}-02`, name: "Thành phố / Thị xã" },
    ]
  );
}

export function getFallbackWards(districtCode: string): WardItem[] {
  return (
    FALLBACK_WARDS[districtCode] || [
      { code: `${districtCode}-01`, name: "Phường / Xã Trung tâm" },
      { code: `${districtCode}-02`, name: "Phường / Xã 02" },
    ]
  );
}
