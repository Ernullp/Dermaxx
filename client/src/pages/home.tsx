import React from "react";
import { Link } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { ProductCard } from "@/components/ui/product-card";
import { products, categories, brands } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ChevronLeft, ChevronRight, Clock, Zap, Truck, ShieldCheck, RefreshCcw } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

export default function Home() {
  const featuredProducts = products.filter(p => p.discount && p.inStock);
  const bestSellers = products.slice(0, 6);
  const newArrivals = products.slice(6, 12);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 h-auto lg:h-[400px]">
          
          {/* Main Slider (Right Side in RTL) */}
          <div className="lg:col-span-8 h-full rounded-2xl overflow-hidden shadow-sm relative group">
            <Carousel 
              plugins={[
                Autoplay({
                  delay: 4000,
                }),
              ]}
              className="w-full h-full"
            >
              <CarouselContent className="h-full ml-0">
                <CarouselItem className="h-[250px] lg:h-[400px] pl-0">
                  <div className="w-full h-full relative bg-gray-200">
                    <img 
                      src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=1200&auto=format&fit=crop" 
                      alt="Beauty Banner 1" 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent flex flex-col justify-center pr-12 text-white">
                      <h2 className="text-3xl lg:text-5xl font-bold mb-4">جشنواره زیبایی تابستانه</h2>
                      <p className="text-lg mb-6 opacity-90">تا ۵۰٪ تخفیف روی محصولات مراقبت پوست</p>
                      <Button className="w-fit bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg">خرید کنید</Button>
                    </div>
                  </div>
                </CarouselItem>
                <CarouselItem className="h-[250px] lg:h-[400px] pl-0">
                  <div className="w-full h-full relative bg-gray-200">
                    <img 
                      src="https://images.unsplash.com/photo-1596462502278-27bfdd403348?q=80&w=1200&auto=format&fit=crop" 
                      alt="Beauty Banner 2" 
                      className="w-full h-full object-cover"
                    />
                     <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent flex flex-col justify-center pr-12 text-white">
                      <h2 className="text-3xl lg:text-5xl font-bold mb-4">محصولات جدید لورآل</h2>
                      <p className="text-lg mb-6 opacity-90">جدیدترین تکنولوژی برای موهای شما</p>
                      <Button className="w-fit bg-secondary hover:bg-secondary/90 text-white px-8 py-6 text-lg">مشاهده محصولات</Button>
                    </div>
                  </div>
                </CarouselItem>
              </CarouselContent>
              <CarouselPrevious className="left-4 right-auto bg-white/20 border-none hover:bg-white/40 text-white" />
              <CarouselNext className="right-4 left-auto bg-white/20 border-none hover:bg-white/40 text-white" />
            </Carousel>
          </div>

          {/* Side Banners (Left Side in RTL) */}
          <div className="lg:col-span-4 flex flex-col gap-4 h-full hidden lg:flex">
            <div className="flex-1 rounded-2xl overflow-hidden relative group cursor-pointer">
               <img 
                src="https://images.unsplash.com/photo-1571781926291-28b468d0d1bf?q=80&w=600&auto=format&fit=crop" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                alt="Small Banner 1"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-end p-6">
                <span className="text-white font-bold text-xl">پک های هدیه</span>
              </div>
            </div>
            <div className="flex-1 rounded-2xl overflow-hidden relative group cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1627384113743-6bd5a479fffd?q=80&w=600&auto=format&fit=crop" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                alt="Small Banner 2"
              />
               <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-end p-6">
                <span className="text-white font-bold text-xl">عطرهای اورجینال</span>
              </div>
            </div>
          </div>
        </div>

        {/* Story Section */}
        <div className="mt-8 flex gap-6 overflow-x-auto pb-4 no-scrollbar">
          {['فروش ویژه', 'تازه ها', 'مراقبت پوست', 'مو و بدن', 'آرایشی', 'برندها', 'تخفیف ها'].map((story, idx) => (
            <div key={idx} className="flex flex-col items-center gap-2 min-w-[70px] cursor-pointer group">
              <div className="w-16 h-16 rounded-full p-[2px] bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 group-hover:scale-105 transition-transform">
                <div className="w-full h-full rounded-full bg-white border-2 border-white overflow-hidden">
                   <img src={`https://picsum.photos/seed/${idx+20}/100`} className="w-full h-full object-cover" alt={story} />
                </div>
              </div>
              <span className="text-xs font-medium text-gray-700">{story}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 mb-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-white border border-gray-100 rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-3 justify-center text-gray-600">
            <Truck className="text-primary" size={24} />
            <div className="flex flex-col">
              <span className="text-sm font-bold text-gray-800">ارسال سریع</span>
              <span className="text-xs">تحویل به موقع کالا</span>
            </div>
          </div>
           <div className="flex items-center gap-3 justify-center text-gray-600">
            <ShieldCheck className="text-primary" size={24} />
            <div className="flex flex-col">
              <span className="text-sm font-bold text-gray-800">ضمانت اصالت</span>
              <span className="text-xs">تضمین اورجینال بودن</span>
            </div>
          </div>
           <div className="flex items-center gap-3 justify-center text-gray-600">
            <RefreshCcw className="text-primary" size={24} />
            <div className="flex flex-col">
              <span className="text-sm font-bold text-gray-800">۷ روز ضمانت</span>
              <span className="text-xs">بازگشت کالا</span>
            </div>
          </div>
           <div className="flex items-center gap-3 justify-center text-gray-600">
            <Zap className="text-primary" size={24} />
            <div className="flex flex-col">
              <span className="text-sm font-bold text-gray-800">بهترین قیمت</span>
              <span className="text-xs">تضمین قیمت مناسب</span>
            </div>
          </div>
        </div>
      </section>

      {/* Special Offers Section (Red Background) */}
      <section className="bg-destructive py-8 mb-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Left Side: Title & Timer */}
            <div className="md:w-1/5 flex flex-col items-center justify-center text-white gap-4 text-center">
              <div className="w-24 h-24">
                <img src="https://cdn-icons-png.flaticon.com/512/3659/3659898.png" alt="Box" className="w-full h-full object-contain drop-shadow-lg invert brightness-0" />
              </div>
              <h2 className="text-2xl font-bold">پیشنهاد<br/>شگفت‌انگیز</h2>
              <div className="flex gap-2 text-gray-800 font-mono text-lg font-bold bg-white px-4 py-2 rounded-full">
                <span>05</span>:<span>42</span>:<span>18</span>
              </div>
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-destructive mt-4 bg-transparent">مشاهده همه</Button>
            </div>

            {/* Right Side: Carousel */}
            <div className="md:w-4/5 overflow-hidden">
               <Carousel 
                 className="w-full"
                 opts={{
                   align: "start",
                   direction: "rtl"
                 }}
               >
                <CarouselContent className="-ml-4">
                  {featuredProducts.map((product) => (
                    <CarouselItem key={product.id} className="pl-4 basis-1/2 md:basis-1/3 lg:basis-1/4">
                      <ProductCard product={product} featured />
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="left-0 bg-white/80 text-gray-800 border-none" />
                <CarouselNext className="right-0 bg-white/80 text-gray-800 border-none" />
              </Carousel>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="container mx-auto px-4 mb-16">
        <h3 className="text-2xl font-bold text-center mb-8 text-gray-800">دسته بندی های محبوب</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <Link key={cat.id} href={`/products/${cat.id}`}>
              <div className="flex flex-col items-center gap-3 group cursor-pointer">
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-gray-100 group-hover:border-primary transition-colors shadow-md">
                  <img src={cat.image} alt={cat.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <span className="font-medium text-gray-700 group-hover:text-primary transition-colors">{cat.title}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Banner Strip */}
      <section className="container mx-auto px-4 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
           <div className="h-[180px] rounded-xl overflow-hidden relative">
             <img src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover" alt="Banner" />
              <div className="absolute inset-0 bg-gradient-to-r from-secondary/80 to-transparent flex items-center pr-8">
                <div className="text-white">
                   <h3 className="text-2xl font-bold mb-2">روتین پوستی</h3>
                   <p className="mb-4">مجموعه کامل مراقبت از پوست</p>
                   <Button size="sm" className="bg-white text-secondary hover:bg-gray-100">مشاهده</Button>
                </div>
              </div>
           </div>
           <div className="h-[180px] rounded-xl overflow-hidden relative">
             <img src="https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover" alt="Banner" />
             <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-transparent flex items-center pr-8">
                <div className="text-white">
                   <h3 className="text-2xl font-bold mb-2">لوازم آرایشی</h3>
                   <p className="mb-4">جدیدترین های دنیای زیبایی</p>
                   <Button size="sm" className="bg-white text-primary hover:bg-gray-100">مشاهده</Button>
                </div>
              </div>
           </div>
        </div>
      </section>

      {/* Best Sellers Row */}
      <section className="container mx-auto px-4 mb-16">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-gray-800 border-r-4 border-primary pr-3">پرفروش‌ترین کالاها</h3>
          <Link href="#" className="text-primary flex items-center gap-1 hover:gap-2 transition-all text-sm font-medium">
            مشاهده همه <ArrowLeft size={16} />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {bestSellers.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

       {/* New Arrivals Row */}
       <section className="container mx-auto px-4 mb-16 bg-gray-50 py-12 rounded-2xl">
        <div className="flex justify-between items-center mb-6 px-4">
          <h3 className="text-2xl font-bold text-gray-800 border-r-4 border-secondary pr-3">جدیدترین محصولات</h3>
           <Link href="#" className="text-secondary flex items-center gap-1 hover:gap-2 transition-all text-sm font-medium">
            مشاهده همه <ArrowLeft size={16} />
          </Link>
        </div>
        
        <Carousel className="w-full" opts={{ align: "start", direction: "rtl" }}>
           <CarouselContent className="-ml-4 p-4">
              {newArrivals.map(product => (
                <CarouselItem key={product.id} className="pl-4 basis-1/2 md:basis-1/3 lg:basis-1/5">
                  <ProductCard product={product} />
                </CarouselItem>
              ))}
           </CarouselContent>
           <CarouselPrevious className="left-0" />
           <CarouselNext className="right-0" />
        </Carousel>
      </section>

      {/* Brands Slider */}
      <section className="container mx-auto px-4 mb-20">
        <h3 className="text-xl font-bold text-center mb-8 text-gray-500">برندهای محبوب درمارخ</h3>
        <div className="flex flex-wrap justify-center gap-8 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
          {brands.map((brand) => (
             <div key={brand.id} className="w-32 h-20 border rounded-lg flex items-center justify-center p-4 bg-white hover:shadow-md transition-shadow">
                <span className="font-bold text-xl text-gray-400">{brand.name}</span>
             </div>
          ))}
        </div>
      </section>

    </Layout>
  );
}
