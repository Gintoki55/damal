import React from "react";
import { Phone, Mail, Facebook, Instagram, Twitter } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-gray-300 text-black py-12 border-t border-gray-400">
      <div className="container mx-auto px-2">
        <div className="flex flex-wrap md:flex-nowrap gap-8">
          {/* القسم الأول: الشعار والعنوان والأيقونات */}
          <div className="flex-1 min-w-[250px] flex flex-col items-start">
            <div className="flex items-center gap-3 mb-4">
              <a href="/" className="flex items-center">
                <img
                  src="/images/damal.png"
                  alt="Logo"
                  className="h-22 w-auto object-contain transition-transform duration-150 active:scale-95 cursor-pointer"
                />
              </a>
              <h1 className="hidden lg:block text-lg xl:text-2xl font-sans text-black">
                مؤسسة دمل للرعاية والتنمية
              </h1>
            </div>
            <p className="text-black leading-relaxed mb-4">
              مؤسسة أهلية غير ربحية تسعى لبناء مجتمع متضامن ومتكافل من خلال
              تقديم الدعم الإنساني وتنفيذ مشاريع تنموية مستدامة تُحسن جودة الحياة.
            </p>

            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-gray-400 hover:bg-gray-500 rounded-full flex items-center justify-center transition-colors"
              >
                <Facebook className="w-5 h-5 text-black" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-400 hover:bg-gray-500 rounded-full flex items-center justify-center transition-colors"
              >
                <Instagram className="w-5 h-5 text-black" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-400 hover:bg-gray-500 rounded-full flex items-center justify-center transition-colors"
              >
                <Twitter className="w-5 h-5 text-black" />
              </a>
            </div>
          </div>

          {/* القسم الثاني: الروابط والخدمات ومعلومات التواصل */}
          <div className="flex-1 min-w-[400px] flex flex-wrap gap-8">
            {/* Quick Links */}
            <div className="flex-1 min-w-[120px]">
              <h4 className="text-lg font-semibold text-black mb-2">روابط سريعة</h4>
              <ul className="flex flex-col gap-1">
                <li>
                  <a href="#home" className="text-black hover:text-gray-700 transition-colors">
                    الرئيسية
                  </a>
                </li>
                <li>
                  <a href="#about" className="text-black hover:text-gray-700 transition-colors">
                    من نحن
                  </a>
                </li>
                <li>
                  <a href="#projects" className="text-black hover:text-gray-700 transition-colors">
                    المشاريع
                  </a>
                </li>
                <li>
                  <a href="#donate" className="text-black hover:text-gray-700 transition-colors">
                    تبرع
                  </a>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div className="flex-1 min-w-[180px]">
              <h4 className="text-lg font-semibold text-black mb-2">خدماتنا</h4>
              <ul className="flex flex-col gap-1">
                <li className="text-black">المساعدات الإنسانية</li>
                <li className="text-black">تمكين المجتمع</li>
                <li className="text-black">مشاريع خيرية مستدامة</li>
                <li className="text-black">رعاية الأيتام</li>
              </ul>
            </div>

            {/* Contact */}
            <div className="flex-1 min-w-[300px]">
              <h4 className="text-lg font-semibold text-black mb-2">تواصل معنا</h4>
              <div className="space-y-1">
                <p className="text-black flex items-center">
                  <Phone className="w-4 h-4 ml-2" />
                  +252 61 234 5678
                </p>
                <p className="text-black flex items-center">
                  <Mail className="w-4 h-4 ml-2" />
                  info@damal.org
                </p>
                <p className="text-black leading-relaxed">
                  الجمهورية الفيدرالية الصومالية – عرمو – منطقة بوصاصو – ولاية بنت لاند – الصومال
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-400 mt-8 pt-8 text-center">
          <p className="text-black">
            © 2025 مؤسسة دمل للرعاية والتنمية. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
