import { motion } from "motion/react";
import { MessageCircle, Phone, Mail, MapPin } from "lucide-react";
import { useInView } from "./hooks/useInView";

export function Newsletter() {
  const [ref, isInView] = useInView({ threshold: 0.3 });

  const handleWhatsAppClick = () => {
    // Número de WhatsApp (formato: código do país + DDD + número)
    const phoneNumber = "5511987758778"; 
    const message = encodeURIComponent("Olá! Gostaria de saber mais sobre os produtos da Celebrar!");
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <section ref={ref} className="py-20 lg:py-32 px-4 sm:px-6 lg:px-8 bg-neutral-50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-pink-500 to-orange-500 rounded-full mb-6 shadow-xl"
          >
            <MessageCircle className="w-8 h-8 text-white" />
          </motion.div>

          <h2 className="mb-6">
            Fale Conosco
          </h2>

          <p className="text-neutral-600 mb-10 max-w-2xl mx-auto">
            Estamos aqui para ajudar a tornar sua celebração perfeita! 
            Entre em contato e tire suas dúvidas sobre produtos, personalização e muito mais.
          </p>

          {/* Contact Cards */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid md:grid-cols-3 gap-6 mb-10"
          >
            <motion.div
              whileHover={{ y: -5 }}
              className="p-6 bg-white rounded-2xl shadow-md border border-pink-100"
            >
              <Phone className="w-8 h-8 text-pink-500 mx-auto mb-3" />
              <p className="text-sm text-neutral-600 mb-1">Telefone</p>
              <p className="text-neutral-800">(11) 98775-8778</p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="p-6 bg-white rounded-2xl shadow-md border border-orange-100"
            >
              <Mail className="w-8 h-8 text-orange-500 mx-auto mb-3" />
              <p className="text-sm text-neutral-600 mb-1">E-mail</p>
              <p className="text-neutral-800">contato@mutinga.com.br</p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="p-6 bg-white rounded-2xl shadow-md border border-purple-100"
            >
              <MapPin className="w-8 h-8 text-purple-500 mx-auto mb-3" />
              <p className="text-sm text-neutral-600 mb-1">Localização</p>
              <p className="text-neutral-800">Av. Pres. Médici, 2031 - Mutinga, Osasco - SP, 06268-000</p>
            </motion.div>
          </motion.div>

          {/* WhatsApp Button */}
          <motion.button
            initial={{ y: 20, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleWhatsAppClick}
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-full hover:from-green-600 hover:to-green-700 transition-all duration-300 shadow-xl hover:shadow-2xl"
          >
            <MessageCircle className="w-6 h-6" />
            <span>Chamar no WhatsApp</span>
          </motion.button>

          <p className="mt-6 text-sm text-neutral-500">
            Respondemos rapidamente! Horário de atendimento: Seg - Sex, 9h às 18h
          </p>
        </motion.div>
      </div>
    </section>
  );
}
