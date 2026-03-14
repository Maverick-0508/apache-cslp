/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setEmail('');
    }
  };

  return (
    <div className="min-h-screen bg-[#E0F7FA] flex flex-col items-center justify-center p-6 text-center selection:bg-cyan-200">
      {/* Background soft glow effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-cyan-200/30 blur-[120px] rounded-full" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-blue-200/30 blur-[120px] rounded-full" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 max-w-2xl w-full"
      >
        {/* Icon */}
        <motion.div 
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="inline-flex items-center justify-center w-20 h-20 mb-8 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 shadow-lg shadow-cyan-500/20"
        >
          <Mail className="w-10 h-10 text-white" />
        </motion.div>

        {/* Heading */}
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-[#1A202C] mb-4">
          Something Amazing
          <span className="block mt-2 pb-2 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
            Is Coming Soon
          </span>
        </h1>

        {/* Subheading */}
        <p className="text-lg md:text-xl text-slate-600/80 font-medium leading-relaxed mb-12 max-w-lg mx-auto">
          We're crafting an exceptional experience just for you. Join our waitlist to be the first to know when we launch.
        </p>

        {/* Form */}
        {!isSubmitted ? (
          <form 
            onSubmit={handleSubmit}
            className="relative max-w-md mx-auto mb-6"
          >
            <div className="flex flex-col sm:flex-row items-center gap-3 p-2 bg-white rounded-3xl shadow-xl shadow-cyan-900/5 border border-white/50">
              <input
                type="email"
                placeholder="Enter your email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-6 py-4 bg-transparent outline-none text-slate-700 placeholder:text-slate-400 text-lg"
              />
              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-bold rounded-2xl hover:opacity-90 transition-all active:scale-95 shadow-lg shadow-cyan-500/25 whitespace-nowrap"
              >
                Notify Me
              </button>
            </div>
          </form>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-6 bg-white/50 backdrop-blur-sm rounded-3xl border border-white/50 text-cyan-700 font-bold text-lg mb-6"
          >
            Thanks! We'll keep you posted.
          </motion.div>
        )}

        {/* Footer Text */}
        <p className="text-slate-500/70 text-sm md:text-base font-medium">
          No spam, ever. Unsubscribe at any time.
        </p>
      </motion.div>
    </div>
  );
}
