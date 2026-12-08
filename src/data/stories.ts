import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'sparkles'
  | 'heart'
  | 'shirt'
  | 'tag'
  | 'sun'
  | 'crown'
  | 'gift'
  | 'feather';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-rosaline',
    title: 'پیراهن فانتزی',
    icon: 'crown',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'پیراهن حریر آستین‌پفی Rosaline',
        caption: 'انتخابی رمانتیک و دخترانه با کمر گره‌ای و دامن ریزش‌دار در رنگ‌های لطیف.',
        accentLabel: 'کالکشن ویژه لیا',
        targetProductId: 'lia-blush-midi-dress',
        gradientClass: 'from-[#fdf7f5] via-[#f7e7e3] to-[#f1d6d2]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب رنگ و سایز در صفحه محصول',
        caption: 'بررسی تن‌خور، جدول سایزبندی نمونه و موجودی هر رنگ پیش از افزودن به سبد خرید.',
        accentLabel: 'راهنمای انتخاب',
        targetProductId: 'lia-blush-midi-dress',
        gradientClass: 'from-[#fcf5f6] via-[#f5e3e7] to-[#eed1d8]',
      },
    ],
  },
  {
    id: 'story-cozy',
    title: 'ست بافت ترند',
    icon: 'shirt',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'کاردیگان بافت و تاپ کبریتی Cozy Chic',
        caption: 'استایل لایه‌ای نرم و امروزی برای روزهای خنک با رنگ‌بندی عاجی و سبز پاستلی.',
        accentLabel: 'ترند فصل',
        targetProductId: 'lia-cardigan-sage-set',
        gradientClass: 'from-[#fcf8f5] via-[#f4ebe3] to-[#ebd9cd]',
      },
    ],
  },
  {
    id: 'story-romance',
    title: 'دامن پلیسه',
    icon: 'feather',
    slides: [
      {
        id: 'st-3-1',
        headline: 'ست شومیز پاپیونی و دامن پلیسه',
        caption: 'ترکیب دخترانه و ظریف برای استایل‌های خاص کافه‌گردی و مهمانی.',
        accentLabel: 'استایل رمانتیک',
        targetProductId: 'lia-bow-blouse-skirt',
        gradientClass: 'from-[#fdf6f5] via-[#f6e4e2] to-[#efd3d0]',
      },
    ],
  },
  {
    id: 'story-denim',
    title: 'کت جین دخترانه',
    icon: 'tag',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'کت جین کراپ Denim Pop',
        caption: 'برش جوان‌پسند و ست‌شدن آسان با شومیز، هودی یا پیراهن‌های میدی.',
        accentLabel: 'استایل روزمره',
        targetProductId: 'lia-cropped-denim-jacket',
        gradientClass: 'from-[#f8f9fc] via-[#eef2f7] to-[#e4eaf2]',
      },
    ],
  },
  {
    id: 'story-velvet',
    title: 'شومیز مهمانی',
    icon: 'sparkles',
    slides: [
      {
        id: 'st-5-1',
        headline: 'شومیز چپ‌وراستی Velvet Wine',
        caption: 'رنگ شرابی عمیق و پارچه لطیف برای درخشش در دورهمی‌ها و مجالس.',
        accentLabel: 'استایل شب',
        targetProductId: 'lia-wrap-blouse-trousers',
        gradientClass: 'from-[#fcf5f6] via-[#f5e0e4] to-[#ecd0d6]',
      },
    ],
  },
  {
    id: 'story-hoodie',
    title: 'هودی پاستلی',
    icon: 'heart',
    slides: [
      {
        id: 'st-6-1',
        headline: 'هودی اورسایز Cloud Dream',
        caption: 'دورس پنبه‌ای لطیف در رنگ‌های یاسی و صورتی پودری برای راحتی تمام روز.',
        accentLabel: 'کژوال فانتزی',
        targetProductId: 'lia-pastel-hoodie',
        gradientClass: 'from-[#faf6fc] via-[#f2e8f6] to-[#e8daf0]',
      },
    ],
  },
  {
    id: 'story-tote',
    title: 'کیف پاپیون‌دار',
    icon: 'gift',
    slides: [
      {
        id: 'st-7-1',
        headline: 'کیف دستی پارچه‌ای Ribbon Tote',
        caption: 'طراحی پفکی لوزی با پاپیون ساتن رز و آویز مرواریدی برای استایل دخترانه.',
        accentLabel: 'اکسسوری خاص',
        targetProductId: 'lia-ribbon-tote-bag',
        gradientClass: 'from-[#fdf7f5] via-[#f6e6e3] to-[#eed6d1]',
      },
    ],
  },
  {
    id: 'story-linen',
    title: 'کالکشن لنین',
    icon: 'sun',
    slides: [
      {
        id: 'st-8-1',
        headline: 'کت تک لنین Atelier و ست Breeze',
        caption: 'پارچه‌های خنک و تنفس‌پذیر با تونالیته کرم و رز برای استایل سبک روزانه.',
        accentLabel: 'خنک و شیک',
        targetProductId: 'lia-linen-blazer-look',
        gradientClass: 'from-[#fcf9f5] via-[#f5ece2] to-[#ecdfd0]',
      },
    ],
  },
];
