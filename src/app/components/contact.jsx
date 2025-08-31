import React from "react";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/texrarea";
import { Button } from "./ui/button";

function Contact() {
  return (
    <section
      id="contact"
      className="py-20 bg-gradient-to-br from-slate-800 to-slate-900 text-white"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Title */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">تواصل معنا</h2>
            <p className="text-xl text-slate-300">
              نحن هنا لنجيب على استفساراتكم ونستقبل اقتراحاتكم
            </p>
          </div>

          {/* Info Cards */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="bg-slate-700 border-slate-600 text-center">
              <CardContent className="p-6">
                <Phone className="w-8 h-8 text-green-400 mx-auto my-4" />
                <h3 className="text-lg font-semibold mb-2">الهاتف</h3>
                <p className="text-slate-300">+966 11 123 4567</p>
                <p className="text-slate-300">+966 11 765 4321</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-700 border-slate-600 text-center">
              <CardContent className="p-6">
                <Mail className="w-8 h-8 text-green-400 mx-auto my-4" />
                <h3 className="text-lg font-semibold mb-2">البريد الإلكتروني</h3>
                <p className="text-slate-300">info@charity.org</p>
                <p className="text-slate-300">support@charity.org</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-700 border-slate-600 text-center">
              <CardContent className="p-6">
                <MapPin className="w-8 h-8 text-green-400 mx-auto my-4" />
                <h3 className="text-lg font-semibold mb-2">العنوان</h3>
                <p className="text-slate-300">الصومال</p>
                <p className="text-slate-300">الجمهورية الفيدرالية الصومالية – عرمو – منطقة بوصاصو – ولاية بنت لاند – </p>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="bg-slate-700 border-slate-600 p-8">
            <CardContent >
              <div className="grid md:grid-cols-2 gap-6">
                <Input
                  type="text"
                  placeholder="الاسم الكامل"
                  className="bg-slate-800 border-slate-600 text-black placeholder:text-slate-400 text-right"
                />
                <Input
                  type="email"
                  placeholder="البريد الإلكتروني"
                  className="bg-slate-800 border-slate-600 text-black placeholder:text-slate-400 text-right"
                />
              </div>

              <Input
                type="text"
                placeholder="موضوع الرسالة"
                className="bg-slate-800 border-slate-600 text-black placeholder:text-slate-400 mt-6 text-right"
              />

              <Textarea
                placeholder="نص الرسالة"
                rows={5}
                className="bg-slate-800 border-slate-600 text-black placeholder:text-slate-400 mt-6 resize-none text-right"
              />

              <Button className="bg-green-600 hover:bg-green-700 mt-6 text-black">
                إرسال الرسالة
                <ArrowRight className="w-4 h-4 mr-2" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

export default Contact;
