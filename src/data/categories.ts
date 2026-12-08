export type CategoryId =
  | 'all'
  | 'dresses'
  | 'tops'
  | 'outerwear'
  | 'casual'
  | 'accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه لباس‌ها',
    shortTitle: 'همه',
    description: 'نمایش تمام پوشاک و اکسسوری‌های منتخب زنانه و دخترانه در فروشگاه لیا',
  },
  {
    id: 'dresses',
    title: 'پیراهن و دامن',
    shortTitle: 'پیراهن',
    description: 'پیراهن‌های میدی، مدل‌های فانتزی، حریر و دامن‌های پلیسه دخترانه',
  },
  {
    id: 'tops',
    title: 'شومیز و بلوز',
    shortTitle: 'شومیز',
    description: 'شومیزهای پاپیونی، بلوزهای چپ‌وراستی و مدل‌های شیک روزمره و مهمانی',
  },
  {
    id: 'outerwear',
    title: 'کت و بافت ترند',
    shortTitle: 'کت و بافت',
    description: 'کاردیگان‌های بافت لطیف، کت جین کراپ و کت تک لنین',
  },
  {
    id: 'casual',
    title: 'هودی و ست روزمره',
    shortTitle: 'روزمره',
    description: 'هودی‌های پاستلی اورسایز و ست‌های راحت لینن برای استایل کژوال',
  },
  {
    id: 'accessories',
    title: 'کیف و اکسسوری',
    shortTitle: 'اکسسوری',
    description: 'کیف‌های پارچه‌ای پاپیون‌دار، اسکرانچی ساتن و اکسسوری موی دخترانه',
  },
];
