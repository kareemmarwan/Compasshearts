
import { WhatsAppButton } from "./WhatsAppButton";
import { Facebook, Twitter, Instagram, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer dir="rtl" className="pt-20 pb-10 bg-secondary">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 mb-16 md:grid-cols-2 lg:grid-cols-4">

          {/* شعار ومقدمة */}
          <div className="col-span-1 text-right lg:col-span-2">
            <h3 className="mb-6 text-2xl font-bold font-display text-primary">
              كتاب <span className="text-accent">بوصلة القلوب</span>
            </h3>
            <p className="max-w-md mb-8 leading-relaxed text-muted-foreground">
              دليلك الإرشادي لتحسين علاقاتك وفهم مشاعرك والتواصل بوعي. يقدم الكتاب استراتيجيات عملية للتعامل مع التحديات العاطفية والاجتماعية خطوة بخطوة، لتعيش حياة متوازنة وسعيدة.
            </p>
            
            <div className="flex flex-row gap-4">
              <a
                href="#"
                className="flex items-center justify-center w-10 h-10 transition-colors bg-white border rounded-full border-border text-muted-foreground hover:text-primary hover:border-primary"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="flex items-center justify-center w-10 h-10 transition-colors bg-white border rounded-full border-border text-muted-foreground hover:text-primary hover:border-primary"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="flex items-center justify-center w-10 h-10 transition-colors bg-white border rounded-full border-border text-muted-foreground hover:text-primary hover:border-primary"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* روابط سريعة */}
          <div className="text-right">
            <h4 className="mb-6 font-bold text-primary" style={{ fontFamily: 'Cairo, sans-serif' }}>روابط سريعة</h4>
            <ul className="space-y-4">
              <li><a href="#hero" className="transition-colors text-muted-foreground hover:text-primary">الصفحة الرئيسية</a></li>
              <li><a href="#features" className="transition-colors text-muted-foreground hover:text-primary">الفصول</a></li>
              <li><a href="#testimonials" className="transition-colors text-muted-foreground hover:text-primary">آراء القراء</a></li>
              <li><a href="#faq" className="transition-colors text-muted-foreground hover:text-primary">الأسئلة الشائعة</a></li>
              <li><a href="#" className="transition-colors text-muted-foreground hover:text-primary">سياسة الخصوصية</a></li>
            </ul>
          </div>

          {/* احصل على الكتاب */}
          <div className="text-right">
            <h4 className="mb-6 font-bold text-primary" style={{ fontFamily: 'Cairo, sans-serif' }}>احصل على الكتاب</h4>
            <p className="mb-4 text-sm text-muted-foreground">ابدأ رحلتك نحو فهم ذاتك وتحسين علاقاتك الآن</p>
            <WhatsAppButton location="footer" variant="outline" className="w-full" />
          </div>
        </div>

        {/* تذييل أسفل الصفحة */}
        <div className="flex flex-col items-center justify-between pt-8 text-sm text-right border-t border-primary/10 text-muted-foreground">
          <p>© 2026 كتاب بوصلة القلوب. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}
