import type { Locale } from "@/i18n";
import { properties as sampleProperties, type Property } from "@/lib/data";

export const detailLabels = {
  vi: { home: "Trang chủ", property: "Bất động sản", info: "Thông tin bất động sản", description: "Mô tả chi tiết", address: "Địa chỉ", district: "Quận/Huyện", city: "Tỉnh/TP", floor: "Tầng", direction: "Hướng", legal: "Pháp lý", room: "phòng", map: "Xem trên bản đồ", online: "Đang online", chat: "Chat Zalo", inquiry: "Yêu cầu xem nhà", placeholder: "Nhắn tin cho chủ nhà: Tôi muốn xem nhà vào...", send: "Gửi qua Zalo", views: "lượt xem", posted: "Đăng ngày", verified: "Đã xác minh thông tin", share: "Chia sẻ", save: "Lưu tin", unsave: "Bỏ lưu", perArea: "tr/m²", original: "Mô tả gốc" },
  en: { home: "Home", property: "Real estate", info: "Property information", description: "Description", address: "Address", district: "District", city: "City / Province", floor: "Floor", direction: "Facing", legal: "Legal status", room: "rooms", map: "View on map", online: "Online", chat: "Chat on Zalo", inquiry: "Request a viewing", placeholder: "Message the owner: I would like to view the property on...", send: "Send via Zalo", views: "views", posted: "Posted", verified: "Information verified", share: "Share", save: "Save listing", unsave: "Remove saved listing", perArea: "VND/m²", original: "Original description" },
  zh: { home: "首页", property: "房产", info: "房产信息", description: "详细描述", address: "地址", district: "区 / 县", city: "省 / 市", floor: "楼层", direction: "朝向", legal: "产权情况", room: "间", map: "在地图上查看", online: "在线", chat: "Zalo 聊天", inquiry: "预约看房", placeholder: "给房东留言：我想在……看房", send: "通过 Zalo 发送", views: "次浏览", posted: "发布于", verified: "信息已核验", share: "分享", save: "收藏房源", unsave: "取消收藏", perArea: "越南盾/平方米", original: "原始描述" },
  ko: { home: "홈", property: "부동산", info: "부동산 정보", description: "상세 설명", address: "주소", district: "구·군", city: "시·도", floor: "층", direction: "방향", legal: "법적 상태", room: "개", map: "지도에서 보기", online: "온라인", chat: "Zalo 채팅", inquiry: "방문 요청", placeholder: "집주인에게 메시지: ...에 집을 보고 싶습니다", send: "Zalo로 보내기", views: "조회", posted: "등록일", verified: "정보 확인됨", share: "공유", save: "저장", unsave: "저장 취소", perArea: "동/m²", original: "원문 설명" },
};

const directions: Record<string, [string, string, string]> = {
  "Đông": ["East", "东", "동"], "Tây": ["West", "西", "서"], "Nam": ["South", "南", "남"], "Bắc": ["North", "北", "북"],
  "Đông Nam": ["Southeast", "东南", "남동"], "Đông Bắc": ["Northeast", "东北", "북동"],
  "Tây Nam": ["Southwest", "西南", "남서"], "Tây Bắc": ["Northwest", "西北", "북서"],
  "Sổ hồng": ["Pink certificate", "粉红产权证", "핑크 소유권 증서"],
  "Sổ đỏ": ["Red certificate", "红色产权证", "레드 소유권 증서"],
  "Hợp đồng": ["Contract", "合同", "계약서"], "Khác": ["Other", "其他", "기타"],
};

export function localizePropertyValue(value: string, locale: Locale) {
  if (locale === "vi") return value;
  const translation = directions[value.trim()];
  return translation ? translation[{ en: 0, zh: 1, ko: 2 }[locale]] : value;
}

const places: Record<string, [string, string, string]> = {
  "TP. Hồ Chí Minh": ["Ho Chi Minh City", "胡志明市", "호찌민시"],
  "Hồ Chí Minh": ["Ho Chi Minh City", "胡志明市", "호찌민시"],
  "Bình Thạnh": ["Binh Thanh", "平盛郡", "빈타인"],
  "Phú Mỹ Hưng": ["Phu My Hung", "富美兴", "푸미흥"],
  "Hà Nội": ["Hanoi", "河内", "하노이"], "Nha Trang": ["Nha Trang", "芽庄", "나트랑"],
};

