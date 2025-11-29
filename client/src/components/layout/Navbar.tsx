import React from "react";
import { Link } from "wouter";
import { Search, ShoppingCart, User, Menu, Phone, MapPin, Download, Heart, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

export function Navbar() {
  return (
    <header className="w-full flex flex-col font-sans">
      {/* Top Bar */}
      <div className="bg-gray-100 border-b border-gray-200 text-xs text-gray-600 py-2 hidden md:block">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex gap-6">
            <Link href="#" className="hover:text-primary transition-colors flex items-center gap-1">
              <Phone size={14} /> پشتیبانی
            </Link>
            <Link href="#" className="hover:text-primary transition-colors flex items-center gap-1">
              <MapPin size={14} /> پیگیری سفارش
            </Link>
          </div>
          <Link href="#" className="hover:text-primary transition-colors flex items-center gap-1 font-medium">
            <Download size={14} /> دانلود اپلیکیشن درمارخ
          </Link>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-white py-4 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <h1 className="text-3xl font-bold text-primary tracking-tighter">درمارُخ</h1>
          </Link>

          {/* Search Bar - Large & Prominent */}
          <div className="flex-1 max-w-2xl hidden md:flex relative">
            <div className="relative w-full">
              <Input 
                type="text" 
                placeholder="جستجو در بین ۲۰,۰۰۰ کالای آرایشی و بهداشتی..." 
                className="w-full pl-12 pr-4 py-6 bg-gray-100 border-none rounded-lg focus-visible:ring-primary/20"
              />
              <Button 
                size="icon" 
                className="absolute left-1 top-1/2 -translate-y-1/2 bg-primary hover:bg-primary/90 text-white rounded-md h-10 w-10"
              >
                <Search size={20} />
              </Button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <Heart className="text-gray-600" />
            </Button>
            
            <Button variant="outline" className="hidden md:flex gap-2 border-gray-200 hover:bg-gray-50 hover:text-primary">
              <User size={18} />
              <span>ورود / ثبت نام</span>
            </Button>

            <Button className="relative bg-primary hover:bg-primary/90 text-white gap-2 px-4">
              <ShoppingCart size={18} />
              <span className="hidden md:inline">سبد خرید</span>
              <span className="absolute -top-2 -right-2 bg-secondary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-white">
                3
              </span>
            </Button>
          </div>
        </div>

        {/* Mobile Search (Visible only on mobile) */}
        <div className="container mx-auto px-4 mt-3 md:hidden">
          <div className="relative w-full">
            <Input 
              type="text" 
              placeholder="جستجو..." 
              className="w-full pl-10 pr-4 py-2 bg-gray-100 border-none rounded-lg"
            />
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>
        </div>
      </div>

      {/* Mega Menu / Categories Bar */}
      <div className="border-b border-gray-200 bg-white hidden md:block">
        <div className="container mx-auto px-4">
          <NavigationMenu dir="rtl">
            <NavigationMenuList className="gap-6">
              <NavigationMenuItem>
                <NavigationMenuTrigger className="font-bold text-gray-800 hover:text-primary text-base">
                  <Menu size={18} className="ml-2" />
                  دسته بندی کالاها
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid w-[600px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[800px] bg-white shadow-xl rounded-b-xl">
                    <div className="row-span-3">
                      <div className="flex items-center gap-2 mb-4 text-primary font-bold border-b pb-2">
                        <span className="w-1 h-6 bg-primary rounded-full"></span>
                        آرایشی و گریم
                      </div>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li className="hover:text-primary cursor-pointer">آرایش صورت</li>
                        <li className="hover:text-primary cursor-pointer">آرایش چشم و ابرو</li>
                        <li className="hover:text-primary cursor-pointer">آرایش لب</li>
                        <li className="hover:text-primary cursor-pointer">ابزار آرایشی</li>
                        <li className="hover:text-primary cursor-pointer">پاک کننده آرایش</li>
                      </ul>
                    </div>
                    <div className="row-span-3">
                       <div className="flex items-center gap-2 mb-4 text-secondary font-bold border-b pb-2">
                        <span className="w-1 h-6 bg-secondary rounded-full"></span>
                        مراقبت پوست
                      </div>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li className="hover:text-secondary cursor-pointer">کرم مرطوب کننده</li>
                        <li className="hover:text-secondary cursor-pointer">ضد آفتاب</li>
                        <li className="hover:text-secondary cursor-pointer">ضد چروک</li>
                        <li className="hover:text-secondary cursor-pointer">لایه بردار</li>
                        <li className="hover:text-secondary cursor-pointer">ماسک صورت</li>
                      </ul>
                    </div>
                    <div className="col-span-2 mt-4 p-4 bg-gray-50 rounded-lg flex items-center justify-between">
                      <div>
                         <h4 className="font-bold text-gray-800 mb-1">پیشنهاد ویژه امروز</h4>
                         <p className="text-xs text-gray-500">تخفیف تا ۵۰٪ روی محصولات لافارر</p>
                      </div>
                      <Button size="sm" variant="outline" className="text-xs">مشاهده همه</Button>
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>
              
              <NavigationMenuItem>
                <Link href="#" className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50">
                  برندها
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="#" className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50">
                  مجله زیبایی
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="#" className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:text-destructive focus:outline-none">
                  فروش ویژه 🔥
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      </div>
    </header>
  );
}
