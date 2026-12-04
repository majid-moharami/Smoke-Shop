import { CategoryId, Product } from '../types/shop';

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'همه محصولات' },
  { id: 'pods', label: 'پاد سیستم' },
  { id: 'vapes', label: 'ویپ و ماد' },
  { id: 'disposables', label: 'پاد یکبارمصرف' },
  { id: 'eliquids', label: 'سالت و جویس' },
  { id: 'tobacco', label: 'آیکاس، سیگار و فندک' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'xros-pro',
    code: '۴۰۱۲',
    brand: 'ویپرسو',
    name: 'پاد سیستم ویپرسو ایکس‌راس پرو',
    subtitle: 'بدنه آلومینیومی برس‌خورده، صفحه نمایش مخفی و تنظیم جریان هوا',
    category: 'pods',
    price: 6450000,
    oldPrice: 7200000,
    rating: 4.9,
    reviews: 184,
    badge: 'پرفروش‌ترین',
    image: './images/xros-pro.jpg',
    glowHex: '#f97316',
    inStock: true,
    nicotineTag: 'سازگار با سالت و جویس',
    specs: [
      { label: 'ظرفیت باتری', value: '۱۲۰۰ میلی‌آمپر' },
      { label: 'حداکثر توان', value: '۳۰ وات هوشمند' },
      { label: 'ظرفیت کارتریج', value: '۳ میلی‌لیتر مگنتی' },
      { label: 'پورت شارژ', value: 'تایپ سی فست شارژ' },
    ],
    description:
      'یکی از محبوب‌ترین پاد سیستم‌های موجود در بازار ایران با کنترل دقیق دریچه هوا، کارتریج شفاف بدون نشتی و قفل مکانیکی کلید فایر برای استفاده روزمره با سالت نیکوتین.',
    variants: [
      { id: 'gunmetal', name: 'نوک‌مدادی تیتانیوم', colorHex: '#3f4652', accentHex: '#d97706' },
      { id: 'silver', name: 'نقره‌ای برس‌خورده', colorHex: '#b4bcc6', accentHex: '#64748b' },
      { id: 'black', name: 'مشکی مات', colorHex: '#181a1f', accentHex: '#fb923c' },
    ],
  },
  {
    id: 'caliburn-g3',
    code: '۴۰۲۹',
    brand: 'یوول',
    name: 'پاد سیستم یوول کالیبرن جی۳',
    subtitle: 'طراحی باریک و جیبی با کارتریج ضدنشت و طعم‌دهی شفاف',
    category: 'pods',
    price: 4280000,
    rating: 4.8,
    reviews: 142,
    badge: 'محبوب ترب',
    image: './images/caliburn-g3.jpg',
    glowHex: '#38bdf8',
    inStock: true,
    nicotineTag: 'مناسب سالت نیکوتین',
    specs: [
      { label: 'ظرفیت باتری', value: '۹۰۰ میلی‌آمپر' },
      { label: 'توان خروجی', value: '۲۵ وات' },
      { label: 'کارتریج همراه', value: '۰.۶ و ۰.۹ اهم' },
      { label: 'وزن دستگاه', value: '۴۷ گرم سبک' },
    ],
    description:
      'انتخاب اول کسانی که به دنبال ترک سیگار با حس کام‌دهی نزدیک به سیگار واقعی هستند. پین‌های طلایی ضدزنگ و کارتریج یکپارچه اولتراسونیک مانع پس دادن جویس می‌شود.',
    variants: [
      { id: 'titanium', name: 'تیتانیوم نقره‌ای', colorHex: '#9aa3af', accentHex: '#38bdf8' },
      { id: 'slate', name: 'خاکستری ذغالی', colorHex: '#282d36', accentHex: '#94a3b8' },
      { id: 'cobalt', name: 'سرمه‌ای متالیک', colorHex: '#1e3a5f', accentHex: '#60a5fa' },
    ],
  },
  {
    id: 'aegis-l200',
    code: '۵۱۰۴',
    brand: 'گیگ‌ویپ',
    name: 'ویپ ماد گیگ‌ویپ اجیس لجند ۲',
    subtitle: 'ضدضربه، ضدآب و مجهز به اتومایزر دودزای ساب‌اهم',
    category: 'vapes',
    price: 8900000,
    oldPrice: 9850000,
    rating: 4.9,
    reviews: 218,
    badge: 'پرچمدار',
    image: './images/aegis-l200.jpg',
    glowHex: '#f59e0b',
    inStock: true,
    nicotineTag: 'مناسب جویس ۳ و ۶ میل',
    specs: [
      { label: 'حداکثر قدرت', value: '۲۰۰ وات واقعی' },
      { label: 'تغذیه باتری', value: 'دو عدد باتری ۱۸۶۵۰' },
      { label: 'تانک همراه', value: 'زد ساب‌اهم ۵.۵ میل' },
      { label: 'استاندارد بدنه', value: 'مقاوم در برابر آب و ضربه' },
    ],
    description:
      'غول دودزای بازار ایران با دستگیره چرم طبیعی دوخته‌شده، صفحه نمایش رنگی واضح، اتومایزر دریچه‌هوای بالا بدون نشتی و قفل سریع بغل بدنه.',
    variants: [
      { id: 'steel-black', name: 'استیل و چرم مشکی', colorHex: '#68717d', accentHex: '#111827' },
      { id: 'classic-black', name: 'تمام مشکی مات', colorHex: '#1a1c21', accentHex: '#f59e0b' },
      { id: 'silver-tan', name: 'نقره‌ای و چرم عسلی', colorHex: '#9ca3af', accentHex: '#92400e' },
    ],
  },
  {
    id: 'voopoo-drag5',
    code: '۵۱۸۸',
    brand: 'ووپو',
    name: 'ویپ ماد ووپو درگ ۵ کلکسیونی',
    subtitle: 'ترکیب فیبر کربن و چرم قهوه‌ای با چیپست پرسرعت و کام‌دهی نرم',
    category: 'vapes',
    price: 9450000,
    rating: 4.9,
    reviews: 97,
    badge: 'جدید',
    image: './images/voopoo-drag5.jpg',
    glowHex: '#ea580c',
    inStock: true,
    nicotineTag: 'کام‌دهی سنگین و طعم‌رسان',
    specs: [
      { label: 'توان خروجی', value: '۵ تا ۱۷۷ وات' },
      { label: 'نوع اتومایزر', value: 'یوفورس ایکس ۵.۵ میل' },
      { label: 'جنس بدنه', value: 'آلیاژ روی و چرم' },
      { label: 'کویل پشتیبانی', value: 'سری پی‌ان‌پـی ایکس' },
    ],
    description:
      'نسل پنجم سری محبوب درگ با درب باتری چرمی کشویی، سیستم کنترل دمای هوشمند و کویل‌های جدید با طول عمر بالا برای حجم دود متراکم.',
    variants: [
      { id: 'saddle', name: 'کربن و چرم قهوه‌ای', colorHex: '#7c3f1c', accentHex: '#ea580c' },
      { id: 'obsidian', name: 'کربن مشکی', colorHex: '#1d2026', accentHex: '#94a3b8' },
    ],
  },
  {
    id: 'geekbar-pulse',
    code: '۶۲۰۵',
    brand: 'گیک‌بار',
    name: 'پاد یکبارمصرف گیک‌بار پالس ۱۵۰۰۰ پاف',
    subtitle: 'نمایشگر دیجیتال درصد باتری و جویس همراه با حالت توربو دوال‌مش',
    category: 'disposables',
    price: 1950000,
    oldPrice: 2250000,
    rating: 4.8,
    reviews: 312,
    badge: '۱۵ هزار پاف',
    image: './images/elfbar-pulse.jpg',
    glowHex: '#10b981',
    inStock: true,
    nicotineTag: 'نیکوتین ۵ درصد (۵۰ میلی‌گرم)',
    specs: [
      { label: 'تعداد پاف', value: '۱۵,۰۰۰ پاف عادی' },
      { label: 'ظرفیت جویس', value: '۱۶ میلی‌لیتر داخلی' },
      { label: 'باتری قابل شارژ', value: '۶۵۰ میلی‌آمپر تایپ سی' },
      { label: 'طعم محبوب', value: 'نعناع یخی میامی' },
    ],
    description:
      'پاد یکبارمصرف پرطرفدار با پوسته کریستالی شفاف و نمایشگر کناری برای مشاهده دقیق میزان جویس و شارژ باتری. دارای کلید تغییر حالت به پالس برای طعم‌دهی دوچندان.',
    variants: [
      { id: 'miami-mint', name: 'نعناع خنک میامی', colorHex: '#10b981', accentHex: '#6ee7b7' },
      { id: 'blue-razz', name: 'بلوبری تمشک یخ', colorHex: '#2563eb', accentHex: '#60a5fa' },
      { id: 'peach-ice', name: 'هلو انبه خنک', colorHex: '#ea580c', accentHex: '#fdba74' },
    ],
  },
  {
    id: 'nasty-salt',
    code: '۷۰۴۱',
    brand: 'نستی جویس',
    name: 'سالت نیکوتین نستی ۳۰ میل اورجینال',
    subtitle: 'ساخت مالزی با گلوگیری نرم و طعم اصیل تنباکو و کارامل یا میوه‌ای یخی',
    category: 'eliquids',
    price: 1480000,
    rating: 4.9,
    reviews: 265,
    badge: 'اصل با اسکرچ‌کد',
    image: './images/nasty-salt.jpg',
    glowHex: '#d97706',
    inStock: true,
    nicotineTag: 'نیکوتین ۳۵ و ۵۰ میلی‌گرم',
    specs: [
      { label: 'حجم بطری', value: '۳۰ میلی‌لیتر' },
      { label: 'نسبت ترکیب', value: '۵۰ وی‌جی / ۵۰ پی‌جی' },
      { label: 'میزان نیکوتین', value: '۳۵ یا ۵۰ میلی‌گرم' },
      { label: 'دستگاه مناسب', value: 'انواع پاد سیستم' },
    ],
    description:
      'سالت نیکوتین استاندارد برند نستی مناسب تمام پاد سیستم‌ها با اسکرچ‌کد استعلام اصالت روی جعبه. گیرایی سریع نیکوتین بدون سوزش آزاردهنده گلو.',
    variants: [
      { id: 'bronze-tobacco', name: 'تنباکو و کارامل (۳۵ میل)', colorHex: '#92400e', accentHex: '#f59e0b' },
      { id: 'cushman-mango', name: 'انبه یخ کاشمن (۵۰ میل)', colorHex: '#d97706', accentHex: '#fbbf24' },
      { id: 'trap-queen', name: 'توت‌فرنگی خنک (۳۵ میل)', colorHex: '#be123c', accentHex: '#fb7185' },
    ],
  },
  {
    id: 'iqos-iluma',
    code: '۸۰۱۵',
    brand: 'آیکاس',
    name: 'دستگاه آیکاس ایلوما پرایم گرم‌کننده تنباکو',
    subtitle: 'فناوری القایی بدون تیغه، بدون خاکستر و بوی دود آزاردهنده',
    category: 'tobacco',
    price: 19800000,
    oldPrice: 21500000,
    rating: 4.9,
    reviews: 76,
    badge: 'لوکس',
    image: './images/iqos-iluma.jpg',
    glowHex: '#34d399',
    inStock: true,
    nicotineTag: 'سازگار با فیلتر تریا',
    specs: [
      { label: 'فناوری گرمایش', value: 'القایی هوشمند بدون تیغه' },
      { label: 'ظرفیت استفاده', value: '۲۰ نخ با یک شارژ' },
      { label: 'جنس بدنه', value: 'آلومینیوم آنودایز و چرم' },
      { label: 'فیلتر سازگار', value: 'انواع پاکت تریا' },
    ],
    description:
      'جدیدترین نسل دستگاه‌های گرم‌کننده تنباکو بدون نیاز به تمیزکاری دوره‌ای؛ با استفاده از سیستم القایی داخل فیلتر تریا، طعم واقعی تنباکو را بدون احتراق و دود مزاحم ارائه می‌دهد.',
    variants: [
      { id: 'jade-green', name: 'سبز یشمی', colorHex: '#254336', accentHex: '#34d399' },
      { id: 'obsidian-black', name: 'مشکی اوبسیدین', colorHex: '#1c1f24', accentHex: '#94a3b8' },
      { id: 'gold-khaki', name: 'طلایی خاکی', colorHex: '#a3824a', accentHex: '#fcd34d' },
    ],
  },
  {
    id: 'zippo-winston',
    code: '۹۰۳۲',
    brand: 'زیپو و دخانیات',
    name: 'فندک زیپو کلاسیک اصل + پک سیگار کینگ‌سایز',
    subtitle: 'فندک بنزینی ضدباد کروم برس‌خورده ساخت آمریکا با پاکت سیگار استاندارد',
    category: 'tobacco',
    price: 4150000,
    rating: 4.8,
    reviews: 129,
    badge: 'ست کلاسیک',
    image: './images/zippo-cigarette.jpg',
    glowHex: '#ef4444',
    inStock: true,
    nicotineTag: 'تنباکو ویرجینیا خالص',
    specs: [
      { label: 'جنس فندک', value: 'برنج با روکش کروم' },
      { label: 'نوع شعله', value: 'مقاوم در برابر باد' },
      { label: 'سایز سیگار', value: 'کینگ‌سایز ۸۴ میلی‌متر' },
      { label: 'بسته‌بندی', value: 'باکس هاردپک ۲۰ نخی' },
    ],
    description:
      'ست کلاسیک فندک زیپو اورجینال با صدای کلیک معروف و گارانتی مکانیکی مادام‌العمر همراه با پاکت سیگار کینگ‌سایز فیلتر چوب‌پنبه‌ای با توتون درجه یک ویرجینیا.',
    variants: [
      { id: 'brushed-chrome', name: 'کروم مات + قرمز کلاسیک', colorHex: '#9ca3af', accentHex: '#b91c1c' },
      { id: 'brass-gold', name: 'برنج طلایی + گلد لایت', colorHex: '#ca8a04', accentHex: '#fde047' },
    ],
  },
];

