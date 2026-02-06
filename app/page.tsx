'use client'

import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import confetti from 'canvas-confetti'
import Image from 'next/image'
import { ProposalSection } from '@/components/ProposalSection'

export default function ValentinePage() {
  const handleHeartClick = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff4d6d', '#ff8fa3', '#ffb3c1', '#ffccd5']
    })
  }

  return (
    <div className="relative min-h-[300vh] flex flex-col items-center">
      {/* Decorative Background Elements for Hero */}
      <div className="absolute top-0 inset-x-0 h-screen overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-romantic-pink/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[20%] right-[-5%] w-[30%] h-[30%] bg-romantic-red/10 rounded-full blur-[100px]" />
      </div>

      {/* Hero Section */}
      <section className="h-screen flex flex-col items-center justify-center text-center px-4 relative z-10 w-full overflow-hidden">



        <div className="relative">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 1 }}
          >
            <h1 className="text-7xl md:text-9xl font-black text-romantic-dark mb-6 tracking-tighter font-dancing">
              Happy <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-romantic-red to-romantic-pink">Valentine's</span> Day
            </h1>
          </motion.div>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="flex flex-col items-center gap-4"
          >
            <p className="text-2xl md:text-3xl text-romantic-dark/80 font-medium max-w-2xl mx-auto leading-relaxed px-4">
              To the most beautiful person in my life...
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleHeartClick}
              className="mt-8 px-10 py-5 bg-romantic-red text-white rounded-full font-bold text-xl shadow-lg shadow-romantic-red/40 hover:bg-romantic-dark transition-all duration-300 group flex items-center gap-3"
            >
              Wait, I have a surprise! <span className="group-hover:rotate-12 transition-transform"></span>
            </motion.button>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60"
        >
          <div className="w-[2px] h-12 bg-gradient-to-b from-romantic-pink to-transparent" />
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-romantic-dark text-[10px]">Scroll Down</p>
        </motion.div>
      </section>

      {/* Message Section */}
      <section className="min-h-screen py-32 px-4 flex flex-col items-center justify-center relative z-10 max-w-4xl mx-auto">
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="bg-white/40 backdrop-blur-md p-10 rounded-xl border border-white/60 shadow-xl mb-12"
        >
          <h2 className="text-4xl font-bold text-romantic-dark mb-6 text-center">Happy valentine,</h2>

          <p className="text-lg md:text-xl leading-relaxed text-romantic-dark/80 text-center">
            Every day with you feels like a blessing. Okan mi dun lati ni e—my heart is happy to have you. You make me laugh, you make me smile, and you make my world brighter.
          </p>
        </motion.div>
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="bg-white/40 backdrop-blur-md p-10 rounded-xl border border-white/60 shadow-xl mb-12"
        >
          <h2 className="text-4xl font-bold text-romantic-dark mb-6 text-left">My Love,</h2>
          <p className="text-lg md:text-xl leading-relaxed text-romantic-dark/80 text-center">
            Mo nifẹ rẹ gan-an, more than words can ever say. I thank God for you every day and for the love we share. You are my joy, my love, and my everything.
          </p>
        </motion.div>


        <motion.div
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="bg-white/40 backdrop-blur-md p-10 rounded-xl border border-white/60 shadow-xl"
        >
          <p className="text-lg md:text-xl leading-relaxed text-romantic-dark/80 text-center italic">
            "I love you not because of who you are, but because of who I am when I am with you."
          </p>
        </motion.div>
      </section>

      {/* Memories Section */}
      <section className="py-32 px-4 flex flex-col items-center justify-center relative z-10 w-full max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl font-bold text-romantic-dark mb-16 font-dancing"
        >
          Our Beautiful Memories
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { title: "First Date", image: "/tolu1.jpeg" },
            { title: "Summer Vibes", image: "/tolu2.jpeg" },
            { title: "Winter Cuddles", image: "/tolu3.jpeg" },
            { title: "Special Moments", image: "/tolu4.jpeg" },
          ].map((memory, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -15, rotate: i % 2 === 0 ? 3 : -3 }}
              transition={{ delay: i * 0.1, duration: 0.6, type: "spring" }}
              className="aspect-[4/5] rounded-3xl shadow-2xl border-8 border-white flex flex-col items-center justify-end group overflow-hidden relative"
            >
              <Image
                src={memory.image}
                alt={memory.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-romantic-dark/80 to-transparent transition-opacity duration-300 group-hover:from-romantic-red/90" />

              <div className="relative z-10 p-6 text-center w-full transform transition-transform duration-500 group-hover:-translate-y-2">
                <Heart className="mx-auto text-white/40 group-hover:text-white/80 transition-colors duration-300 mb-2 scale-75 group-hover:scale-100 transform duration-500" size={32} fill="currentColor" />
                <p className="text-white font-bold text-2xl drop-shadow-md">{memory.title}</p>
                <div className="mx-auto mt-2 w-0 h-[2px] bg-white transition-all duration-500 group-hover:w-20" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Proposal Section - The Grand Finale */}
      <ProposalSection />

      <footer className="py-20 text-romantic-dark/50 font-bold tracking-widest text-center uppercase text-sm">
        Made with ❤️ for You
      </footer>
    </div>
  )
}
