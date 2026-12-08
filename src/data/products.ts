import type { CategoryId } from './categories';

import heroLiaEditorialImg from '../assets/images/hero_lia_editorial_1796731790670.jpg';
import blushMidiDressImg from '../assets/images/product_blush_midi_dress_1796731789574.jpg';
import creamCardiganSetImg from '../assets/images/product_cream_cardigan_set_1796731790849.jpg';
import pleatedSkirtBlouseImg from '../assets/images/product_pleated_skirt_blouse_1796731791125.jpg';
import denimJacketGirlyImg from '../assets/images/product_denim_jacket_girly_1796731789066.jpg';
import velvetEveningTopImg from '../assets/images/product_velvet_evening_top_1796731790885.jpg';
import pastelHoodieSvg from '../assets/images/product_hoodie_pastel.svg';
import linenSetSvg from '../assets/images/product_linen_set.svg';
import ribbonToteSvg from '../assets/images/product_tote_bag_ribbon.svg';
import hairAccessoriesSvg from '../assets/images/product_hair_accessories.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'lia-blush-midi-dress',
    title: 'پیراهن میدی حریر آستین‌پفی لیا مدل Rosaline',
    englishModel: 'LIA Rosaline Midi Dress',
    brandName: 'LIA',
    categoryId: 'dresses',
    categoryLabel: 'پیراهن و دامن',
    image: blushMidiDressImg,
    gallery: [blushMidiDressImg, pleatedSkirtBlouseImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'پیراهن میدی دخترانه و لطیف با آستین پفی، کمربند گره‌ای و دامن ریزش‌دار مناسب استایل فانتزی و مهمانی.',
    fullDescription:
      'مدل نمونه Rosaline برای نمایش تجربه انتخاب رنگ و سایز پوشاک در فروشگاه لیا طراحی شده است. پارچه حریر سبک با آستر نخی تنفس‌پذیر و برش کمر گره‌دار، استایلی ظریف، راحت و دخترانه برای دورهمی‌ها و عکاسی می‌سازد.',
    variants: [
      {
        id: 'rosaline-blush-s',
        label: 'صورتی چرک · سایز S (۳۶ تا ۳۸)',
        colorName: 'صورتی چرک',
        colorHex: '#d49b9b',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'S (۳۶ تا ۳۸)',
        price: 2480000,
        originalPrice: 2890000,
        stock: 9,
        image: blushMidiDressImg,
      },
      {
        id: 'rosaline-blush-m',
        label: 'صورتی چرک · سایز M (۳۸ تا ۴۰)',
        colorName: 'صورتی چرک',
        colorHex: '#d49b9b',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'M (۳۸ تا ۴۰)',
        price: 2480000,
        originalPrice: 2890000,
        stock: 6,
        image: blushMidiDressImg,
      },
      {
        id: 'rosaline-ivory-m',
        label: 'کرم صدفی · سایز M (۳۸ تا ۴۰)',
        colorName: 'کرم صدفی',
        colorHex: '#e8ddd3',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'M (۳۸ تا ۴۰)',
        price: 2550000,
        originalPrice: 2890000,
        stock: 4,
        image: blushMidiDressImg,
      },
      {
        id: 'rosaline-lilac-l',
        label: 'یاسی پاستلی · سایز L (۴۰ تا ۴۲)',
        colorName: 'یاسی پاستلی',
        colorHex: '#bfa6d4',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'L (۴۰ تا ۴۲)',
        price: 2550000,
        stock: 0,
        image: blushMidiDressImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'حریر کرپ سبک همراه با آستر لطیف نخی' },
      { label: 'فرم و تن‌خور', value: 'کمر جمع‌شونده با بند قابل تنظیم و دامن کلوش میدی' },
      { label: 'قد پیراهن', value: 'حدود ۱۱۵ سانتی‌متر (زیر زانو)' },
      { label: 'یقه و آستین', value: 'یقه هفت چپ‌وراستی و آستین کوتاه پفی کش‌دار' },
      { label: 'شست‌وشو و نگهداری', value: 'شست‌وشوی ملایم با آب سرد و بخاردهی غیرمستقیم' },
    ],
    faqs: [
      {
        question: 'آیا این مدل دارای آستر است و بدن‌نما نیست؟',
        answer: 'در مشخصات نمونه این لباس، بخش دامن و بالاتنه با آستر نخی هم‌رنگ طراحی شده تا کاملاً پوشیده و راحت باشد.',
      },
      {
        question: 'چطور سایز مناسب را انتخاب کنیم؟',
        answer: 'به دلیل بند کمر قابل تنظیم، سایز S برای ۳۶–۳۸، سایز M برای ۳۸–۴۰ و سایز L برای ۴۰–۴۲ مناسب در نظر گرفته شده است.',
      },
    ],
  },
  {
    id: 'lia-cardigan-sage-set',
    title: 'ست کاردیگان بافت پیچ و تاپ کبریتی مدل Cozy Chic',
    englishModel: 'LIA Cozy Chic Cardigan Set',
    brandName: 'LIA',
    categoryId: 'outerwear',
    categoryLabel: 'کت و بافت ترند',
    image: creamCardiganSetImg,
    gallery: [creamCardiganSetImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'ست دو تکه پاییزه و بهاره شامل ژاکت بافت عاجی دکمه‌دار و تاپ آستین‌بلند کبریتی سبز سِیج.',
    fullDescription:
      'Cozy Chic ترکیبی ترند از بافت ظریف گندمی و تاپ کبریتی لطیف است که هم به‌صورت لایه‌ای و هم به‌صورت جداگانه با شلوار جین یا دامن به‌راحتی ست می‌شود.',
    variants: [
      {
        id: 'cozy-ivory-free',
        label: 'کرم عاجی و سِیج · فری‌سایز (۳۶ تا ۴۲)',
        colorName: 'کرم عاجی و سِیج',
        colorHex: '#dcd3c2',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'فری‌سایز (۳۶ تا ۴۲)',
        price: 2150000,
        originalPrice: 2490000,
        stock: 12,
        image: creamCardiganSetImg,
      },
      {
        id: 'cozy-sage-l',
        label: 'سبز پاستلی · سایز L (۴۰ تا ۴۴)',
        colorName: 'سبز پاستلی',
        colorHex: '#9fb39f',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'L (۴۰ تا ۴۴)',
        price: 2220000,
        stock: 6,
        image: creamCardiganSetImg,
      },
    ],
    specs: [
      { label: 'جنس بافت (نمونه)', value: 'نخ اکریلیک و پنبه ضدحساسیت با بافت پیچ برجسته' },
      { label: 'اجزای ست', value: 'کاردیگان دکمه‌دار + بلوز کبریتی آستین‌بلند' },
      { label: 'قد کاردیگان', value: 'حدود ۶۲ سانتی‌متر' },
      { label: 'استایل پیشنهادی', value: 'روزمره، دانشگاهی و استایل لایه‌ای پاییز و بهار' },
    ],
    faqs: [
      {
        question: 'آیا امکان پوشیدن هر تکه به‌صورت جداگانه وجود دارد؟',
        answer: 'بله، این ست به‌عنوان دو قطعه مجزا طراحی شده و می‌توانید هر کدام را با شلوار مام‌استایل یا دامن ست کنید.',
      },
    ],
  },
  {
    id: 'lia-bow-blouse-skirt',
    title: 'ست شومیز ساتن پاپیونی و دامن پلیسه مدل Romance',
    englishModel: 'LIA Romance Bow Set',
    brandName: 'LIA',
    categoryId: 'dresses',
    categoryLabel: 'پیراهن و دامن',
    image: pleatedSkirtBlouseImg,
    gallery: [pleatedSkirtBlouseImg, blushMidiDressImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'ست شومیز سفید شیری با یقه کراواتی پاپیونی و دامن میدی پلیسه رز خاکی با ایستایی بسیار شیک.',
    fullDescription:
      'مدل Romance برای علاقه‌مندان به استایل دخترانه رمانتیک و کلاسیک انتخابی بی‌نقص است. دامن پلیسه ریزش‌دار با کمر کش‌دار مخفی و شومیز لطیف پاپیونی، ظاهری مرتب و دلنشین ایجاد می‌کند.',
    variants: [
      {
        id: 'romance-rose-s',
        label: 'رز خاکی و کرم · سایز S (۳۶ تا ۳۸)',
        colorName: 'رز خاکی و کرم',
        colorHex: '#b88b82',
        optionGroupLabel: 'سایز ست',
        optionValue: 'S (۳۶ تا ۳۸)',
        price: 2790000,
        originalPrice: 3180000,
        stock: 8,
        image: pleatedSkirtBlouseImg,
      },
      {
        id: 'romance-mocha-m',
        label: 'موکا کلاسیک · سایز M (۳۸ تا ۴۰)',
        colorName: 'موکا کلاسیک',
        colorHex: '#7d5a54',
        optionGroupLabel: 'سایز ست',
        optionValue: 'M (۳۸ تا ۴۰)',
        price: 2790000,
        stock: 5,
        image: pleatedSkirtBlouseImg,
      },
    ],
    specs: [
      { label: 'جنس شومیز (نمونه)', value: 'ساتن مات سیلک‌تاچ لطیف و کم‌چروک' },
      { label: 'جنس دامن (نمونه)', value: 'کرپ پلیسه با ریزش و خط‌پلیسه ثابت' },
      { label: 'قد دامن', value: 'حدود ۸۲ سانتی‌متر' },
      { label: 'نحوه بسته شدن', value: 'شومیز دکمه‌مخفی + دامن کمر کشی راحت' },
    ],
    faqs: [
      {
        question: 'خطوط پلیسه دامن بعد از شست‌وشو از بین نمی‌رود؟',
        answer: 'در راهنمای نگهداری نمونه، شست‌وشوی دستی با آب سرد و خشک‌کردن به‌صورت آویزان برای حفظ ماندگاری پلیسه‌ها توصیه می‌شود.',
      },
    ],
  },
  {
    id: 'lia-cropped-denim-jacket',
    title: 'کت جین کراپ دخترانه به همراه تیشرت نخی مدل Denim Pop',
    englishModel: 'LIA Denim Pop Jacket',
    brandName: 'LIA',
    categoryId: 'outerwear',
    categoryLabel: 'کت و بافت ترند',
    image: denimJacketGirlyImg,
    gallery: [denimJacketGirlyImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'کت جین کوتاه سنگ‌شور روشن با برش ترند دخترانه و تیشرت نخی پاستلی مناسب استایل کژوال.',
    fullDescription:
      'کت جین Denim Pop یکی از محبوب‌ترین آیتم‌های استایل روزمره و دخترانه است که به‌راحتی روی پیراهن‌های میدی، تاپ یا شلوارهای بگ ست می‌شود و استایلی پرانرژی و جوان‌پسند می‌سازد.',
    variants: [
      {
        id: 'denim-ice-s',
        label: 'آبی یخی روشن · سایز S (۳۶ تا ۳۸)',
        colorName: 'آبی یخی روشن',
        colorHex: '#8ba8c4',
        optionGroupLabel: 'سایز کت',
        optionValue: 'S (۳۶ تا ۳۸)',
        price: 1960000,
        originalPrice: 2290000,
        stock: 15,
        image: denimJacketGirlyImg,
      },
      {
        id: 'denim-ice-m',
        label: 'آبی یخی روشن · سایز M (۳۸ تا ۴۰)',
        colorName: 'آبی یخی روشن',
        colorHex: '#8ba8c4',
        optionGroupLabel: 'سایز کت',
        optionValue: 'M (۳۸ تا ۴۰)',
        price: 1960000,
        originalPrice: 2290000,
        stock: 10,
        image: denimJacketGirlyImg,
      },
      {
        id: 'denim-indigo-l',
        label: 'آبی کلاسیک · سایز L (۴۰ تا ۴۲)',
        colorName: 'آبی کلاسیک',
        colorHex: '#4a5d73',
        optionGroupLabel: 'سایز کت',
        optionValue: 'L (۴۰ تا ۴۲)',
        price: 2040000,
        stock: 7,
        image: denimJacketGirlyImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'جین پنبه‌ای سنگ‌شور با ضخامت متعادل چهارفصل' },
      { label: 'برش و قد', value: 'مدل کراپ استاندارد (قد حدود ۴۸ سانتی‌متر)' },
      { label: 'جزئیات', value: 'دو جیب پاکتی سینه و دکمه‌های فلزی مات' },
    ],
    faqs: [
      {
        question: 'آیا این کت همراه با تیشرت داخل تصویر عرضه می‌شود؟',
        answer: 'بله، در این ست نمایشی کت جین همراه با تیشرت نخی تک‌رنگ پاستلی ارائه می‌شود.',
      },
    ],
  },
  {
    id: 'lia-wrap-blouse-trousers',
    title: 'شومیز چپ‌وراستی ابریشمی مدل Velvet Wine',
    englishModel: 'LIA Velvet Wine Wrap Top',
    brandName: 'LIA',
    categoryId: 'tops',
    categoryLabel: 'شومیز و بلوز',
    image: velvetEveningTopImg,
    gallery: [velvetEveningTopImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'بلوز چپ‌وراستی با پارچه براق لطیف، آستین مچ‌دار و گره کمر برای استایل خاص مهمانی و رسمی.',
    fullDescription:
      'شومیز Velvet Wine با رنگ زرشکی عمیق و گره ظریف در پهلو، جلوه‌ای شیک و متفاوت به استایل شما می‌دهد و در کنار شلوار بگ کرم یا دامن میدی ترکیبی چشم‌نواز می‌سازد.',
    variants: [
      {
        id: 'wine-burgundy-s',
        label: 'زرشکی شرابی · سایز ۳۶–۳۸',
        colorName: 'زرشکی شرابی',
        colorHex: '#5e232e',
        optionGroupLabel: 'سایز',
        optionValue: '۳۶–۳۸',
        price: 1680000,
        originalPrice: 1950000,
        stock: 11,
        image: velvetEveningTopImg,
      },
      {
        id: 'wine-mocha-m',
        label: 'قهوه‌ای موکا · سایز ۴۰–۴۲',
        colorName: 'قهوه‌ای موکا',
        colorHex: '#7d5b4f',
        optionGroupLabel: 'سایز',
        optionValue: '۴۰–۴۲',
        price: 1680000,
        stock: 7,
        image: velvetEveningTopImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کرپ ابریشمی لطیف با درخشش ملایم' },
      { label: 'مدل یقه و برش', value: 'چپ‌وراستی با بند کمری تنظیم‌پذیر' },
      { label: 'آستین', value: 'آستین بلند پفی با مچ دکمه‌دار' },
      { label: 'کاربرد', value: 'مهمانی، قرار رسمی و ست‌های شیک شب' },
    ],
    faqs: [
      {
        question: 'آیا یقه چپ‌وراستی این مدل بیش از حد باز است؟',
        answer: 'در طراحی این مدل، بند کمر و برش یقه به‌گونه‌ای تنظیم می‌شود که پوشش کامل و ایستایی مطمئنی داشته باشد.',
      },
    ],
  },
  {
    id: 'lia-linen-blazer-look',
    title: 'کت تک لنین تابستانی و دامن پلیسه عاجی مدل Atelier',
    englishModel: 'LIA Atelier Linen Look',
    brandName: 'LIA',
    categoryId: 'outerwear',
    categoryLabel: 'کت و بافت ترند',
    image: heroLiaEditorialImg,
    gallery: [heroLiaEditorialImg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'کت لنین تنفس‌پذیر با دوخت تمیز و رنگ نود عاجی مناسب بهار و تابستان.',
    fullDescription:
      'ست Atelier از کالکشن ترند لیا با پارچه لنین طبیعی و برش نیمه‌رسمی طراحی شده تا هم در محیط کار و هم در کافه‌گردی روزانه حسی سبک و شیک به شما بدهد.',
    variants: [
      {
        id: 'atelier-cream-38',
        label: 'کرم لنین · سایز ۳۸',
        colorName: 'کرم لنین',
        colorHex: '#e7dec8',
        optionGroupLabel: 'سایز کت',
        optionValue: 'سایز ۳۸',
        price: 2950000,
        originalPrice: 3320000,
        stock: 6,
        image: heroLiaEditorialImg,
      },
      {
        id: 'atelier-sand-40',
        label: 'بژ شنی · سایز ۴۰',
        colorName: 'بژ شنی',
        colorHex: '#c9b79c',
        optionGroupLabel: 'سایز کت',
        optionValue: 'سایز ۴۰',
        price: 2950000,
        stock: 4,
        image: heroLiaEditorialImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ترکیب لنین طبیعی و ویسکوز خنک' },
      { label: 'قد کت', value: 'حدود ۷۰ سانتی‌متر' },
      { label: 'جیب و دکمه', value: 'دو جیب روکار کاربردی و دکمه‌های صدفی' },
    ],
    faqs: [
      {
        question: 'آیا کت لنین با شلوار پارچه‌ای کرم هم ست می‌شود؟',
        answer: 'بله، تناژ کرم عاجی آن به‌راحتی با شلوار بگ، جین روشن و دامن پلیسه ست می‌شود.',
      },
    ],
  },
  {
    id: 'lia-pastel-hoodie',
    title: 'هودی اورسایز دورس پنبه‌ای دخترانه مدل Cloud Dream',
    englishModel: 'LIA Cloud Dream Hoodie',
    brandName: 'LIA',
    categoryId: 'casual',
    categoryLabel: 'هودی و ست روزمره',
    image: pastelHoodieSvg,
    gallery: [pastelHoodieSvg],
    hasVariants: true,
    bestSellerRank: 7,
    shortDescription:
      'هودی راحت و لطیف دخترانه با رنگ‌های پاستلی، جیب کانگورویی و گلدوزی ظریف قلب.',
    fullDescription:
      'Cloud Dream برای دختران نوجوان و جوانی که استایل فانتزی و کژوال راحت را دوست دارند طراحی شده است. پارچه دورس پنبه‌ای نرم بدون پرزدهی، حس گرما و راحتی دلپذیری دارد.',
    variants: [
      {
        id: 'hoodie-lilac',
        label: 'یاسی پاستلی · فری‌سایز (۳۶ تا ۴۴)',
        colorName: 'یاسی پاستلی',
        colorHex: '#c5add4',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز اورسایز (۳۶ تا ۴۴)',
        price: 1390000,
        originalPrice: 1590000,
        stock: 20,
        image: pastelHoodieSvg,
      },
      {
        id: 'hoodie-rose',
        label: 'صورتی پودری · فری‌سایز (۳۶ تا ۴۴)',
        colorName: 'صورتی پودری',
        colorHex: '#e6b8c3',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز اورسایز (۳۶ تا ۴۴)',
        price: 1390000,
        stock: 14,
        image: pastelHoodieSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'دورس دو نخ پنبه‌ای لطیف ضدحساسیت' },
      { label: 'قواره', value: 'آزاد و اورسایز با سرشانه افتاده' },
      { label: 'قد هودی', value: 'حدود ۶۸ سانتی‌متر' },
    ],
    faqs: [
      {
        question: 'آیا با شست‌وشو تغییر رنگ یا آبرفت دارد؟',
        answer: 'در مشخصات نمونه، پارچه با شست‌وشوی ۳۰ درجه و پشت‌ورو کردن لباس ثبات رنگ و فرم خود را حفظ می‌کند.',
      },
    ],
  },
  {
    id: 'lia-linen-cozy-set',
    title: 'ست دو تکه پیراهن و شلوار لینن راحت مدل Breeze',
    englishModel: 'LIA Breeze Linen Co-ord',
    brandName: 'LIA',
    categoryId: 'casual',
    categoryLabel: 'هودی و ست روزمره',
    image: linenSetSvg,
    gallery: [linenSetSvg],
    hasVariants: true,
    bestSellerRank: 8,
    shortDescription:
      'ست شومیز آستین‌راحت و شلوار بگ خنک برای استفاده روزمره، سفر و استایل مینیمال تابستانی.',
    fullDescription:
      'ست Breeze با الهام از استایل‌های مینیمال و ریلکس طراحی شده است؛ تن‌خور آزاد شلوار کمرکش و دکمه‌های صدفی پیراهن، آن را به یک انتخاب بی‌دردسر و شیک تبدیل می‌کند.',
    variants: [
      {
        id: 'breeze-rose-sm',
        label: 'رز پودری · سایز S–M (۳۶ تا ۴۰)',
        colorName: 'رز پودری',
        colorHex: '#dfb3b6',
        optionGroupLabel: 'سایز ست',
        optionValue: 'S–M (۳۶ تا ۴۰)',
        price: 2280000,
        stock: 10,
        image: linenSetSvg,
      },
      {
        id: 'breeze-cream-lxl',
        label: 'کرم شیری · سایز L–XL (۴۰ تا ۴۴)',
        colorName: 'کرم شیری',
        colorHex: '#ede3d7',
        optionGroupLabel: 'سایز ست',
        optionValue: 'L–XL (۴۰ تا ۴۴)',
        price: 2280000,
        stock: 8,
        image: linenSetSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'لینن نرم تابستانی با تنفس‌پذیری بالا' },
      { label: 'کمر شلوار', value: 'کمر تمام‌کش پهن با راحتی بالا' },
      { label: 'اجزای ست', value: 'شومیز جیب‌دار + شلوار بگ قد ۱۰۲' },
    ],
    faqs: [],
  },
  {
    id: 'lia-ribbon-tote-bag',
    title: 'کیف دستی پارچه‌ای پاپیون‌دار دخترانه مدل Ribbon Tote',
    englishModel: 'LIA Ribbon Quilted Tote',
    brandName: 'LIA',
    categoryId: 'accessories',
    categoryLabel: 'کیف و اکسسوری',
    image: ribbonToteSvg,
    gallery: [ribbonToteSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 9,
    shortDescription:
      'کیف دوشی و دستی پارچه‌ای با دوخت لوزی، پاپیون ساتن رز و آویز مرواریدی فانتزی.',
    fullDescription:
      'Ribbon Tote یک اکسسوری فانتزی و کاربردی برای تکمیل استایل دخترانه و دانشجویی است که به‌راحتی کتاب، لوازم آرایش و وسایل روزمره شما را در خود جای می‌دهد.',
    variants: [
      {
        id: 'tote-cream-rose',
        label: 'کرم لوزی با پاپیون رز',
        colorName: 'کرم و رز',
        colorHex: '#c97c87',
        optionGroupLabel: 'مدل',
        optionValue: 'ابعاد ۳۶×۳۲ سانتی‌متر',
        price: 780000,
        originalPrice: 940000,
        stock: 25,
        image: ribbonToteSvg,
      },
    ],
    specs: [
      { label: 'جنس رویه (نمونه)', value: 'پارچه کتان پنبه‌ای پفکی با دوخت لوزی' },
      { label: 'بسته شدن', value: 'دکمه مگنتی مخفی و جیب داخلی کوچک' },
      { label: 'تزئینات', value: 'پاپیون ساتن رز و آویز مرواریدی جداشونده' },
    ],
    faqs: [
      {
        question: 'آیا قابل شست‌وشو است؟',
        answer: 'بله، با باز کردن آویز مرواریدی می‌توانید کیف را به‌آرامی با دست بشویید.',
      },
    ],
  },
  {
    id: 'lia-scrunchie-bow-pack',
    title: 'پک ۴ عددی اسکرانچی ساتن و گیره پاپیون مرواریدی لیا',
    englishModel: 'LIA Satin Hair Gift Set',
    brandName: 'LIA',
    categoryId: 'accessories',
    categoryLabel: 'کیف و اکسسوری',
    image: hairAccessoriesSvg,
    gallery: [hairAccessoriesSvg],
    hasVariants: false,
    shortDescription:
      'ست فانتزی اکسسوری مو شامل دو کش‌مو ساتن لطیف، گیره پاپیونی و سنجاق مرواریدی.',
    fullDescription:
      'یک پک جذاب برای تکمیل استایل‌های دخترانه و هدیه دادن؛ بافت نرم ساتن از شکستن تار مو جلوگیری کرده و در کنار پاپیون مخملی جلوه‌ای لطیف به مدل مو می‌بخشد.',
    variants: [
      {
        id: 'hair-pack-rose',
        label: 'طیف رز پودری و شامپاینی',
        colorName: 'رز و شامپاینی',
        colorHex: '#b55b6a',
        optionGroupLabel: 'محتویات پک',
        optionValue: '۴ تکه کامل',
        price: 390000,
        originalPrice: 460000,
        stock: 30,
        image: hairAccessoriesSvg,
      },
    ],
    specs: [
      { label: 'اقلام پک (نمونه)', value: '۲ عدد اسکرانچی ساتن + ۱ گیره پاپیون + ۱ گیره مرواریدی' },
      { label: 'طیف رنگی', value: 'صورتی رز، کرم شامپاینی و زرشکی ملایم' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
