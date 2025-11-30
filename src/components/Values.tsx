import { motion } from "motion/react";
import { Sparkles, Heart, Leaf, Gift } from "lucide-react";
import { useInView } from "./hooks/useInView";

const values = [
  {
    icon: Sparkles,
    title: "Criatividade Infinita",
    description: "Inovamos constantemente para trazer produtos únicos que transformam celebrações em experiências mágicas."
  },
  {
    icon: Heart,
    title: "Paixão por Celebrar",
    description: "Cada produto é escolhido com carinho para ajudar você a criar momentos especiais e memoráveis."
  },
  {
    icon: Leaf,
    title: "Compromisso Verde",
    description: "Priorizamos produtos eco-friendly e práticas sustentáveis, porque festas podem ser lindas e conscientes."
  },
  {
    icon: Gift,
    title: "Arte de Presentear",
    description: "Especializados em embalagens e presentes que transmitem afeto e cuidado em cada detalhe."
  }
];

export function Values() {
  const [ref, isInView] = useInView({ threshold: 0.1 });

  return (
    <section ref={ref} className="py-20 lg:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 text-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-white/60 tracking-widest text-sm mb-4 block">
            NOSSOS VALORES
          </span>
          <h2 className="mb-6 text-white">
            O Que Acreditamos
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto">
            Princípios que nos guiam na missão de tornar cada celebração especial
            e cada presente uma demonstração genuína de carinho.
          </p>
        </motion.div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={value.title}
                initial={{ y: 50, opacity: 0 }}
                animate={isInView ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group"
              >
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="h-full p-8 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl hover:bg-white/20 hover:border-white/30 hover:shadow-2xl transition-all duration-300"
                >
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="w-14 h-14 mb-6 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full flex items-center justify-center shadow-lg"
                  >
                    <Icon className="w-7 h-7 text-white" />
                  </motion.div>

                  <h3 className="mb-3 text-white">{value.title}</h3>
                  <p className="text-white/70 text-sm leading-relaxed">
                    {value.description}
                  </p>

                  {/* Hover indicator */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                    className="h-0.5 bg-white mt-6 origin-left opacity-0 group-hover:opacity-100"
                  />
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Quote Section */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 text-center max-w-3xl mx-auto"
        >
          <div className="relative">
            <div className="absolute -top-4 -left-4 text-6xl text-white/10">"</div>
            <blockquote className="text-xl lg:text-2xl text-white/90 italic px-8 py-6">
              Celebrar não é apenas comemorar datas, mas criar memórias que durarão
              para sempre. Cada detalhe importa quando o objetivo é fazer alguém sorrir.
            </blockquote>
            <div className="absolute -bottom-4 -right-4 text-6xl text-white/10">"</div>
          </div>
          <p className="mt-8 text-white/60">— Nossa Filosofia</p>
        </motion.div>
      </div>
    </section>
  );
}
