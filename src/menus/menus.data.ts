
export type MenuCategory =
  | 'rice'
  | 'noodle'
  | 'drink'
  | 'dessert';

export interface Menu {
  id: number;
  name: string;
  shop: string;
  category: MenuCategory;
  price: number;
  spicyLevel: number;
}

export const menus: Menu[] = [
  {
    id: 1,
    name: 'ข้าวกะเพราหมู',
    shop: 'ร้านตามสั่งป้าแดง',
    category: 'rice',
    price: 50,
    spicyLevel: 3,
  },
  {
    id: 2,
    name: 'ก๋วยเตี๋ยวหมู',
    shop: 'ร้านก๋วยเตี๋ยว',
    category: 'noodle',
    price: 45,
    spicyLevel: 1,
  },
  {
    id: 3,
    name: 'ชาเย็น',
    shop: 'ร้านน้ำหวาน',
    category: 'drink',
    price: 30,
    spicyLevel: 0,
  },
  {
    id: 4,
    name: 'บัวลอย',
    shop: 'ร้านขนมหวาน',
    category: 'dessert',
    price: 35,
    spicyLevel: 0,
  },
];
