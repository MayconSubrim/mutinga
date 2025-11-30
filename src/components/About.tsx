import { motion } from "motion/react";
import { useInView } from "./hooks/useInView";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function About() {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  return (
    <section ref={ref} className="py-20 lg:py-32 px-4 sm:px-6 lg:px-8 bg-neutral-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-4"
            >
              <span className="text-neutral-500 tracking-widest text-sm">
                NOSSA HISTÓRIA
              </span>
            </motion.div>

            <h2 className="mb-6">
              Tradição e Inovação em Perfeita Harmonia
            </h2>

            <div className="space-y-4 text-neutral-700">
              <p>
                Nascemos da paixão por tornar cada celebração especial. Há mais de uma
                década, criamos artigos de festa, embalagens personalizadas e presentes
                que transformam momentos simples em memórias duradouras.
              </p>
              <p>
                Nossa jornada começou com um sonho: reinventar a forma como as pessoas
                celebram. Hoje, somos referência em criatividade e qualidade, oferecendo
                produtos que encantam e surpreendem em cada detalhe.
              </p>
              <p>
                Acreditamos que cada festa merece ser única e cada presente deve contar
                uma história. Por isso, selecionamos cuidadosamente cada item do nosso
                catálogo, priorizando design, sustentabilidade e inovação.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-8 pt-8 border-t border-neutral-200"
            >
              <div className="grid grid-cols-3 gap-6">
                <div>
                  <div className="mb-2">15+</div>
                  <div className="text-sm text-neutral-600">Anos de Experiência</div>
                </div>
                <div>
                  <div className="mb-2">500+</div>
                  <div className="text-sm text-neutral-600">Peças Criadas</div>
                </div>
                <div>
                  <div className="mb-2">100%</div>
                  <div className="text-sm text-neutral-600">Feito com Paixão</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6 }}
              >
                <ImageWithFallback
                  src="https://i.ibb.co/gMXm2pvd/Com-mais-de-10-anos-de-experi-ncia-no-mercado-oferecemos-para-nossos-clientes-variedades-de-emb.jpg"
                  alt="Nossa História"
                  className="w-full h-[500px] lg:h-[600px] object-cover"
                />
              </motion.div>
            </div>

            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-black/5 rounded-2xl -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
