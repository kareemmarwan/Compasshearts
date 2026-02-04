import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Features } from "@/components/Features";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Check } from "lucide-react";

export default function Home() {
  return (
    <div
      dir="rtl"
      className="min-h-screen font-sans bg-background bg-texture selection:bg-accent selection:text-white"
    >
      <Navigation />

      {/* Hero Section */}
      <section
        id="hero"
        className="pt-32 pb-20 overflow-hidden lg:pt-20 lg:pb-32"
      >
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-16 lg:flex-row">

            {/* Text Column */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}   // من اليمين إلى اليسار
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="z-10 text-right lg:w-1/2"
            >
              {/* شعار متاح الآن */}
              <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 border rounded-full bg-secondary border-border/50">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span className="text-sm font-medium tracking-wider text-primary/80">
                  متوفر الآن
                </span>
              </div>

              {/* العنوان الرئيسي */}
           
              <h1 className="mb-6 text-4xl font-bold leading-tight sm:text-5xl md:text-6xl lg:text-6xl font-display text-primary">
                <span className="text-transparent bg-clip-text bg-gradient-to-l from-primary to-primary/60">
                بوصلة القلوب
                </span>
                <br />
                <span className="relative font-serif text-lg italic text-accent sm:text-xl md:text-2xl">
                  بسعر إطلاق خاص 25$ بدلًا من 35$ لفترة محدودة
                  <svg
                    className="absolute left-0 w-full h-3 -bottom-1 text-accent/20 -z-10"
                    viewBox="0 0 100 10"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M0 5 Q 50 10 100 5"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="none"
                    />
                  </svg>
                </span>
              </h1>


              {/* وصف مختصر */}
              <p className="max-w-lg mb-10 text-xl leading-relaxed text-muted-foreground">
              كتاب إرشادي إنساني تربوي، يعالج تشوّه العلاقات وضياع المشاعر والجراح
                العاطفية، ويقدّم الوعي بدل اللوم، والهداية بدل الصراع.</p>

              {/* أزرار الدعوة للعمل */}
              <div className="flex flex-col gap-4 mb-10 sm:flex-row">
                <WhatsAppButton location="hero" variant="large" />
                <button
                  onClick={() =>
                    document
                      .getElementById("features")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="px-8 py-5 font-semibold transition-colors rounded-full text-primary hover:bg-secondary"
                >
                  استعرض الفصول
                </button>
              </div>

              {/* ميزات إضافية */}
              <div className="flex flex-col items-start gap-6 text-sm sm:flex-row sm:items-center text-muted-foreground">
                <div className="flex items-center gap-2">
                  <div className="flex items-center justify-center w-5 h-5 bg-green-100 rounded-full">
                    <Check className="w-3 h-3 text-green-600" />
                  </div>
                  <span>تحميل فوري بصيغة PDF</span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex items-center justify-center w-5 h-5 bg-green-100 rounded-full">
                    <Check className="w-3 h-3 text-green-600" />
                  </div>
                  <span>تحديثات بشكل مستمر </span>
                </div>
              </div>
            </motion.div>

            {/* Book Visual */}
            <motion.div
              initial={{ opacity: 0, x: 40, rotateY: 30 }} // ✅ من اليسار
              animate={{ opacity: 1, x: 0, rotateY: 0 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
              className="flex items-center justify-center lg:w-1/2 perspective-1000"

            >
             
              <img src="\books.jpeg" sizes='' style={{ height: 500 }} />
            </motion.div>
          </div>
        </div>
      </section>

      <Features />
      <Testimonials />
      <FAQ />
      <Footer />
    </div>
  );
}
