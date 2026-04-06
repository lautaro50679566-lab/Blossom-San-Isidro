import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import croissantImg from "@/assets/croissant.jpg";
import brunchImg from "@/assets/brunch.jpg";
import pastaImg from "@/assets/pasta.jpg";
import pizzaImg from "@/assets/pizza.jpg";
import provoletaImg from "@/assets/provoleta.jpg";
import volcanImg from "@/assets/volcan.jpg";
import tiramisuImg from "@/assets/tiramisu.jpg";
import heladoImg from "@/assets/helado.jpg";
import coffeeImg from "@/assets/coffee.jpg";

const categories = [
  { id: "brunch", label: "Desayunos & Brunch" },
  { id: "main", label: "Almuerzos & Cenas" },
  { id: "desserts", label: "Postres & Helados" },
  { id: "drinks", label: "Bebidas" },
];

const menuItems: Record<string, { name: string; desc: string; img: string }[]> = {
  brunch: [
    { name: "Croissant Artesanal", desc: "Masa hojaldrada, manteca francesa, horneado cada mañana", img: croissantImg },
    { name: "Avocado Toast", desc: "Pan sourdough, palta, huevo poché, microgreens", img: brunchImg },
    { name: "Huevos Revueltos", desc: "Huevos de campo, ciboulette, tostadas artesanales", img: croissantImg },
  ],
  main: [
    { name: "Pastas Artesanales", desc: "Masa casera del día, salsas elaboradas con ingredientes frescos", img: pastaImg },
    { name: "Pizzas", desc: "Masa madre, mozzarella, tomate San Marzano", img: pizzaImg },
    { name: "Provoleta al Leño", desc: "Queso provolone fundido a la parrilla con orégano", img: provoletaImg },
  ],
  desserts: [
    { name: "Volcán de Chocolate", desc: "Centro líquido, cacao premium, helado artesanal", img: volcanImg },
    { name: "Tiramisú", desc: "Mascarpone, café espresso, cacao amargo", img: tiramisuImg },
    { name: "Helados Artesanales", desc: "Elaborados en el local, sabores únicos de temporada", img: heladoImg },
  ],
  drinks: [
    { name: "Cafetería Completa", desc: "Espresso, latte art, cappuccino, americano", img: coffeeImg },
    { name: "Jugos Naturales", desc: "Exprimidos al momento con frutas frescas", img: coffeeImg },
    { name: "Tragos", desc: "Coctelería clásica y de autor con ingredientes premium", img: coffeeImg },
  ],
};

const MenuSection = () => {
  const [active, setActive] = useState("brunch");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="menu" className="py-24 lg:py-32 bg-secondary/30">
      <div ref={ref} className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="font-body text-sm font-semibold uppercase tracking-widest text-olive">
            Nuestra carta
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3">
            Un menú para cada momento
          </h2>
        </motion.div>

        {/* Category tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`px-6 py-3 rounded-full font-body text-sm font-medium transition-all duration-300 ${
                active === cat.id
                  ? "bg-primary text-primary-foreground shadow-card"
                  : "bg-background text-muted-foreground hover:bg-warm-beige hover:text-foreground"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Menu items grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuItems[active]?.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-background rounded-2xl overflow-hidden shadow-soft hover:shadow-elevated transition-all duration-500"
            >
              <div className="overflow-hidden h-56">
                <img
                  src={item.img}
                  alt={item.name}
                  loading="lazy"
                  width={800}
                  height={800}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  {item.name}
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
