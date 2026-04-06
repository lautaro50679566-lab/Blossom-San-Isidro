import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Clock, Navigation } from "lucide-react";

const LocationSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contacto" className="py-24 lg:py-32 bg-secondary/30">
      <div ref={ref} className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="font-body text-sm font-semibold uppercase tracking-widest text-olive">
            Visitanos
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3">
            Te esperamos todos los días
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-olive-light flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-olive" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground">Dirección</h3>
                <p className="font-body text-muted-foreground">Av. del Libertador 16246, San Isidro</p>
                <p className="font-body text-sm text-muted-foreground">Buenos Aires · Frente a la Catedral de San Isidro</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-olive-light flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-olive" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground">Horarios</h3>
                <p className="font-body text-muted-foreground">Lunes a Domingo</p>
                <p className="font-body text-sm text-muted-foreground">8:00 a 23:59 hs</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=Av.+del+Libertador+16246,+San+Isidro"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-semibold hover:scale-105 hover:shadow-elevated transition-all duration-300"
              >
                <Navigation className="w-4 h-4" />
                Cómo llegar
              </a>
              <a
                href="https://wa.me/5491100000000?text=Hola!%20Quiero%20reservar%20una%20mesa"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-olive text-accent-foreground px-6 py-3 rounded-full font-semibold hover:scale-105 hover:shadow-elevated transition-all duration-300"
              >
                Reservá tu mesa ahora
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="rounded-2xl overflow-hidden shadow-elevated h-[400px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3289.2!2d-58.5227!3d-34.4711!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDI4JzE2LjAiUyA1OMKwMzEnMjEuNyJX!5e0!3m2!1ses!2sar!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación de Blossom San Isidro"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
