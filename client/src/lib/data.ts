
export interface Product {
  id: number;
  title: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  image: string;
  category: string;
  brand: string;
  inStock: boolean;
  rating: number;
  reviews: number;
}

export interface Category {
  id: number;
  title: string;
  image: string;
}

export const products: Product[] = [
  {
    id: 1,
    title: "کرم ضد آفتاب لافارر مدل SPF50 مناسب پوست چرب",
    price: 450000,
    originalPrice: 650000,
    discount: 30,
    image: "https://images.unsplash.com/photo-1529982224501-346f94949eb0?q=80&w=600&auto=format&fit=crop",
    category: "Skin",
    brand: "La Farrerr",
    inStock: true,
    rating: 4.5,
    reviews: 120
  },
  {
    id: 2,
    title: "شامپو تقویت کننده مو سریتا مدل Caffeine حجم 200 میلی لیتر",
    price: 185000,
    originalPrice: 220000,
    discount: 15,
    image: "https://images.unsplash.com/photo-1626015524615-43845740eb6b?q=80&w=600&auto=format&fit=crop",
    category: "Hair",
    brand: "Cerita",
    inStock: true,
    rating: 4.2,
    reviews: 85
  },
  {
    id: 3,
    title: "رژ لب جامد این لی مدل Lead Free شماره 600",
    price: 120000,
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=600&auto=format&fit=crop",
    category: "Makeup",
    brand: "Inlay",
    inStock: true,
    rating: 4.8,
    reviews: 210
  },
  {
    id: 4,
    title: "سرم آبرسان پوست اوردینری مدل Hyaluronic Acid",
    price: 890000,
    originalPrice: 1100000,
    discount: 19,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=600&auto=format&fit=crop",
    category: "Skin",
    brand: "The Ordinary",
    inStock: true,
    rating: 4.9,
    reviews: 540
  },
  {
    id: 5,
    title: "ریمل حجم دهنده اسنس مدل I Love Extreme",
    price: 250000,
    image: "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?q=80&w=600&auto=format&fit=crop",
    category: "Makeup",
    brand: "Essence",
    inStock: false,
    rating: 4.6,
    reviews: 320
  },
  {
    id: 6,
    title: "ژل شستشوی صورت نوتروژینا مدل Hydro Boost",
    price: 380000,
    originalPrice: 450000,
    discount: 15,
    image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?q=80&w=600&auto=format&fit=crop",
    category: "Skin",
    brand: "Neutrogena",
    inStock: true,
    rating: 4.7,
    reviews: 180
  },
  {
    id: 7,
    title: "کرم پودر مای مدل Velvet Makeup شماره 202",
    price: 150000,
    image: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=600&auto=format&fit=crop",
    category: "Makeup",
    brand: "My",
    inStock: true,
    rating: 4.0,
    reviews: 95
  },
  {
    id: 8,
    title: "ماسک موی داخل حمام پنتن مدل Pro-V",
    price: 320000,
    originalPrice: 400000,
    discount: 20,
    image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?q=80&w=600&auto=format&fit=crop",
    category: "Hair",
    brand: "Pantene",
    inStock: true,
    rating: 4.8,
    reviews: 410
  },
  {
    id: 9,
    title: "کرم مرطوب کننده کامان مدل Oil Free",
    price: 110000,
    image: "https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?q=80&w=600&auto=format&fit=crop",
    category: "Skin",
    brand: "Comeon",
    inStock: true,
    rating: 4.3,
    reviews: 150
  },
  {
    id: 10,
    title: "خط چشم ماژیکی شون مدل Fabulous",
    price: 95000,
    image: "https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=600&auto=format&fit=crop",
    category: "Makeup",
    brand: "Schon",
    inStock: true,
    rating: 4.1,
    reviews: 80
  },
  {
    id: 11,
    title: "تونر پاک کننده صورت ویتالیر مدل Vitamin C",
    price: 175000,
    originalPrice: 210000,
    discount: 17,
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=600&auto=format&fit=crop",
    category: "Skin",
    brand: "Vitalayer",
    inStock: true,
    rating: 4.5,
    reviews: 130
  },
  {
    id: 12,
    title: "روغن آرگان مراکش مدل Extra Penetrating",
    price: 550000,
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?q=80&w=600&auto=format&fit=crop",
    category: "Hair",
    brand: "OGX",
    inStock: true,
    rating: 4.7,
    reviews: 280
  },
  {
    id: 13,
    title: "بادی اسپلش ویکتوریا سکرت مدل Love Spell",
    price: 680000,
    originalPrice: 850000,
    discount: 20,
    image: "https://images.unsplash.com/photo-1618331835717-801e976710b2?q=80&w=600&auto=format&fit=crop",
    category: "Hygiene",
    brand: "Victoria's Secret",
    inStock: true,
    rating: 4.9,
    reviews: 450
  },
  {
    id: 14,
    title: "مسواک برقی اورال بی مدل Vitality",
    price: 1200000,
    image: "https://images.unsplash.com/photo-1559599238-308793637427?q=80&w=600&auto=format&fit=crop",
    category: "Hygiene",
    brand: "Oral-B",
    inStock: true,
    rating: 4.6,
    reviews: 190
  },
  {
    id: 15,
    title: "پالت سایه چشم هدی بیوتی مدل Nude",
    price: 2100000,
    originalPrice: 2500000,
    discount: 16,
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=600&auto=format&fit=crop",
    category: "Makeup",
    brand: "Huda Beauty",
    inStock: false,
    rating: 4.9,
    reviews: 600
  }
];

export const categories: Category[] = [
  { id: 1, title: "مراقبت پوست", image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=200&auto=format&fit=crop" },
  { id: 2, title: "آرایشی", image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=200&auto=format&fit=crop" },
  { id: 3, title: "مراقبت مو", image: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?q=80&w=200&auto=format&fit=crop" },
  { id: 4, title: "بهداشت شخصی", image: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?q=80&w=200&auto=format&fit=crop" },
  { id: 5, title: "عطر و ادکلن", image: "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=200&auto=format&fit=crop" },
  { id: 6, title: "لوازم برقی", image: "https://images.unsplash.com/photo-1621607512214-68297f31358a?q=80&w=200&auto=format&fit=crop" }
];

export const brands = [
  { id: 1, name: "Cinere", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/No_image_available.svg/200px-No_image_available.svg.png" }, // Placeholder
  { id: 2, name: "Inlay", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/No_image_available.svg/200px-No_image_available.svg.png" },
  { id: 3, name: "L'Oreal", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/No_image_available.svg/200px-No_image_available.svg.png" },
  { id: 4, name: "Neutrogena", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/No_image_available.svg/200px-No_image_available.svg.png" },
  { id: 5, name: "Schon", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/No_image_available.svg/200px-No_image_available.svg.png" },
  { id: 6, name: "My", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/No_image_available.svg/200px-No_image_available.svg.png" },
];
