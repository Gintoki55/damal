"use client";
import React, { useState } from "react";
import { Heart, Menu, X } from "lucide-react"; // أيقونات
import { Button } from "./ui/button"; // زر من shadcn/ui

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50 border-b border-slate-200">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo + اسم الجمعية */}
          <div className="flex items-center gap-3">
            <a href="/" className="flex items-center">
              <img
                src="/images/damal.png"
                alt="Logo"
                className="h-16 w-auto object-contain transition-transform duration-150 active:scale-95 cursor-pointer"
              />
            </a>
            <h1 className="hidden lg:block text-lg xl:text-2xl font-sans text-gray-900">
              مؤسسة دمل للرعاية والتنمية
            </h1>
          </div>

          {/* روابط التنقل (لأجهزة الكمبيوتر) */}
          <nav className="hidden md:flex items-center  space-x-8">
            <a
              href="#home"
              className="text-slate-700 hover:text-green-600 font-medium transition-colors"
            >
              الرئيسية
            </a>
            <a
              href="#about"
              className="text-slate-700 hover:text-green-600 font-medium transition-colors"
            >
              من نحن
            </a>
            <a
              href="#projects"
              className="text-slate-700 hover:text-green-600 font-medium transition-colors"
            >
              المشاريع
            </a>
            <a
              href="#contact"
              className="text-slate-700 hover:text-green-600 font-medium transition-colors"
            >
              اتصل بنا
            </a>
          </nav>

          {/* زر التبرع (دائمًا ظاهر) */}
          <div className="flex items-center gap-2">
            <Button className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-2 px-4 py-2 rounded-lg">
              <Heart className="w-4 h-4" />
              تبرع الآن
            </Button>

            {/* زر القائمة (موبايل فقط) */}
            <button
              className="md:hidden p-2 rounded-md text-slate-700 hover:bg-slate-100"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* القائمة الجانبية (موبايل) */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 shadow-md">
          <nav className="flex flex-col space-y-4 p-4">
            <a
              href="#home"
              className="text-slate-700 hover:text-green-600 font-medium transition-colors"
              onClick={() => setIsOpen(false)}
            >
              الرئيسية
            </a>
            <a
              href="#about"
              className="text-slate-700 hover:text-green-600 font-medium transition-colors"
              onClick={() => setIsOpen(false)}
            >
              من نحن
            </a>
            <a
              href="#projects"
              className="text-slate-700 hover:text-green-600 font-medium transition-colors"
              onClick={() => setIsOpen(false)}
            >
              المشاريع
            </a>
            <a
              href="#contact"
              className="text-slate-700 hover:text-green-600 font-medium transition-colors"
              onClick={() => setIsOpen(false)}
            >
              اتصل بنا
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
