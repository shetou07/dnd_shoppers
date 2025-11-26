import React from 'react';
import { ExternalLink, ShoppingCart } from 'lucide-react';
import { PARTNER_STORES, MORE_STORES } from '../constants';
import { Store } from '../types';
import FadeIn from './FadeIn';

const StoreCard: React.FC<{ store: Store }> = ({ store }) => (
  <a
    href={store.url}
    target="_blank"
    rel="noopener noreferrer"
    className="group relative flex flex-col items-center justify-center p-8 bg-aura-white dark:bg-aura-navy rounded-2xl border border-aura-silver dark:border-aura-slate/20 hover:border-aura-navy/20 dark:hover:border-aura-white/30 transition-all duration-500 hover:transform hover:-translate-y-2 shadow-lg hover:shadow-xl dark:shadow-none dark:hover:shadow-aura-white/5 overflow-hidden h-full"
  >
    {/* Background Gradient on Hover */}
    <div className={`absolute inset-0 opacity-0 group-hover:opacity-5 bg-aura-black dark:bg-aura-white transition-opacity duration-500`} />
    
    {/* Avatar / Icon Placeholder */}
    <div className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-aura-navy dark:text-aura-white mb-6 bg-aura-silver/20 dark:bg-aura-black border border-aura-silver dark:border-aura-slate/30 shadow-inner relative z-10 group-hover:scale-110 transition-transform duration-500`}>
      {store.name.charAt(0)}
    </div>
    
    <h3 className="text-lg font-bold text-aura-navy dark:text-aura-white relative z-10 tracking-tight">{store.name}</h3>
    
    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-x-2 group-hover:translate-x-0">
      <ExternalLink className="w-4 h-4 text-aura-navy dark:text-aura-white" />
    </div>
  </a>
);

const CompactStoreCard: React.FC<{ store: Store }> = ({ store }) => (
  <a
    href={store.url}
    target="_blank"
    rel="noopener noreferrer"
    className="group flex items-center space-x-3 p-3 rounded-lg hover:bg-aura-white/50 dark:hover:bg-aura-navy transition-colors duration-300 border border-transparent hover:border-aura-silver dark:hover:border-aura-slate/30"
  >
    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-aura-white dark:text-aura-black bg-aura-navy dark:bg-aura-silver group-hover:bg-aura-black dark:group-hover:bg-aura-white transition-colors duration-300`}>
      {store.name.charAt(0)}
    </div>
    <span className="text-aura-navy dark:text-aura-silver group-hover:text-aura-black dark:group-hover:text-aura-white text-sm font-medium transition-colors duration-300">{store.name}</span>
  </a>
);

const StoresSection: React.FC = () => {
  return (
    <section id="stores" className="py-24 relative bg-gray-50 dark:bg-aura-black transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-black text-aura-black dark:text-aura-white mb-6 tracking-tight">PARTNER STORES</h2>
          </FadeIn>
          <FadeIn delay={100}>
            <p className="text-aura-slate dark:text-aura-slate max-w-2xl mx-auto text-lg">
              Shop directly from major European retailers. Click any store to browse their collection, then <a href="#request" className="text-aura-navy dark:text-aura-white underline decoration-aura-slate/50 hover:decoration-aura-navy dark:hover:decoration-aura-white underline-offset-4 transition-all">send us the link</a> to what you want.
            </p>
          </FadeIn>
        </div>

        {/* Featured Stores Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-16">
          {PARTNER_STORES.map((store, index) => (
            <FadeIn key={store.name} delay={index * 50} className="h-full">
              <StoreCard store={store} />
            </FadeIn>
          ))}
        </div>

        {/* Extended Stores */}
        <FadeIn delay={300} direction="none">
          <div className="bg-aura-silver/10 dark:bg-aura-navy/30 rounded-3xl p-8 md:p-12 border border-aura-silver dark:border-aura-navy backdrop-blur-sm shadow-sm dark:shadow-none">
            <h3 className="text-xl font-bold text-aura-navy dark:text-aura-white mb-8 flex items-center tracking-tight">
              <ShoppingCart className="w-5 h-5 text-aura-navy dark:text-aura-white mr-3" />
              More European Stores
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-4">
              {MORE_STORES.map((store) => (
                <CompactStoreCard key={store.name} store={store} />
              ))}
            </div>
            <div className="mt-8 pt-8 border-t border-aura-silver dark:border-aura-slate/20 text-center">
              <p className="text-aura-slate text-sm">
                Can't find your store? No problem! <a href="#request" className="font-bold text-aura-navy dark:text-aura-white hover:underline">Send us any European store link</a> and we'll shop for you.
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default StoresSection;