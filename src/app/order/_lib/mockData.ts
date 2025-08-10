import type { MenuItem } from '@/order/_lib/types';

export const mockMenuItems: MenuItem[] = [
  {
    id: 'menu-1',
    name: '불고기 덮밥',
    description: '달콤짭짤한 불고기와 따뜻한 밥의 조화',
    price: 8900,
    category: '메인',
    image: '/images/menu/bulgogi.jpg',
    popular: true,
    options: [
      {
        id: 'opt-size',
        name: '사이즈',
        type: 'single',
        required: true,
        choices: [
          { id: 'size-regular', name: '보통', price: 0 },
          { id: 'size-large', name: '곱빼기', price: 1500 },
        ],
      },
      {
        id: 'opt-egg',
        name: '계란 추가',
        type: 'multiple',
        required: false,
        choices: [{ id: 'egg-fried', name: '후라이 추가', price: 1000 }],
      },
    ],
  },
  {
    id: 'menu-2',
    name: '감자튀김',
    description: '겉바속촉 골든 감자튀김',
    price: 3900,
    category: '사이드',
    image: '/images/menu/fries.jpg',
  },
  {
    id: 'menu-3',
    name: '아메리카노',
    description: '산미와 밸런스가 좋은 원두',
    price: 3000,
    category: '음료',
    image: '/images/menu/americano.jpg',
  },
  {
    id: 'menu-4',
    name: '치즈케이크',
    description: '부드러운 크림치즈 가득',
    price: 5500,
    category: '디저트',
    image: '/images/menu/cheesecake.jpg',
  },
];
