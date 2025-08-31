import React from "react";
import { Button } from "./ui/button"; // زر (اللي عدلناه سابقاً)
import { Heart, Users, Gift, HandHeart, HelpingHand } from "lucide-react"; // أيقونات

// بيانات الإحصائيات
const stats = [
  { icon: <Heart className="w-6 h-6" />, value: "500+", label: "مستفيد" },
  { icon: <Users className="w-6 h-6" />, value: "120+", label: "متطوع" },
  { icon: <Gift className="w-6 h-6" />, value: "50+", label: "مشروع خيري" },
  { icon: <HandHeart className="w-6 h-6" />, value: "1000+", label: "تبرع" },
];

function Hero() {
  return (
    <section
      id="home"
      className="relative py-20 bg-gradient-to-r from-green-600 via-green-700 to-green-800 text-white overflow-hidden"
    >
      {/* طبقة شفافة فوق الخلفية */}
      <div className="absolute inset-0 bg-black/20"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* العنوان */}
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            معًا نبني مستقبلاً
            <span className="text-yellow-300"> أفضل</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-green-100 leading-relaxed">
            جمعية الخير تعمل على تقديم المساعدة للمحتاجين وبناء مجتمع متضامن
            من خلال مشاريع خيرية متنوعة
          </p>

          {/* الأزرار */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button className="bg-yellow-500 hover:bg-yellow-600 text-slate-900 font-bold flex items-center gap-2 px-6 py-3 text-lg">
              <Heart className="w-5 h-5" />
              تبرع الآن
            </Button>
            <Button className="border border-white text-white hover:bg-white hover:text-green-700 flex items-center gap-2 px-6 py-3 text-lg bg-transparent">
              <Users className="w-5 h-5" />
              انضم كمتطوع
            </Button>
          </div>

          {/* الإحصائيات */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20"
              >
                <div className="flex items-center justify-center mb-2 text-yellow-300">
                  {stat.icon}
                </div>
                <div className="text-2xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-green-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
