import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import interiorImg from "@/assets/interior.jpg";

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="nosotros" className="py-24 lg:py-32 bg-background">
      <div ref={ref} className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-elevated">
              <img
                src={interiorImg}
                alt="Interior de Blossom San Isidro"
                loading="lazy"
                width={800}
                height={800}
                className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-olive text-accent-foreground rounded-2xl px-6 py-4 shadow-elevated">
              <p className="font-display text-2xl font-bold">+5 años</p>
              <p className="font-body text-sm opacity-90">de sabor y pasión</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="font-body text-sm font-semibold uppercase tracking-widest text-olive">
              Nuestra historia
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6">
              Donde cada momento se convierte en un recuerdo
            </h2>
            <div className="space-y-4 font-body text-muted-foreground leading-relaxed">
              <p>
                Blossom nació con la idea de crear un espacio donde la gastronomía se encuentra con la calidez de un hogar. Ubicados frente a la emblemática Catedral de San Isidro, combinamos lo mejor de la cocina casera con técnicas de pastelería artesanal.
              </p>
              <p>
                Desde nuestros croissants recién horneados cada mañana hasta nuestras pastas hechas a mano, cada plato es preparado con ingredientes seleccionados y mucho amor. Un lugar para disfrutar en familia, con amigos o en pareja.
              </p>
              <p>
                Nuestro espacio fue diseñado para que te sientas como en casa: ambientes cálidos, terraza al aire libre, planta alta vidriada y un sector especial para los más chicos.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
