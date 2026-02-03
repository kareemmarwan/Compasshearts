// import { motion } from "framer-motion";
// import { Star, Quote } from "lucide-react";

// const testimonials = [
//   {
//     name: "ليلى أحمد",
//     role: "طالبة جامعية",
//     content: "كنت أظن أن بدء مشروع يحتاج رأس مال كبير، لكن هذا الكتاب غيّر نظرتي، وبفضله بدأت أول مشروع لي خلال أقل من شهر.",
//     rating: 5,
//     initials: "لأ"
//   },
//   {
//     name: "خالد محمود",
//     role: "موظف بدخل محدود",
//     content:
//       "أكثر ما أعجبني هو الوضوح والعملية. لا حشو ولا تنظير، فقط خطوات واضحة ساعدتني على استثمار مبلغ بسيط وتحقيق أول دخل إضافي حقيقي."
//     ,
//     rating: 5,
//     initials: "خم"
//   },
//   {
//     name: "منى علي",
//     role: "رائدة أعمال مبتدئة",
//     content:
//       "الكتاب ساعدني على اختيار فكرة مناسبة لي وتجنب أخطاء كلفت غيري الكثير. خطة الـ30 يوم كانت نقطة التحول وبفضلها بدأت بثقة."
//     ,
//     rating: 5,
//     initials: "مأ"
//   }
// ];


// export function Testimonials() {
//   return (
//     <section
//       id="testimonials"
//       dir="rtl" // اتجاه عربي
//       className="relative py-24 font-sans bg-white"
//     >
//       <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
//         {/* العنوان */}
//         <div className="mb-16 text-center">
//           <h2 className="mb-6 font-sans text-4xl font-bold md:text-5xl text-primary" style={{ fontFamily: 'Cairo, sans-serif' }}>
//             قصص نجاح المشاريع الصغيرة          </h2>
//           <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
//             اكتشف كيف ساعد هذا الكتاب آلاف الشباب وأصحاب الدخل المحدود على بدء مشاريعهم          </p>
//         </div>

//         {/* البطاقات */}
//         <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
//           {testimonials.map((testimonial, index) => (
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: index * 0.1 }}
//               className="relative p-8 text-right bg-secondary/30 rounded-2xl"
//             >
//               {/* أيقونة الاقتباس على اليمين */}
//               <Quote className="absolute w-10 h-10 top-6 right-6 text-primary/10" />

//               {/* التقييم */}
//               <div className="flex flex-row-reverse justify-end gap-1 mb-6">
//                 {[...Array(testimonial.rating)].map((_, i) => (
//                   <Star
//                     key={i}
//                     className="w-5 h-5 fill-accent text-accent"
//                   />
//                 ))}
//               </div>

//               {/* النص */}
//               <p className="mb-8 italic leading-relaxed text-primary/80">
//                 "{testimonial.content}"
//               </p>

//               {/* معلومات المستخدم */}
//               <div className="flex flex-row items-center gap-4">
//                 <div className="flex items-center justify-center w-12 h-12 text-lg font-bold text-white rounded-full bg-primary">
//                   {testimonial.initials}
//                 </div>

//                 <div className="text-right" >
//                   <h4 className="font-bold text-primary" style={{ fontFamily: 'Cairo, sans-serif' }}>
//                     {testimonial.name}
//                   </h4>
//                   <p className="text-sm text-muted-foreground">
//                     {testimonial.role}
//                   </p>
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }


import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "ليلى أحمد",
    role: "طالبة جامعية",
    content: "هذا الكتاب فتح عيني على طريقة فهم مشاعري وإعادة توجيه قلبي. شعرت بسلام داخلي لأول مرة بعد فترة طويلة.",
    rating: 5,
    initials: "لأ"
  },
  {
    name: "خالد محمود",
    role: "موظف",
    content:
      "تعلمت من بوصلة القلوب كيفية التواصل مع شريك حياتي بطريقة واعية، وتحسين علاقتي مع الأسرة والمجتمع.",
    rating: 5,
    initials: "خم"
  },
  {
    name: "منى علي",
    role: "مرشدة تربوية",
    content:
      "الكتاب يحتوي على إرشادات عملية لتجنب الصراعات العاطفية وفهم النفس، أصبح مرجعًا لي في التعامل مع الأشخاص من حولي.",
    rating: 5,
    initials: "مأ"
  }
];

export function Testimonials() {
  return (
    <section
      id="testimonials"
      dir="rtl"
      className="relative py-24 font-sans bg-white"
    >
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        {/* العنوان */}
        <div className="mb-16 text-center">
          <h2 className="mb-6 font-sans text-4xl font-bold md:text-5xl text-primary" style={{ fontFamily: 'Cairo, sans-serif' }}>
            تجارب قراء بوصلة القلوب
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
            اكتشف كيف ساعد هذا الكتاب قراءه على تحسين علاقاتهم وفهم أنفسهم بوعي وهدوء.
          </p>
        </div>

        {/* البطاقات */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative p-8 text-right bg-secondary/30 rounded-2xl"
            >
              {/* أيقونة الاقتباس على اليمين */}
              <Quote className="absolute w-10 h-10 top-6 right-6 text-primary/10" />

              {/* التقييم */}
              <div className="flex flex-row-reverse justify-end gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-accent text-accent"
                  />
                ))}
              </div>

              {/* النص */}
              <p className="mb-8 italic leading-relaxed text-primary/80">
                "{testimonial.content}"
              </p>

              {/* معلومات المستخدم */}
              <div className="flex flex-row items-center gap-4">
                <div className="flex items-center justify-center w-12 h-12 text-lg font-bold text-white rounded-full bg-primary">
                  {testimonial.initials}
                </div>

                <div className="text-right" >
                  <h4 className="font-bold text-primary" style={{ fontFamily: 'Cairo, sans-serif' }}>
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
