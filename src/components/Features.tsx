

import { motion } from "framer-motion";
import {
  Lightbulb,     // فكرة
  DollarSign,    
  Tag,           
  CalendarDays,  
  Megaphone,     
  AlertTriangle  
} from "lucide-react";

const features = [
  {
    icon: Lightbulb,
    title: "إعادة ضبط علاقتك مع الله",
    description:
      "تعلم كيف تعيد توجيه قلبك نحو الله، تزيد من وعيك الروحي وتستعيد السلام الداخلي."
  },
  {
    icon: Lightbulb,
    title: "فهم نفسك ومشاعرك",
    description:
      "اكتشف نفسك بشكل أعمق، وتعلم إدارة المشاعر والجراح العاطفية بشكل صحي وواعي."
  },
  {
    icon: Lightbulb,
    title: "تعزيز العلاقة مع شريك الحياة",
    description:
      "استراتيجيات عملية لتحسين التفاهم والحب والتواصل مع شريك حياتك، وبناء علاقة متينة ومستقرة."
  },
  {
    icon: Lightbulb,
    title: "العلاقات الأسرية المتوازنة",
    description:
      "طرق لإصلاح وتعزيز العلاقة مع أفراد الأسرة، وتجاوز الخلافات والمشاكل بروح إيجابية."
  },
  {
    icon: Lightbulb,
    title: "التواصل الصحي في المجتمع",
    description:
      "تعلم كيف تتفاعل مع المحيطين بك بطريقة واعية وبناءة، وتحافظ على علاقات اجتماعية صحية."
  },
  {
    icon: Lightbulb,
    title: "تجنب الصراعات والجراح العاطفية",
    description:
      "إرشادات لتجنب سوء الفهم والخلافات المؤذية، وتحويل التوتر إلى وعي وحلول فعّالة."
  }
];

export function Features() {
  return (
    <section
      id="features"
      dir="rtl"
      className="relative py-24 overflow-hidden bg-secondary/50"
    >
      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-white/40 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl translate-y-1/2 translate-x-1/2" />

      <div className="relative z-10 px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        {/* العنوان */}
        <div className="max-w-3xl mx-auto mb-16 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="block mb-4 text-sm font-bold tracking-wider text-accent"
          >
            ماذا ستتعلم في كتاب بوصلة القلوب
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mb-6 text-4xl font-bold md:text-5xl font-display text-primary"
          >
            خطوات عملية لإعادة توجيه قلبك وعلاقاتك
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            دليل شامل يحتوي على إرشادات تربوية وإنسانية تساعدك على فهم نفسك، تحسين علاقاتك، وتجنب الجراح العاطفية.
          </motion.p>
        </div>

        {/* الكروت */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 text-right transition-all duration-300 bg-white border shadow-sm rounded-2xl border-border/50 hover:shadow-xl hover:border-accent/30 group"
            >
              <div className="flex items-center justify-center w-12 h-12 mb-6 transition-colors duration-300 bg-primary/5 rounded-xl group-hover:bg-primary group-hover:text-white">
                <feature.icon className="w-6 h-6 transition-colors text-primary group-hover:text-white" />
              </div>

              <h3 className="mb-3 text-xl font-bold font-display text-primary">
                {feature.title}
              </h3>

              <p className="leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