export interface BuyerHelperOption {
  id: 'quit' | 'daily' | 'cloud';
  title: string;
  desc: string;
  suggestion: string;
  categoryFilter: CategoryId;
  productId: string;
}

export const BUYER_HELPERS: BuyerHelperOption[] = [
  {
    id: 'quit',
    title: 'قصد ترک سیگار دارم',
    desc: 'نیاز به کام‌دهی سفت، نیکوتین بالا و حس نزدیک به سیگار واقعی',
    suggestion: 'پیشنهاد ما: پاد سیستم کالیبرن جی۳ همراه با سالت نیکوتین ۳۵ یا ۵۰ میلی‌گرم نستی',
    categoryFilter: 'pods',
    productId: 'caliburn-g3',
  },
  {
    id: 'daily',
    title: 'دنبال استفاده راحت و بی‌دردسر هستم',
    desc: 'سبک، جیبی، بدون نیاز به تعویض کویل یا شارژ مداوم',
    suggestion: 'پیشنهاد ما: پاد یکبارمصرف گیک‌بار پالس ۱۵۰۰۰ پاف یا دستگاه ویپرسو ایکس‌راس پرو',
    categoryFilter: 'disposables',
    productId: 'geekbar-pulse',
  },
  {
    id: 'cloud',
    title: 'حجم دود زیاد و طعم‌دهی حرفه‌ای می‌خواهم',
    desc: 'نیکوتین پایین (۳ یا ۶ میلی‌گرم)، توان بالا و ابر دود متراکم',
    suggestion: 'پیشنهاد ما: ویپ ماد گیگ‌ویپ اجیس لجند ۲ یا ووپو درگ ۵ با جویس ۶۰ میل',
    categoryFilter: 'vapes',
    productId: 'aegis-l200',
  },
];

export function formatToman(amount: number): string {
  return `${amount.toLocaleString('fa-IR')} تومان`;
}

export function toPersianDigits(val: string | number): string {
  const map = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return String(val).replace(/\d/g, (d) => map[Number(d)]);
}
