import { motion } from "motion/react";
import { useInView } from "./hooks/useInView";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const products = [
  {
    id: 1,
    title: "Decorações Temáticas",
    description: "Itens criativos para transformar seu ambiente",
    image: "https://i.ibb.co/RkkM07zL/Aos-36-anos-sem-maturidade-para-escolher-um-topo-de-bolo-Bolo-e-doces-suelyrinaldi-Mini-tru.jpg",
    category: "Decoração"
  },
  {
    id: 2,
    title: "Embalagens Exclusivas",
    description: "Design sofisticado para presentes inesquecíveis",
    image: "https://i.ibb.co/Fb3xjHxY/Presenteie-com-muito-charme-As-cestas-da-Mutinga-Embalagens-e-Artigos-para-Festas-s-o-montad.jpg",
    category: "Embalagens"
  },
  {
    id: 3,
    title: "Presentes Especiais",
    description: "Seleção cuidadosa para momentos únicos",
    image: "https://i.ibb.co/tMbNq1z0/Seu-pai-daquele-que-manda-figurinha-de-bom-dia-todo-dia-Faz-piada-ruim-mas-voc-ri-mesmo-as.jpg",
    category: "Presentes"
  }
];

export function ProductShowcase() {
  const [ref, isInView] = useInView({ threshold: 0.1 });

  return (
    <section ref={ref} className="py-20 lg:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-neutral-500 tracking-widest text-sm mb-4 block">
            NOSSOS PRODUTOS
          </span>
          <h2 className="mb-6">
            Explore Nossa Linha Completa
          </h2>
          <p className="text-neutral-600 max-w-2xl mx-auto">
            De artigos de festa a embalagens personalizadas, cada produto é escolhido
            para adicionar magia e criatividade às suas celebrações e presentes.
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ y: 50, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-xl mb-6 bg-neutral-100">
                <motion.div
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.5 }}
                  className="aspect-[3/4]"
                >
                  <ImageWithFallback
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                {/* Category Badge */}
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  className="absolute top-4 left-4 px-4 py-2 bg-gradient-to-r from-yellow-400 to-pink-500 backdrop-blur-sm rounded-full text-sm text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg"
                >
                  {product.category}
                </motion.div>
              </div>

              <div>
                <h3 className="mb-2">{product.title}</h3>
                <p className="text-neutral-600 text-sm">
                  {product.description}
                </p>
              </div>

              {/* Hover Effect Line */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3 }}
                className="h-0.5 bg-gradient-to-r from-pink-500 to-orange-500 mt-4 origin-left"
              />
            </motion.div>
          ))}
        </div>

        {/* Featured Banner */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 relative overflow-hidden rounded-2xl"
        >
          <div className="relative h-[400px] lg:h-[500px]">
            <ImageWithFallback
              src="https://scontent-gru1-2.xx.fbcdn.net/v/t39.30808-6/517389656_1754870198436278_6367731693076133065_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeEdZdHzh7Xw6a1-3VDd5x22VOGQtuwIZYxU4ZC27AhljN4aJEEmyv4eqTaIk-fFxev5vX6VhwSCArlGHekbjaAc&_nc_ohc=TV5DwlslL-YQ7kNvwFMnm65&_nc_oc=AdligLpn2SIjMUgdxXu6vkrFw21kW6N5IGm00jRJYyUooxOBepLzWkautHrK0WrW2aM&_nc_zt=23&_nc_ht=scontent-gru1-2.xx&_nc_gid=W6HWUho7VnGh8LjCR5aSWQ&oh=00_AfiYX0jlkY86QnybFjmYobA3-ruLpFIQtyXPW2rP0YDIug&oe=692FFB4B"
              alt="Artigos de Festa"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-600/70 via-pink-600/60 to-orange-500/40" />
            
            <div className="absolute inset-0 flex items-center px-8 lg:px-16">
              <div className="max-w-xl text-white">
                <motion.span
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  className="inline-block px-4 py-1 bg-gradient-to-r from-yellow-400 to-orange-400 backdrop-blur-sm rounded-full text-sm mb-4 text-white shadow-lg"
                >
                  LANÇAMENTO
                </motion.span>
                <motion.h2
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 1 }}
                  className="mb-4 text-white"
                >
                  Festas personalizadas
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 1.2 }}
                  className="text-white/90"
                >
                  De vida aos seus sonhos de festa com nosso novo serviço de
                  personalização. Itens exclusivos feitos sob medida para tornar
                  cada celebração verdadeiramente sua.
                </motion.p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
