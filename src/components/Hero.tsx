import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  const scrollToContent = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth"
    });
  };

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image with Overlay */}
      <motion.div
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <ImageWithFallback
          src="https://i.ibb.co/kgGfQDdk/98e3ff94-3ce1-484d-9819-b5d142a1ccc6.png"
          alt="Hero Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-pink-400/30 via-purple-400/20 to-orange-400/30" />
      </motion.div>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center max-w-7xl w-full"
        >
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-12">
            {/* Título */}
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <h1 className="text-5xl sm:text-7xl md:text-7xl lg:text-7xl xl:text-7xl leading-tight text-left">
                <span
                  className="block bg-gradient-to-r from-pink-200 via-purple-200 to-orange-200 bg-clip-text text-transparent"
                  style={{ 
                    textShadow: '0 0 40px rgba(255, 255, 255, 0.4)',
                    filter: 'drop-shadow(0 2px 15px rgba(255, 255, 255, 0.3))'
                  }}
                >
                  Transforme Momentos
                </span>
                <span
                  className="block bg-gradient-to-r from-pink-200 via-purple-200 to-orange-200 bg-clip-text text-transparent"
                  style={{ 
                    textShadow: '0 0 40px rgba(255, 255, 255, 0.4)',
                    filter: 'drop-shadow(0 2px 15px rgba(255, 255, 255, 0.3))'
                  }}
                >
                  em Celebrações Inesquecíveis
                </span>
              </h1>
            </motion.div>

            {/* Subtítulo */}
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <p className="text-white/90 text-lg md:text-xl lg:text-2xl text-left leading-relaxed">
                Artigos de festa, embalagens criativas e presentes especiais para tornar
                cada celebração única e memorável. A arte de presentear com estilo.
              </p>
            </motion.div>
          </div>

          {/* Botão */}
          <motion.button
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-pink-500 to-orange-500 text-white rounded-full hover:from-pink-600 hover:to-orange-600 transition-all duration-300 shadow-xl hover:shadow-2xl"
            onClick={scrollToContent}
          >
            Descobrir Produtos
          </motion.button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer"
          onClick={scrollToContent}
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="w-8 h-8 text-white/80" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}