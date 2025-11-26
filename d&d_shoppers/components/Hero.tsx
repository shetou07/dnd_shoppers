import React from 'react';
import { ArrowRight, Globe, ShieldCheck, Clock, Heart } from 'lucide-react';
import FadeIn from './FadeIn';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-aura-white dark:bg-aura-black transition-colors duration-500">
      {/* Background Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-aura-silver/30 dark:bg-aura-navy/30 rounded-full blur-[120px] -z-10 animate-pulse" style={{ animationDuration: '4s' }} />
      <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-aura-silver/40 dark:bg-aura-slate/10 rounded-full blur-[120px] -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col items-center text-center">
          
          {/* Badge */}
          <FadeIn delay={0}>
            <div className="inline-flex items-center space-x-2 bg-aura-white/50 dark:bg-aura-navy/50 border border-aura-slate/20 dark:border-aura-slate/30 rounded-full px-4 py-1.5 mb-8 backdrop-blur-sm shadow-sm dark:shadow-none">
              <Globe className="w-4 h-4 text-aura-navy dark:text-aura-silver" />
              <span className="text-sm font-medium text-aura-slate dark:text-aura-silver">Germany <span className="text-aura-black dark:text-aura-white">→</span> Uganda Delivery</span>
            </div>
          </FadeIn>

          {/* Headline */}
          <FadeIn delay={100}>
            <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-8 max-w-5xl">
              <span className="block text-aura-black dark:text-aura-white mb-2 transition-colors duration-500">SHOP EUROPE.</span>
              <span className="block bg-clip-text text-transparent bg-gradient-to-b from-aura-navy via-aura-slate to-aura-black dark:from-aura-white dark:via-aura-silver dark:to-aura-slate">
                DELIVERED.
              </span>
            </h1>
          </FadeIn>

          {/* Subheadline */}
          <FadeIn delay={200}>
            <p className="text-lg md:text-xl text-aura-slate dark:text-aura-slate mb-12 max-w-2xl leading-relaxed font-medium mx-auto">
              Access Zara, H&M, Amazon, and more from Kampala. We handle the purchase, quality check, and doorstep delivery.
            </p>
          </FadeIn>

          {/* CTAs */}
          <FadeIn delay={300}>
            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 w-full sm:w-auto">
              <a
                href="#request"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-aura-black hover:bg-aura-navy dark:bg-aura-white dark:hover:bg-aura-silver text-aura-white dark:text-aura-black font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg dark:shadow-[0_0_30px_rgba(255,255,255,0.2)] flex items-center justify-center space-x-2"
              >
                <span>Request an Item</span>
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#stores"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-transparent hover:bg-aura-silver/20 dark:hover:bg-aura-navy text-aura-navy dark:text-aura-white font-medium border border-aura-slate/20 dark:border-aura-slate/50 hover:border-aura-black dark:hover:border-aura-white transition-all duration-300 flex items-center justify-center backdrop-blur-sm"
              >
                Browse Stores
              </a>
            </div>
          </FadeIn>

          {/* Trust Indicators */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-12 w-full max-w-3xl pt-10">
            <FadeIn delay={400} className="w-full">
              <div className="flex flex-col items-center space-y-2 group">
                <div className="p-3 bg-aura-white dark:bg-aura-black rounded-xl border border-aura-silver dark:border-aura-navy group-hover:border-aura-slate transition-colors duration-500 shadow-sm dark:shadow-none">
                  <ShieldCheck className="w-6 h-6 text-aura-slate dark:text-aura-silver group-hover:text-aura-black dark:group-hover:text-aura-white transition-colors duration-300" />
                </div>
                <span className="text-aura-slate font-medium group-hover:text-aura-navy dark:group-hover:text-aura-silver transition-colors duration-300">Secure Payments</span>
              </div>
            </FadeIn>
            <FadeIn delay={500} className="w-full">
              <div className="flex flex-col items-center space-y-2 group">
                <div className="p-3 bg-white dark:bg-aura-black rounded-xl border border-aura-silver dark:border-aura-navy group-hover:border-aura-slate transition-colors duration-500 shadow-sm dark:shadow-none">
                  <Clock className="w-6 h-6 text-aura-slate dark:text-aura-silver group-hover:text-aura-black dark:group-hover:text-aura-white transition-colors duration-300" />
                </div>
                <span className="text-aura-slate font-medium group-hover:text-aura-navy dark:group-hover:text-aura-silver transition-colors duration-300">7-14 Days Delivery</span>
              </div>
            </FadeIn>
            <FadeIn delay={600} className="w-full">
              <div className="flex flex-col items-center space-y-2 group">
                <div className="p-3 bg-white dark:bg-aura-black rounded-xl border border-aura-silver dark:border-aura-navy group-hover:border-aura-slate transition-colors duration-500 shadow-sm dark:shadow-none">
                  <Heart className="w-6 h-6 text-aura-slate dark:text-aura-silver group-hover:text-aura-black dark:group-hover:text-aura-white transition-colors duration-300" />
                </div>
                <span className="text-aura-slate font-medium group-hover:text-aura-navy dark:group-hover:text-aura-silver transition-colors duration-300">500+ Happy Customers</span>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;