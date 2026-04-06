import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import interiorImg from "@/assets/interior.jpg";
import terrazaImg from "@/assets/terraza.jpg";
import plantaAltaImg from "@/assets/planta-alta.jpg";
import heroImg from "@/assets/hero.jpg";

const spaces = [
  { img: interiorImg, label: "Salón interior", span: "md:col-span-2 md:row-span-2" },
  { img: terrazaImg, label: "Terraza", span: "" },
  { img: plantaAltaImg, label: "Planta alta vidriada", span: "" },
  { img: heroImg, label: "Pastelería & café", span: "md:col-span-2" },
];

const SpacesSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="espacios" className="py-24 lg:py-32 bg-secondary/30">
      <div ref={ref} className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="font-body text-sm font-semibold uppercase tracking-widest text-olive">
            Nuestros espacios
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3">
            Cada rincón pensado para vos
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-4">
          {spaces.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`group relative rounded-2xl overflow-hidden cursor-pointer ${s.span}`}
            >
              <img
                src={s.img}
                alt={s.label}
                loading="lazy"
                className="w-full h-64 md:h-full min-h-[250px] object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-soft-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <p className="font-display text-lg font-semibold text-primary-foreground">{s.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpacesSection;
