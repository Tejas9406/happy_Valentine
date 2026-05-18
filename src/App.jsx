import { useState } from 'react'
import { Heart, User, UserCheck } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import BoyView from './components/BoyView'
import GirlView from './components/GirlView'

function App() {
  const [perspective, setPerspective] = useState('boy') // 'boy' or 'girl'

  const togglePerspective = () => {
    setPerspective(prev => prev === 'boy' ? 'girl' : 'boy')
  }

  return (
    <div className={`min-h-screen w-full transition-colors duration-700 ${perspective === 'boy' ? 'bg-[#f0f9ff]' : 'bg-[#fff1f2]'}`}>
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-20">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: -100, x: Math.random() * 100 + 'vw' }}
            animate={{ 
              y: '110vh',
              x: (Math.random() * 100) + 'vw',
              rotate: 360
            }}
            transition={{ 
              duration: Math.random() * 10 + 5, 
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute"
          >
            <Heart className={`w-${Math.floor(Math.random() * 8 + 4)} h-${Math.floor(Math.random() * 8 + 4)} ${perspective === 'boy' ? 'text-blue-300' : 'text-pink-300'} fill-current`} />
          </motion.div>
        ))}
      </div>

      {/* Navigation / Header */}
      <header className="relative z-10 p-6 flex justify-between items-center max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <div className={`p-2 rounded-xl ${perspective === 'boy' ? 'bg-blue-500' : 'bg-pink-500'}`}>
            <Heart className="w-6 h-6 text-white fill-current" />
          </div>
          <h1 className="text-2xl font-black tracking-tight text-gray-800">
            Valentine<span className={perspective === 'boy' ? 'text-blue-500' : 'text-pink-500'}>Hub</span>
          </h1>
        </motion.div>

        <motion.button
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={togglePerspective}
          className={`px-8 py-3 rounded-2xl font-black text-sm uppercase tracking-widest flex items-center gap-3 shadow-2xl transition-all ${
            perspective === 'boy' 
              ? 'bg-blue-500 text-white hover:bg-blue-600 shadow-blue-200' 
              : 'bg-pink-500 text-white hover:bg-pink-600 shadow-pink-200'
          }`}
        >
          {perspective === 'boy' ? <User className="w-4 h-4" /> : <UserCheck className="w-4 h-4" />}
          {perspective === 'boy' ? "I am the Girl" : "I am the Boy"}
        </motion.button>
      </header>

      <main className="relative z-10 max-w-5xl mx-auto p-6 mt-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-5xl font-black text-gray-900 mb-4">
            {perspective === 'boy' ? "Plan the Perfect Day" : "Cherish Your Love"}
          </h2>
          <p className="text-gray-500 text-lg font-medium max-w-2xl mx-auto">
            {perspective === 'boy' 
              ? "Everything you need to sweep her off her feet this Valentine's Day. From date planning to romantic serenades."
              : "A beautiful space to relive your favorite moments and explore the love letters he's sent your way."}
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {perspective === 'boy' ? (
            <motion.div
              key="boy-view"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.4 }}
            >
              <BoyView />
            </motion.div>
          ) : (
            <motion.div
              key="girl-view"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.4 }}
            >
              <GirlView />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="relative z-10 text-center p-20 text-gray-400 font-medium">
        <p>© 2026 ValentineHub • Crafted with Passion</p>
      </footer>
    </div>
  )
}

export default App
