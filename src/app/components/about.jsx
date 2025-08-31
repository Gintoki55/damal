import React from "react";
import { CheckCircle, Heart, Users, Gift, HandHeart } from "lucide-react"; 
import { Card, CardContent } from "./ui/card";
import Image from "next/image";

// بيانات الخدمات
const services = [
  {
    icon: <Heart className="w-8 h-8 text-green-600" />,
    title: "التنمية المستدامة",
    description: "تنفيذ مشاريع خيرية وتنموية تحقق الاستدامة وتلبي احتياجات المجتمع.",
    color: "text-green-600",
  },
  {
    icon: <Users className="w-8 h-8 text-blue-600" />,
    title: "تمكين المجتمع",
    description: "رفع كفاءة الأفراد عبر التدريب، وتنمية القدرات البشرية والمهنية.",
    color: "text-blue-600",
  },
  {
    icon: <Gift className="w-8 h-8 text-yellow-600" />,
    title: "المشاريع المجتمعية",
    description: "الإسهام في كافة القطاعات الاجتماعية والثقافية بما يعزز التكافل.",
    color: "text-yellow-600",
  },
  {
    icon: <HandHeart className="w-8 h-8 text-red-600" />,
    title: "المسؤولية الإنسانية",
    description: "تقديم الدعم والرعاية للأفراد والأسر الأكثر حاجة في المجتمع.",
    color: "text-red-600",
  },
];

function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* العنوان */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              من نحن
            </h2>
            <p className="text-xl text-slate-600 leading-relaxed">
              مؤسسة عمل للرعاية والتنمية – منظمة غير حكومية مستقلة، تأسست في 20 نوفمبر 2022، 
              تهدف إلى خدمة المجتمع، وتقديم خدمات نوعية في المجالات الإنسانية والتنموية.
            </p>
          </div>

          {/* رسالتنا + صورة */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6">
                رسالتنا
              </h3>
              <p className="text-lg text-slate-700 leading-relaxed mb-6">
                نسعى إلى تقديم الخدمات الإنسانية والتنموية، ونشر ثقافة التكافل الاجتماعي،
                عبر مشاريع نوعية تساهم في بناء مجتمع أكثر فاعلية بما يتماشى مع الأولويات الوطنية 
                والاحتياجات المجتمعية.
              </p>

              <div className="space-y-4">
                <div className="flex items-start space-x-reverse space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-slate-900">
                      المصداقية والشفافية
                    </h4>
                    <p className="text-slate-600">
                      نلتزم بمعايير عالية من الشفافية والمصداقية في جميع أعمالنا.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-reverse space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-slate-900">
                      العدالة والمساواة
                    </h4>
                    <p className="text-slate-600">
                      نؤمن بحق كل مواطن صومالي في حياة كريمة دون تمييز.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-reverse space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-slate-900">
                      الابتكار والإبداع
                    </h4>
                    <p className="text-slate-600">
                      نعمل على إيجاد حلول مبتكرة وفعالة لتحقيق أهدافنا التنموية.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/s4.jpg"
                  alt="عمل خيري"
                  fill
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-yellow-400 rounded-xl p-4 shadow-lg">
                <div className="text-2xl font-bold text-slate-900">+3</div>
                <div className="text-sm text-slate-700">سنوات خدمة</div>
              </div>
            </div>
          </div>

          {/* الخدمات */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Card
                key={index}
                className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 py-6"
              >
                <CardContent className="p-6 text-center">
                  <div
                    className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 mb-4  ${service.color}`}
                  >
                    {service.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