export function localizeAddress(value: string, locale: Locale) {
  if (locale === "vi") return value;
  const index = { en: 0, zh: 1, ko: 2 }[locale];
  return value.split(",").map(part => {
    const trimmed = part.trim();
    if (places[trimmed]) return places[trimmed][index];
    if (locale === "zh") return trimmed.replace(/^Phường\s+(\d+)$/i, "第$1坊").replace(/^Quận\s+(\d+)$/i, "第$1郡").replace(/^Huyện\s+/i, "县 ");
    if (locale === "en") return trimmed.replace(/^Phường\s+/i, "Ward ").replace(/^Quận\s+/i, "District ").replace(/^Huyện\s+/i, "District ");
    return trimmed.replace(/^Phường\s+/i, "동 ").replace(/^Quận\s+/i, "군 ").replace(/^Huyện\s+/i, "군 ");
  }).join(", ");
}

// Translations of the bundled sample listings. Live listings use their stored translations.
const sampleDescriptionsZh: Record<string, string> = {
  "1": "两居室公寓，面向西贡河，配备高档全套家具。高楼层通风良好。配套包括泳池、健身房、水疗设施和大型绿化公园。",
  "2": "位于第3郡中心的临街三层住宅，适合居住及经营。房主持有粉红产权证。",
  "3": "富美兴城区的双拼别墅，环境绿化安静，采用现代设计并配有进口高档家具。",
  "4": "德和住宅区内分割出售的地块，每块有独立红色产权证，水电配套完善。",
  "5": "Masteri草田的单间公寓，面向泳池，配有空调、冰箱和洗衣机，通风安静。",
  "6": "第1郡中心的办公室，景观良好，全天安保，开放式空间适合15至20名员工。",
  "7": "Sunrise City View高档三居室公寓，位于30层，可看西贡河，配有进口全套家具，业主持有粉红产权证。",
  "8": "位于繁忙主干道的商铺，门前人行道宽，适合餐厅、展厅或便利超市。",
  "9": "越南新加坡工业园内的标准厂房，配备现代消防系统，集装箱车可驶入。",
  "10": "第1郡中心三星级酒店，运营良好，收入稳定，靠近裴援步行街，法律手续齐全。",
};

export function propertyDescription(property: Property, locale: Locale) {
  if (locale === "zh") return property.descriptionZh || (/^\d+$/.test(property.id) ? sampleDescriptionsZh[property.id] : undefined);
  if (locale === "en") return property.descriptionEn;
  if (locale === "ko") return property.descriptionKo;
  return property.description;
}

export function pricePerSquareMetre(property: Property) {
  if (!property.area || !property.price) return 0;
  const multiplier = property.priceUnit === "ty" ? 1_000_000_000 : property.priceUnit === "nghin/thang" ? 1_000 : 1_000_000;
  return (property.priceVnd ?? property.price * multiplier) / property.area;
}

// Korean titles for the bundled demonstration listings.
const sampleTitlesKo: Record<string, string> = {
  "1": "빈홈 센트럴 파크 고급 침실 2개 아파트",
  "2": "3군 레반시 거리 대로변 3층 단독주택",
  "3": "7군 푸미흥 단지 반독립형 빌라",
  "4": "롱안 득호아 주거단지 투자용 토지",
  "5": "마스테리 타오디엔 스튜디오 임대",
  "6": "1군 딘띠엔호앙 거리 사무실 임대",
  "7": "7군 선라이즈 시티 뷰 가구 완비 침실 3개 아파트",
  "8": "빈타인 200㎡ 상가 임대",
  "9": "빈즈엉 산업단지 1,000㎡ 창고 임대",
  "10": "1군 영업 중인 3성급 호텔 매매, 객실 40개",
};

export function propertyTitle(property: Property, locale: Locale) {
  if (locale === "en") return property.titleEn || property.title;
  if (locale === "zh") return property.titleZh || property.title;
  if (locale === "ko") {
    const sample = sampleProperties.find(p => p.id === property.id && p.title === property.title);
    return (sample && sampleTitlesKo[sample.id]) || property.title;
  }
  return property.title;
}
