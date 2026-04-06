import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Heart, Shield, Smile } from "lucide-react";
import kidsImg from "@/assets/kids.jpg";

const features = [
  { icon: Smile, title: "Área de juegos", desc: "Espacio seguro y divertido para todas las edades" },
  { icon: Shield, title: "Cuidadoras", desc: "Personal dedicado para que los chicos se diviertan" },
  { icon: Heart, title: "Para familias", desc: "Pensado para que todos disfruten sin preocupaciones" },
];

const KidsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 lg:py-32 bg-background">
      <div ref={ref} className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <span className="font-body text-sm font-semibold uppercase tracking-widest text-olive">
              Espacio kids
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-4">
              Disfrutá mientras ellos juegan
            </h2>
            <p className="font-body text-muted-foreground leading-relaxed mb-8">
              Contamos con un espacio especialmente diseñado para los más pequeños, con juegos, cuidadoras y todo lo necesario para que la familia entera pase un momento inolvidable.
            </p>

            <div className="space-y-6">
              {features.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.15 }}
                  className="flex items-start gap-4"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-olive-light flex items-center justify-center">
                    <f.icon className="w-6 h-6 text-olive" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-foreground">{f.title}</h3>
                    <p className="font-body text-sm text-muted-foreground">{f.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <div className="rounded-2xl overflow-hidden shadow-elevated">
              <img
                src={kidsImg}
                alt="Espacio para niños en Blossom"
                loading="lazy"
                width={1200}
                height={800}
                className="w-full h-[400px] lg:h-[500px] object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default KidsSection;
