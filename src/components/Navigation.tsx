import { Link } from "wouter";
import { motion } from "framer-motion";

export function Navigation() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      dir="rtl" // ✅ اتجاه عربي
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 border-b bg-background/80 backdrop-blur-md border-border/50"
    >
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="flex flex-row-reverse items-center justify-between h-20">

          {/* الشعار */}
          <div className="flex items-center flex-shrink-0">
            <Link
              href="/"
              className="text-2xl font-bold tracking-tight font-display text-primary"
            >
              Compass of 
<span className="text-accent">hearts</span>
            </Link>
          </div>

          {/* القائمة */}
          <div className="flex-row items-center hidden gap-8 md:flex">
            <button
              onClick={() => scrollToSection("features")}
              className="text-sm font-medium transition-colors text-muted-foreground hover:text-primary"
            >
              المميزات
            </button>

            <button
              onClick={() => scrollToSection("testimonials")}
              className="text-sm font-medium transition-colors text-muted-foreground hover:text-primary"
            >
              آراء العملاء
            </button>

            <button
              onClick={() => scrollToSection("faq")}
              className="text-sm font-medium transition-colors text-muted-foreground hover:text-primary"
            >
              الأسئلة الشائعة
            </button>

            <button
              onClick={() => {
                const phoneNumber = "+970598385763"; // بدون + و بدون -
                const message = encodeURIComponent(
                  'مرحبًا، أود شراء هذا الكتاب الإرشادي الإنساني التربوي، الذي يعالج تشوّه العلاقات وضياع المشاعر والجراح العاطفية، ويقدّم الوعي بدل اللوم، والهداية بدل الصراع. ممكن تزويدي بتفاصيل السعر وطريقة الشراء؟ شكرًا!'
                );
                
                window.open(
                  `https://wa.me/${phoneNumber}?text=${message}`,
                  "_blank"
                );
              }}
              className="bg-primary text-primary-foreground px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-primary/90 transition-all hover:shadow-lg hover:-translate-y-0.5"
            >
              احصل على الكتاب
            </button>

          </div>
        </div>
      </div>
    </motion.nav>
  );
}
