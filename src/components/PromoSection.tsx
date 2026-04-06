import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Percent } from "lucide-react";

const PromoSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-16 bg-primary">
      <div ref={ref} className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left"
        >
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary-foreground/20 flex items-center justify-center flex-shrink-0">
              <Percent className="w-8 h-8 text-primary-foreground" />
            </div>
            <div>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-primary-foreground">
                15% OFF pagando en efectivo
              </h3>
              <p className="font-body text-primary-foreground/80 mt-1">
                Promoción válida con CASI · Consultá en el local
              </p>
            </div>
          </div>
          <a
            href="https://wa.me/5491100000000?text=Hola!%20Quiero%20consultar%20por%20la%20promo%20del%2015%25%20OFF"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-3 rounded-full bg-primary-foreground text-primary font-semibold hover:scale-105 hover:shadow-elevated transition-all duration-300 flex-shrink-0"
          >
            Consultar
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default PromoSection;
