"use client";
import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

const projects = [
  { id: 1, title: "إفطار الصائم", image: "/images/s1.jpg" },//done
  { id: 2, title: "كفالة الأيتام", image: "/images/s2.jpg" },//done
  { id: 3, title: "كسوة العيد", image: "/images/s3.jpg" }, //done
  { id: 4, title: "تفريج كربة", image: "/images/s4.jpg" }, //done
  { id: 5, title: "توزيع المصاحف", image: "/images/s5.jpg" }, //done
  { id: 6, title: "سقيا الماء", image: "/images/s6.jpg" }, //done
  { id: 7, title: "صدقة عامة", image: "/images/s7.jpeg" },//done
  { id: 8, title: "حفر الآبار", image: "/images/s8.jpeg" },//done
  { id: 9, title: "توزيع الأضاحي على الفقراء", image: "/images/s9.jpg" }, //done
  { id: 10, title: "زكاة الفطر", image: "/images/s10.jpeg" }, //done
  { id: 11, title: "كفارة اليمين", image: "/images/s11.jpeg" },//done
  { id: 12, title: "علاج مريض", image: "/images/s12.jpg" },//done
  { id: 13, title: "كفالة سجين", image: "/images/s13.jpeg" },//done
  { id: 14, title: "توزيع سلات غذائية", image: "/images/s14.jpg" },//done
  { id: 15, title: "تيسير حج البدل", image: "/images/s15.jpg" },//done
  { id: 16, title: "بناء المساجد", image: "/images/s16.jpg" }, //done
];


export default function Donation() {
  const sliderRef = useRef(null);

  const scroll = (direction) => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({
        left: direction === "left" ? -300 : 300,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="py-16 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* السلايدر */}
        <div className="relative">
          {/* الأزرار */}
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/80 p-3 rounded-full shadow hover:bg-white z-10 cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6 text-gray-800" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/80 p-3 rounded-full shadow hover:bg-white z-10 cursor-pointer"
          >
            <ChevronRight className="w-6 h-6 text-gray-800" />
          </button>

          {/* الكروت - معكوسة */}
          <div
            ref={sliderRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth snap-x flex-row-reverse"
          >
            {[...projects].reverse().map((project) => (
              <div
                key={project.id}
                className="min-w-[200px] md:min-w-[250px] lg:min-w-[280px] snap-start"
              >
                <div className="relative rounded-xl overflow-hidden shadow-lg">
                  <Image
                  loading="lazy"
                    src={project.image}
                    alt={project.title}
                    width={500}  
                    height={300}  
                    className="w-full h-72 object-cover transform hover:scale-105 transition duration-500"
                  />
                  <div className="absolute bottom-0 w-full bg-black/50 text-white text-center py-3 text-lg font-bold">
                    {project.id}. {project.title}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* إخفاء السكول بار */}
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
