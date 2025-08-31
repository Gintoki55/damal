import React from "react";

import { 
  Building2,
  GraduationCap,
  Utensils,
  Stethoscope,
} from 'lucide-react';
import Image from "next/image";
// مثال بيانات المشاريع
 const projects = [
    {
      id: 1,
      title: 'مشروع إفطار صائم',
      description: 'توفير وجبات إفطار مجانية للصائمين في شهر رمضان المبارك',
      raised: 75000,
      target: 100000,
      image: '/images/s1.jpg',
      category: 'طعام',
      icon: <Utensils className="w-5 h-5" />,
      color: 'bg-orange-500'
    },
    {
      id: 2,
      title: 'كفالة الأيتام',
      description: 'كفالة شاملة للأطفال الأيتام تشمل التعليم والرعاية الصحية والسكن',
      raised: 150000,
      target: 200000,
      image: '/images/s17.jpg',
      category: 'تعليم',
      icon: <GraduationCap className="w-5 h-5" />,
      color: 'bg-blue-500'
    },
    {
      id: 3,
      title: 'بناء مسجد النور',
      description: 'بناء مسجد حديث يتسع لـ 200 مصلي مع مرافق تعليمية وخدمية',
      raised: 800000,
      target: 1200000,
      image: '/images/s16.jpg',
      category: 'إنشاءات',
      icon: <Building2 className="w-5 h-5" />,
      color: 'bg-green-600'
    },
    {
      id: 4,
      title: 'العيادة المتنقلة',
      description: 'خدمات طبية مجانية للمناطق النائية والمحتاجة',
      raised: 45000,
      target: 80000,
      image: '/images/s18.jpg',
      category: 'صحة',
      icon: <Stethoscope className="w-5 h-5" />,
      color: 'bg-red-500'
    }
  ];

function Project() {
  return (
    <section
      id="projects"
      className="py-20 bg-gradient-to-br from-slate-50 to-slate-100"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* العنوان */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              مشاريعنا الحالية
            </h2>
            <p className="text-xl text-slate-600">
              اكتشف المشاريع التي نعمل عليها وساهم في صنع الفرق
            </p>
          </div>

          {/* مشاريع */}
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 group bg-white"
              >
                {/* صورة المشروع */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    loading="lazy"
                    src={project.image}
                    alt={project.title}
                    fill
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4 px-2 py-1 rounded bg-opacity-80 bg-black text-white flex items-center gap-1 text-sm">
                    <span>{project.icon}</span>
                    <span>{project.category}</span>
                  </div>
                </div>

                {/* محتوى المشروع */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* تقدم المشروع */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-600">المبلغ المحصل</span>
                      <span className="font-semibold text-slate-900">
                        {project.raised.toLocaleString()} ريال
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-green-600 h-2"
                        style={{
                          width: `${(project.raised / project.target) * 100}%`,
                        }}
                      ></div>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-600">الهدف</span>
                      <span className="font-semibold text-green-600">
                        {project.target.toLocaleString()} ريال
                      </span>
                    </div>
                  </div>

                  {/* زر التبرع */}
                  <button className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded flex justify-center items-center gap-2">
                    ❤️
                    تبرع للمشروع
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Project;
