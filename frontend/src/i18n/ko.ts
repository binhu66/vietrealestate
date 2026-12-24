import type { Translations } from "./vi";

const ko: Translations = {
  nav: {
    mua: "매매", thue: "임대", thuongMai: "상업용 부동산", banDo: "지도 검색",
    tinTuc: "뉴스", dangTin: "매물 등록", moiGioi: "중개인", dangnhap: "로그인",
    dangky: "회원가입", admin: "관리자",
  },
  hero: {
    title: "원하는 부동산 찾기", subtitle: "베트남 전국의 주택, 토지, 아파트 매물을 살펴보세요",
    tabMua: "매매", tabThue: "임대", tabThuongMai: "상업용",
    placeholder: "주소, 프로젝트, 지역 검색...", btnSearch: "검색", allCities: "전체 도시", allCategories: "전체 유형",
  },
  filter: {
    title: "검색 결과 필터", city: "시·도", district: "구·군", category: "부동산 유형",
    priceRange: "가격 범위", areaRange: "면적", apply: "적용", reset: "초기화",
  },
  property: {
    price: "가격", area: "면적", bedrooms: "침실", bathrooms: "욕실", floor: "층",
    direction: "방향", legal: "법적 상태", contact: "연락처", views: "조회", postedAt: "등록일",
    vip: "VIP", hot: "인기", callNow: "전화하기", showPhone: "전화번호 보기", seeMap: "지도 보기",
    similar: "비슷한 매물", share: "공유", save: "저장", forSale: "매매", forRent: "임대",
  },
  categories: {
    "can-ho-chung-cu": "아파트", "nha-rieng": "단독주택", "nha-biet-thu": "빌라", "dat-nen": "토지",
    "van-phong": "사무실", "mat-bang": "상가", "kho-xuong": "창고·공장", "khach-san": "호텔",
  },
  admin: {
    dashboard: "대시보드", properties: "매물", users: "사용자", stats: "통계", totalProps: "전체 매물",
    forSale: "매매", forRent: "임대", vipListings: "VIP 매물", totalViews: "전체 조회 수", totalUsers: "사용자 수",
    recentListings: "최근 매물", manage: "관리", add: "추가", edit: "수정", delete: "삭제", status: "상태",
    active: "활성", inactive: "숨김", login: "관리자 로그인", email: "이메일", password: "비밀번호",
    loginBtn: "로그인", logout: "로그아웃", dashboardSubtitle: "BinHorizon 활동 개요", byCategory: "유형별",
    manageProp: "매물 관리", manageUsers: "사용자 관리", viewSite: "사이트 보기", mapView: "지도 보기",
    sale: "매매", rent: "임대", listing: "매물", type: "유형", views: "조회 수", actions: "작업",
    allTypes: "전체 유형", searchListings: "매물 검색...", noResults: "결과 없음", confirmDelete: "이 매물을 삭제할까요?",
    propertiesLabel: "매물", usersLabel: "사용자", usersTitle: "사용자", usersSubtitle: "사용자 계정 관리",
    userAccount: "계정", role: "역할", joined: "가입일", enabled: "활성", disabled: "비활성",
    toggleStatus: "상태 변경", total: "전체", activeUsers: "활성", searchUsers: "사용자 검색...",
    listings: "매물", block: "차단", unblock: "차단 해제",
  },
  footer: {
    about: "소개", contact: "문의", terms: "이용약관", privacy: "개인정보 처리방침",
    copyright: "© 2026 VietRealEstate. 모든 권리 보유.", desc: "베트남 부동산 거래 플랫폼",
  },
  home: {
    forSaleTitle: "🏠 매매 매물", forSaleSub: "오늘의 최신 매물", forRentTitle: "🔑 임대 매물",
    forRentSub: "아파트, 주택, 사무실 임대", viewAll: "전체 보기",
  },
  salePage: {
    txnType: "거래 유형", txnAll: "전체", txnSale: "매매", txnRent: "임대", allCities: "전체 도시",
    allCategories: "전체 유형", listings: "매물", loading: "매물 불러오는 중...",
    noResults: "조건에 맞는 매물이 없습니다", loadingMore: "불러오는 중...", loadMore: "매물 더 보기",
  },
  rentPage: {
    heading: "🔑 임대 매물", loading: "불러오는 중...", matchingListings: "조건에 맞는 매물",
    gridView: "격자 보기", listView: "목록 보기", all: "전체", apartment: "아파트", house: "주택",
    office: "사무실", retail: "상가", loadingListings: "임대 매물 불러오는 중...",
    noResults: "조건에 맞는 임대 매물이 없습니다", viewAllRent: "전체 임대 보기",
  },
  map: {
    title: "지도에서 매물 검색", subtitle: "지도에서 매물 위치를 확인하세요", tabSale: "매매",
    tabRent: "임대", tabCommercial: "상업용", listings: "매물", inDrawArea: "선택한 영역 내",
    filter: "필터", sortNewest: "최신순", sortPriceAsc: "낮은 가격순", sortPriceDesc: "높은 가격순",
    clearAll: "모두 지우기", noResults: "조건에 맞는 매물이 없습니다", clearFilter: "필터 지우기",
    loading: "지도 불러오는 중...", sell: "매매", rent: "임대", bedroomsAbbr: "침실",
  },
  post: {
    pageTitle: "매물 등록", pageSubtitle: "등록할 부동산 유형을 선택하세요", residential: "주거용",
    residentialDesc: "아파트, 주택, 빌라, 토지", commercial: "상업용", commercialDesc: "사무실, 상가, 창고, 호텔",
    back: "← 뒤로", formTitle: "매물 정보", listingType: "거래 유형", sell: "매매", rent: "임대",
    category: "부동산 유형", title: "매물 제목", titlePlaceholder: "예시: 2군 강 전망 침실 2개 아파트",
    price: "가격", area: "면적 (m²)", bedrooms: "침실", bathrooms: "욕실", address: "주소",
    addressPlaceholder: "번지, 도로명...", district: "구·군", city: "시·도", geoHint: "주소가 지도에 자동 표시됩니다",
    description: "상세 설명", descPlaceholder: "위치, 편의시설, 법적 상태를 설명하세요",
    contact: "연락처", contactName: "성명 *", contactPhone: "전화번호 *", photos: "매물 사진",
    photosHint: "최대 10장, 각 10MB 이하입니다. 첫 사진이 대표 사진입니다.", photosAdd: "사진을 클릭하거나 끌어오세요",
    photosFormat: "JPG, PNG, WEBP", photosUploading: "사진 업로드 중...", submit: "매물 등록",
    submitting: "등록 중...", hint: "등록 후 매물이 바로 표시됩니다", successTitle: "매물이 등록되었습니다",
    successMsg: "매물이 저장되어 공개되었습니다.", postNew: "다른 매물 등록", viewList: "매물 보기 →",
  },
};
export default ko;
