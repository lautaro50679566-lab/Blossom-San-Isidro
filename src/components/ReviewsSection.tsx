import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  { name: "María G.", text: "El mejor brunch de zona norte. El avocado toast es espectacular y el ambiente es hermoso. Volvemos siempre con la familia.", rating: 5 },
  { name: "Carlos R.", text: "La provoleta al leño y las pastas caseras son increíbles. Atención impecable y el espacio para los chicos es un golazo.", rating: 5 },
  { name: "Lucía M.", text: "Los postres son de otro nivel. El volcán de chocolate y el tiramisú son los mejores que probé. La terraza es divina.", rating: 5 },
  { name: "Andrés P.", text: "Lugar ideal para ir en familia. Las cuidadoras del espacio kids son muy atentas. La comida siempre sale perfecta.", rating: 4 },
  { name: "Valentina S.", text: "Los helados artesanales son adictivos. El café es excelente. La vista a la Catedral desde la planta alta es única.", rating: 5 },
];

const ReviewsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="resenas" className="py-24 lg:py-32 bg-background">
      <div ref={ref} className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <Star className="w-8 h-8 text-amber-500 fill-amber-500" />
            <span className="font-display text-4xl font-bold text-foreground">4.3</span>
            <span className="font-body text-muted-foreground">/5 · +12.000 reseñas</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Lo que dicen nuestros visitantes
          </h2>
        </motion.div>

        <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide -mx-4 px-4">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex-shrink-0 w-[320px] snap-center bg-card rounded-2xl p-6 shadow-soft hover:shadow-card transition-shadow duration-300"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: r.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-amber-500 fill-amber-500" />
                ))}
              </div>
              <p className="font-body text-foreground/80 leading-relaxed mb-4 italic">
                "{r.text}"
              </p>
              <p className="font-body text-sm font-semibold text-primary">{r.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
