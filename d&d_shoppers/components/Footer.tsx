import React from 'react';
import { Mail, Phone, Instagram, MapPin, ShoppingBag } from 'lucide-react';
import { CONTACT_INFO, PARTNER_STORES } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-aura-white dark:bg-aura-black pt-20 pb-10 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="p-1 rounded-lg bg-transparent w-8 h-8 flex items-center justify-center overflow-hidden">
                <img src="/logo.png" alt="D&D logo" className="w-full h-full object-contain" />
              </div>
              <span className="text-lg font-bold text-aura-black dark:text-aura-white tracking-tight">
                D&D <span className="text-aura-slate">Shoppers</span>
              </span>
            </div>
            <p className="text-aura-slate text-sm leading-relaxed">
              Connecting Uganda with Europe's finest retail stores. We handle the shopping and shipping, so you don't have to.
            </p>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-aura-navy dark:text-aura-white font-bold mb-6 tracking-tight">Contact Us</h3>
            <ul className="space-y-4">
              <li>
                <a href={`mailto:${CONTACT_INFO.email}`} className="flex items-center space-x-3 text-aura-slate hover:text-aura-black dark:hover:text-aura-white transition-colors">
                  <Mail className="w-4 h-4" />
                  <span className="text-sm">{CONTACT_INFO.email}</span>
                </a>
              </li>
              <li>
                <a href={CONTACT_INFO.fullWhatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3 text-aura-slate hover:text-aura-black dark:hover:text-aura-white transition-colors">
                  <Phone className="w-4 h-4" />
                  <span className="text-sm">WhatsApp Support</span>
                </a>
              </li>
              <li>
                <a href={CONTACT_INFO.fullInstagramLink} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3 text-aura-slate hover:text-aura-black dark:hover:text-aura-white transition-colors">
                  <Instagram className="w-4 h-4" />
                  <span className="text-sm">@dnd_personnalshoppers</span>
                </a>
              </li>
              <li className="flex items-center space-x-3 text-aura-slate">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">Germany (Shipping to Uganda)</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-aura-navy dark:text-aura-white font-bold mb-6 tracking-tight">Quick Links</h3>
            <ul className="space-y-3">
              <li><a href="#how-it-works" className="text-sm text-aura-slate hover:text-aura-black dark:hover:text-aura-white transition-colors">How It Works</a></li>
              <li><a href="#stores" className="text-sm text-aura-slate hover:text-aura-black dark:hover:text-aura-white transition-colors">Browse Stores</a></li>
              <li><a href="#request" className="text-sm text-aura-slate hover:text-aura-black dark:hover:text-aura-white transition-colors">Request Item</a></li>
              <li><a href="#why-us" className="text-sm text-aura-slate hover:text-aura-black dark:hover:text-aura-white transition-colors">Why Choose Us</a></li>
            </ul>
          </div>

          {/* Popular Stores */}
          <div>
            <h3 className="text-aura-navy dark:text-aura-white font-bold mb-6 tracking-tight">Popular Stores</h3>
            <ul className="space-y-3">
              {PARTNER_STORES.slice(0, 5).map(store => (
                <li key={store.name}>
                  <a 
                    href={store.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-aura-slate hover:text-aura-black dark:hover:text-aura-white transition-colors"
                  >
                    Shop {store.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-aura-silver dark:border-aura-navy flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-aura-slate text-xs">
            © 2025 D&D Personal Shoppers Ltd. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href={CONTACT_INFO.fullWhatsappLink} target="_blank" rel="noopener noreferrer" className="text-aura-slate hover:text-aura-black dark:hover:text-aura-white transition-colors">
              <Phone className="w-4 h-4" />
            </a>
            <a href={CONTACT_INFO.fullInstagramLink} target="_blank" rel="noopener noreferrer" className="text-aura-slate hover:text-aura-black dark:hover:text-aura-white transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href={`mailto:${CONTACT_INFO.email}`} className="text-aura-slate hover:text-aura-black dark:hover:text-aura-white transition-colors">
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;