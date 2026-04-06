import { motion } from "framer-motion";
import { Star, MessageCircle } from "lucide-react";
import heroImg from "@/assets/hero.jpg";

const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Parallax BG */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Blossom San Isidro - Café y restaurante frente a la Catedral"
          width={1920}
          height={1080}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-soft-black/70 via-soft-black/40 to-transparent" />
      </div>

      <div className="relative container mx-auto px-4 lg:px-8 py-32">
        <div className="max-w-2xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-background/20 backdrop-blur-sm border border-background/30 rounded-full px-4 py-2 mb-6"
          >
            <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span className="text-sm font-body font-medium text-primary-foreground">
              4.3 · +12.000 reseñas
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-primary-foreground mb-6"
          >
            Café, pastelería y cocina casera frente a la Catedral de San Isidro
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="font-body text-lg md:text-xl text-primary-foreground/80 mb-10 max-w-xl"
          >
            Desayunos, brunch, almuerzos, cenas y los mejores postres en un solo lugar
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="https://wa.me/5491100000000?text=Hola!%20Quiero%20reservar%20una%20mesa"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-olive text-accent-foreground px-8 py-4 rounded-full text-lg font-semibold hover:scale-105 hover:shadow-elevated transition-all duration-300"
            >
              <MessageCircle className="w-5 h-5" />
              Reservar por WhatsApp
            </a>
            <a
              href="#menu"
              className="inline-flex items-center justify-center px-8 py-4 rounded-full text-lg font-semibold border-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 transition-all duration-300"
            >
              Ver menú
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
