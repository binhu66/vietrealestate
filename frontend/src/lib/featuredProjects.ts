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
      "zh": "芽庄南部滨水综合社区，了解各分区及住宅产品。"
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
      "zh": "位于芽庄北部 Bãi Tiên 海岸，包含 Flex Home 公寓、别墅及度假配套。"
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
      "zh": "位于芽庄北部 Bãi Tiên 的 Libera 别墅组团，属于低层别墅产品，与 Flex Home 公寓楼分开介绍。"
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
      "zh": "位于金兰 Bãi Dài 长滩、靠近金兰国际机场的 condotel 综合体；与芽庄市中心属于不同区域。"
    }
  }
];

export const projectLabels = {
 vi: { title: "Dự án Nha Trang · Cam Ranh", category: "Thông tin dự án", availability: "Liên hệ xác nhận giá và căn còn bán", details: "Xem dự án", location: "Điểm ghim dự án tham khảo" },
 en: { title: "Nha Trang · Cam Ranh projects", category: "Project information", availability: "Confirm prices and availability", details: "View project", location: "Project reference location" },
 zh: { title: "芽庄 · 金兰精选项目", category: "项目资料", availability: "价格与在售房源需确认", details: "查看项目详情", location: "项目参考位置" }
};
