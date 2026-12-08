import type { CategoryId } from './categories';

import heroLiaEditorialImg from '../assets/images/hero_lia_editorial_1796731790670.jpg';
import blushMidiDressImg from '../assets/images/product_blush_midi_dress_1796731789574.jpg';
import creamCardiganSetImg from '../assets/images/product_cream_cardigan_set_1796731790849.jpg';
import pleatedSkirtBlouseImg from '../assets/images/product_pleated_skirt_blouse_1796731791125.jpg';
import denimJacketGirlyImg from '../assets/images/product_denim_jacket_girly_1796731789066.jpg';
import velvetEveningTopImg from '../assets/images/product_velvet_evening_top_1796731790885.jpg';
import ribbonToteSvg from '../assets/images/product_tote_bag_ribbon.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-lia-editorial',
    eyebrow: 'کالکشن جدید پوشاک زنانه و دخترانه لیا',
    title: 'استایل خاص تو، با حس خوب لیا',
    subtitle:
      'انتخاب‌های ترند، فانتزی و روزمره از کت لنین و دامن پلیسه تا پیراهن‌های حریر با تن‌خور لطیف',
    ctaLabel: 'مشاهده ست‌های ترند',
    targetProductId: 'lia-linen-blazer-look',
    image: heroLiaEditorialImg,
    gradientBg: 'from-[#faf0ec] via-[#f6e6e0] to-[#f1dad4]',
  },
  {
    id: 'slide-lia-dresses',
    eyebrow: 'لاین فانتزی و رمانتیک دخترانه',
    title: 'پیراهن میدی حریر Rosaline',
    subtitle:
      'آستین پفی، کمربند گره‌دار و رنگ‌بندی ملایم صورتی چرک و صدفی برای استایل‌های دلنشین و متفاوت',
    ctaLabel: 'بررسی و انتخاب سایز',
    targetProductId: 'lia-blush-midi-dress',
    image: blushMidiDressImg,
    gradientBg: 'from-[#fbf0f0] via-[#f5e0e2] to-[#eed1d6]',
  },
  {
    id: 'slide-lia-romance',
    eyebrow: 'تلفیق شیک‌پوشی و راحتی روزمره',
    title: 'شومیزهای پاپیونی و دامن پلیسه',
    subtitle:
      'ست‌های هماهنگ زنانه و دخترانه که بدون دردسر در چند دقیقه استایل شخصی شما را کامل می‌کنند',
    ctaLabel: 'مشاهده پیراهن و دامن',
    targetCategory: 'dresses',
    image: pleatedSkirtBlouseImg,
    gradientBg: 'from-[#faf2ee] via-[#f4e6de] to-[#edd8ce]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-dresses',
    tag: 'فانتزی و رمانتیک',
    title: 'پیراهن و دامن میدی',
    subtitle: 'مدل‌های حریر، آستین‌پفی و پلیسه',
    categoryId: 'dresses',
    image: blushMidiDressImg,
    surfaceGradient: 'from-[#fcf5f3] via-[#f8e7e4] to-[#f2d9d6]',
  },
  {
    id: 'quad-tops',
    tag: 'شیک و مجلسی',
    title: 'شومیز و بلوزهای خاص',
    subtitle: 'پاپیونی، چپ‌وراستی و ابریشمی',
    categoryId: 'tops',
    image: velvetEveningTopImg,
    surfaceGradient: 'from-[#fbf3f4] via-[#f6e2e6] to-[#eed2d8]',
  },
  {
    id: 'quad-outerwear',
    tag: 'استایل چهارفصل',
    title: 'کت جین و بافت ترند',
    subtitle: 'کاردیگان عاجی، جین کراپ و لنین',
    categoryId: 'outerwear',
    image: denimJacketGirlyImg,
    surfaceGradient: 'from-[#fbf5f0] via-[#f5e9de] to-[#ede0d3]',
  },
  {
    id: 'quad-accessories',
    tag: 'جزئیات دخترانه',
    title: 'کیف و اکسسوری فانتزی',
    subtitle: 'کیف پاپیون‌دار و ست اسکرانچی',
    categoryId: 'accessories',
    image: ribbonToteSvg,
    surfaceGradient: 'from-[#fcf4f5] via-[#f7e5e8] to-[#f1d5db]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'style-girly', name: 'Girly Chic', subtitle: 'استایل دخترانه و لطیف' },
  { id: 'style-fantasy', name: 'Fantasy Edit', subtitle: 'مدل‌های فانتزی و خاص' },
  { id: 'style-casual', name: 'Daily Casual', subtitle: 'راحتی و زیبایی روزمره' },
  { id: 'style-pastel', name: 'Soft Pastel', subtitle: 'پالت رنگی ملایم و پودری' },
  { id: 'style-linen', name: 'Atelier Linen', subtitle: 'پارچه‌های خنک و طبیعی' },
  { id: 'style-evening', name: 'Evening Grace', subtitle: 'انتخاب‌های شیک مهمانی' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'style-ribbon', name: 'Ribbon & Bow', subtitle: 'جزئیات پاپیونی رمانتیک' },
  { id: 'style-denim', name: 'Denim Pop', subtitle: 'جین و استایل جوان‌پسند' },
  { id: 'style-knit', name: 'Cozy Knit', subtitle: 'بافت‌های لطیف پاییزه' },
  { id: 'style-cream', name: 'Minimal Cream', subtitle: 'تناژ کرم، عاجی و نود' },
  { id: 'style-capsule', name: 'Trend Capsule', subtitle: 'آیتم‌های ترند و پرطرفدار' },
  { id: 'style-youth', name: 'Youthful Vibe', subtitle: 'طراحی ویژه نوجوان و جوان' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-dresses',
    title: 'پیراهن‌های میدی و دامن‌های پلیسه',
    subtitle: 'طراحی‌های ظریف، دخترانه و خوش‌فرم برای قرارهای خاص و روزمره',
    categoryId: 'dresses',
    image: pleatedSkirtBlouseImg,
  },
  {
    id: 'spot-outerwear',
    title: 'کاردیگان بافت، کت جین و استایل لایه‌ای',
    subtitle: 'ترکیب راحتی و جذابیت با رنگ‌های پاستلی و نود',
    categoryId: 'outerwear',
    image: creamCardiganSetImg,
  },
];
