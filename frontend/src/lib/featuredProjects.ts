import type { Locale } from "@/i18n";

export interface FeaturedProject {
 slug: string; name: string; region: string; latitude: number; longitude: number; image: string; summary: Record<Locale, string>;
}

export const featuredProjects: FeaturedProject[] = [
  {
    "slug": "charmora-city",
    "name": "Charmora City",
    "region": "NHA TRANG · KHÁNH HÒA",
    "latitude": 12.2040256,
    "longitude": 109.1789473,
    "image": "https://leminh.binhorizon.com/project-assets/view-ba-mat-song-vi-tri-charmora-city.jpg",
    "summary": {
      "vi": "Đô thị ven sông tại phía nam Nha Trang. Khám phá các phân khu và sản phẩm.",
      "en": "A riverside development in southern Nha Trang. Explore its districts and property types.",
      "zh": "芽庄南部滨水综合社区，了解各分区及住宅产品。",
      "ko": "나트랑 남부의 강변 복합 개발 지역입니다. 구역별 부동산 유형을 살펴보세요."
    }
  },
  {
    "slug": "libera-nha-trang",
    "name": "Libera Nha Trang",
    "region": "BÃI TIÊN · NHA TRANG",
    "latitude": 12.299889,
    "longitude": 109.236246,
    "image": "https://leminh.binhorizon.com/project-assets/libera-nha-trang.png",
    "summary": {
      "vi": "Tổ hợp ven biển Bãi Tiên với căn hộ Flex Home, biệt thự và tiện ích nghỉ dưỡng. Vị trí phía bắc Nha Trang.",
      "en": "A Bai Tien coastal development with Flex Home apartments, villas and resort amenities in northern Nha Trang.",
      "zh": "位于芽庄北部 Bãi Tiên 海岸，包含 Flex Home 公寓、别墅及度假配套。",
      "ko": "나트랑 북부 바이띠엔 해안의 복합 단지로 Flex Home 아파트, 빌라와 휴양 시설을 갖추고 있습니다."
    }
  },
  {
    "slug": "la-tien-villa",
    "name": "La Tiên Villa",
    "region": "LIBERA · BẮC NHA TRANG",
    "latitude": 12.3003217,
    "longitude": 109.2363983,
    "image": "https://leminh.binhorizon.com/project-assets/la-tien-villa.png",
    "summary": {
      "vi": "Phân khu biệt thự tại Libera Nha Trang, khu vực Bãi Tiên phía bắc thành phố. Sản phẩm thấp tầng, tách biệt với các tháp căn hộ Flex Home.",
      "en": "A villa neighbourhood within Libera Nha Trang at Bai Tien, north of the city. Low-rise homes, distinct from the Flex Home apartment towers.",
      "zh": "位于芽庄北部 Bãi Tiên 的 Libera 别墅组团，属于低层别墅产品，与 Flex Home 公寓楼分开介绍。",
      "ko": "나트랑 북부 바이띠엔의 Libera 단지 내 빌라 구역입니다. Flex Home 아파트 타워와 구분되는 저층 주택입니다."
    }
  },
  {
    "slug": "the-arena-cam-ranh",
    "name": "The Arena Cam Ranh",
    "region": "BÃI DÀI · CAM RANH",
    "latitude": 12.0259927,
    "longitude": 109.2144908,
    "image": "https://leminh.binhorizon.com/project-assets/the-arena-cam-ranh.jpg",
    "summary": {
      "vi": "Tổ hợp condotel tại Bãi Dài, Cam Ranh, gần sân bay quốc tế Cam Ranh. Đây là thị trường riêng, không nằm trong trung tâm Nha Trang.",
      "en": "A condotel complex on Bai Dai beach near Cam Ranh International Airport. Cam Ranh is a separate market from central Nha Trang.",
      "zh": "位于金兰 Bãi Dài 长滩、靠近金兰国际机场的 condotel 综合体；与芽庄市中心属于不同区域。",
      "ko": "깜라인 국제공항 인근 바이자이 해변의 콘도텔 단지입니다. 나트랑 도심과는 별개의 지역입니다."
    }
  }
];

export const projectLabels = {
 vi: { title: "Dự án Nha Trang · Cam Ranh", category: "Thông tin dự án", availability: "Liên hệ xác nhận giá và căn còn bán", details: "Xem dự án", location: "Điểm ghim dự án tham khảo" },
 en: { title: "Nha Trang · Cam Ranh projects", category: "Project information", availability: "Confirm prices and availability", details: "View project", location: "Project reference location" },
 zh: { title: "芽庄 · 金兰精选项目", category: "项目资料", availability: "价格与在售房源需确认", details: "查看项目详情", location: "项目参考位置" },
 ko: { title: "나트랑 · 깜라인 주요 단지", category: "단지 정보", availability: "가격 및 매물 여부 확인", details: "단지 상세 보기", location: "단지 참고 위치" }
};
