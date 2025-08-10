const rawCategories = [
  '전체',
  '메인',
  '사이드',
  '음료',
  '디저트',
  '패키지',
  '카페',
  '피자',
  '치킨',
  '야식',
  '조식',
  '패스트푸드',
  '카페',
] as const;

// Ensure unique categories while preserving order
export const categories: string[] = Array.from(new Set(rawCategories));

export const restaurantAnnouncement =
  '오늘은 전 메뉴 10% 할인 이벤트 진행 중입니다! 맛있게 즐겨주세요 🍽️';
