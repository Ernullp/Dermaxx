import React from "react";
import { Facebook, Instagram, Linkedin, Send, Twitter, Phone, Mail, MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8 font-sans mt-20">
      <div className="container mx-auto px-4">
        {/* Top Section: Info & Newsletter */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12 border-b border-gray-800 pb-12">
          <div className="md:col-span-1">
            <h2 className="text-2xl font-bold text-primary mb-4">درمارُخ</h2>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              فروشگاه اینترنتی درمارخ، با هدف ارائه بهترین محصولات آرایشی و بهداشتی از برندهای معتبر جهانی و ایرانی. اصالت کالا و رضایت مشتری اولویت ماست.
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors cursor-pointer">
                <Instagram size={20} />
              </div>
              <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-500 transition-colors cursor-pointer">
                <Twitter size={20} />
              </div>
              <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-700 transition-colors cursor-pointer">
                <Linkedin size={20} />
              </div>
              <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-400 transition-colors cursor-pointer">
                <Send size={20} />
              </div>
            </div>
          </div>

          <div className="md:col-span-2 grid grid-cols-2 gap-4">
            <div>
              <h3 className="text-lg font-bold mb-4">دسترسی سریع</h3>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="hover:text-white cursor-pointer transition-colors">درباره ما</li>
                <li className="hover:text-white cursor-pointer transition-colors">تماس با ما</li>
                <li className="hover:text-white cursor-pointer transition-colors">فرصت‌های شغلی</li>
                <li className="hover:text-white cursor-pointer transition-colors">حریم خصوصی</li>
                <li className="hover:text-white cursor-pointer transition-colors">شرایط بازگشت کالا</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-4">راهنمای خرید</h3>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="hover:text-white cursor-pointer transition-colors">نحوه ثبت سفارش</li>
                <li className="hover:text-white cursor-pointer transition-colors">رویه ارسال سفارش</li>
                <li className="hover:text-white cursor-pointer transition-colors">شیوه های پرداخت</li>
                <li className="hover:text-white cursor-pointer transition-colors">پاسخ به پرسش‌های متداول</li>
              </ul>
            </div>
          </div>

          <div className="md:col-span-1">
            <h3 className="text-lg font-bold mb-4">خبرنامه</h3>
            <p className="text-gray-400 text-sm mb-4">
              با عضویت در خبرنامه از آخرین تخفیف‌ها و جشنواره‌ها باخبر شوید.
            </p>
            <div className="flex gap-2 mb-6">
              <Input 
                placeholder="ایمیل خود را وارد کنید" 
                className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500 focus-visible:ring-primary"
              />
              <Button className="bg-primary hover:bg-primary/90 text-white">ثبت</Button>
            </div>
            <div className="flex gap-2">
              <div className="bg-white p-2 rounded-lg w-16 h-16 flex items-center justify-center">
                 <span className="text-xs text-black font-bold text-center">Enamad</span>
              </div>
               <div className="bg-white p-2 rounded-lg w-16 h-16 flex items-center justify-center">
                 <span className="text-xs text-black font-bold text-center">Samandehi</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-4 text-xs text-gray-500">
          <div className="flex flex-col md:flex-row gap-4 md:gap-8 mb-4 md:mb-0">
            <span className="flex items-center gap-2"><Phone size={14} /> ۰۲۱-۱۲۳۴۵۶۷۸</span>
            <span className="flex items-center gap-2"><Mail size={14} /> info@dermarokh.com</span>
            <span className="flex items-center gap-2"><MapPin size={14} /> تهران، خیابان ولیعصر، کوچه مهر</span>
          </div>
          <p>کليه حقوق اين سايت متعلق به فروشگاه آنلاین درمارخ می‌باشد.</p>
        </div>
      </div>
    </footer>
  );
}
