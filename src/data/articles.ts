import heroLiaEditorialImg from '../assets/images/hero_lia_editorial_1796731790670.jpg';
import blushMidiDressImg from '../assets/images/product_blush_midi_dress_1796731789574.jpg';
import creamCardiganSetImg from '../assets/images/product_cream_cardigan_set_1796731790849.jpg';
import velvetEveningTopImg from '../assets/images/product_velvet_evening_top_1796731790885.jpg';

export interface MagazineArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  author: string;
  dateLabel: string;
  readTime: string;
  image: string;
  featured?: boolean;
}

export const MAGAZINE_ARTICLES: MagazineArticle[] = [
  {
    id: 'art-lia-daily-style',
    title: 'راهنمای ست کردن لباس‌های دخترانه و فانتزی برای استایل روزمره شیک',
    excerpt:
      'چطور آیتم‌های خاص مثل شومیز پاپیونی، دامن پلیسه و کت جین را به‌سادگی در تیپ روزانه ترکیب کنیم.',
    content: [
      'برای داشتن یک استایل روزمره زیبا و متفاوت، لازم نیست کل کمد لباس را پیچیده کنید؛ کافی است یک آیتم شاخص مثل شومیز پاپیونی یا پیراهن حریر را با یک قطعه راحت مثل کت جین کراپ یا کیف پارچه‌ای ترکیب کنید.',
      'تلفیق بافت‌های لطیف (مثل ساتن و حریر) با متریال‌های کژوال (مثل جین روشن و لنین) تعادل جذابی بین حالت فانتزی و راحتی روزانه ایجاد می‌کند.',
      'در فروشگاه لیا تلاش شده هر مدل به‌گونه‌ای انتخاب شود که هم به‌صورت تکی بدرخشد و هم به‌راحتی با دیگر لباس‌های کمد شما ست شود.',
    ],
    author: 'تحریریه استایل لیا',
    dateLabel: 'آذر ۱۴۰۵',
    readTime: '۵ دقیقه',
    image: heroLiaEditorialImg,
    featured: true,
  },
  {
    id: 'art-midi-dress-guide',
    title: 'انتخاب پیراهن میدی و دامن پلیسه متناسب با قد و فرم اندام',
    excerpt: 'نکات ساده برای انتخاب برش کمر، قد دامن و فرم آستین تا تن‌خور لباس طبیعی و زیبا باشد.',
    content: [
      'پیراهن‌های میدی با کمر گره‌دار یا کش‌دار، خط کمر را به‌شکل ظریفی مشخص می‌کنند و برای اکثر فرم‌های اندام تن‌خور متعادلی می‌سازند.',
      'اگر قد دامن میدی تا میانه ساق پا باشد و با کفش لوفر یا پاشنه‌دار نود ست شود، استایل کشیده‌تر و مرتب‌تر به نظر می‌رسد.',
    ],
    author: 'تحریریه استایل لیا',
    dateLabel: 'آبان ۱۴۰۵',
    readTime: '۴ دقیقه',
    image: blushMidiDressImg,
  },
  {
    id: 'art-fabric-care',
    title: 'اصول شست‌وشو و نگهداری از حریر، ساتن و بافت‌های لطیف دخترانه',
    excerpt: 'چند عادت ساده که فرم، لطافت و رنگ لباس‌های خاص شما را برای مدت طولانی تازه نگه می‌دارد.',
    content: [
      'لباس‌های بافت و کاردیگان‌های ظریف را پس از شست‌وشو با آب سرد روی سطح صاف خشک کنید تا سرشانه لباس کشیده نشود.',
      'برای حریر و ساتن، استفاده از بخارگر دستی به‌جای اتوی مستقیم داغ کمک می‌کند الیاف پارچه بدون برق‌افتادگی و آسیب، کاملاً صاف شوند.',
    ],
    author: 'راهنمای مراقبت لیا',
    dateLabel: 'آبان ۱۴۰۵',
    readTime: '۴ دقیقه',
    image: creamCardiganSetImg,
  },
  {
    id: 'art-color-palette',
    title: 'جادوی ترکیب رنگ‌های صورتی چرک، کرم عاجی و شرابی در استایل شخصی',
    excerpt: 'چرا پالت رنگی گرم و پودری در پوشاک زنانه و دخترانه همیشه جذاب و هماهنگ دیده می‌شود؟',
    content: [
      'قرار دادن رنگ‌های ملایم مثل کرم، بژ و صورتی چرک در کنار یک رنگ عمیق مثل زرشکی شرابی یا موکا، بدون نیاز به اکسسوری شلوغ به استایل شما عمق و شخصیت می‌دهد.',
    ],
    author: 'تحریریه استایل لیا',
    dateLabel: 'مهر ۱۴۰۵',
    readTime: '۳ دقیقه',
    image: velvetEveningTopImg,
  },
];
