import React, { useState } from 'react';
import { Link as LinkIcon, FileText, CheckCircle, Loader2 } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import FadeIn from './FadeIn';

type TabType = 'link' | 'description';

const RequestForm: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('link');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    productLink: '',
    description: '',
    name: '',
    phone: '',
    email: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      // Reset after showing success
      setTimeout(() => {
        setIsSuccess(false);
        setFormData({
          productLink: '',
          description: '',
          name: '',
          phone: '',
          email: ''
        });
      }, 3000);
    }, 1500);
  };

  return (
    <section id="request" className="py-24 relative overflow-hidden bg-aura-white dark:bg-aura-black transition-colors duration-500">
      {/* Background Blobs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-aura-silver/20 dark:bg-aura-navy/20 rounded-full blur-[100px] -z-10 animate-pulse" style={{ animationDuration: '6s' }} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-black text-aura-black dark:text-aura-white mb-4 tracking-tight">REQUEST AN ITEM</h2>
            <p className="text-aura-slate text-lg">
              Ready to order? Fill out the details below and we'll get back to you with a quote.
            </p>
          </FadeIn>
        </div>

        <FadeIn delay={200} direction="up">
          <div className="bg-aura-white dark:bg-aura-navy rounded-3xl border border-aura-silver dark:border-aura-slate/20 shadow-2xl overflow-hidden backdrop-blur-sm transition-colors duration-500">
            {/* Tabs */}
            <div className="grid grid-cols-2 border-b border-aura-silver dark:border-aura-slate/20">
              <button
                onClick={() => setActiveTab('link')}
                className={`p-6 text-center font-bold transition-all duration-300 flex items-center justify-center space-x-2 ${
                  activeTab === 'link' 
                  ? 'bg-aura-silver/20 dark:bg-aura-black/50 text-aura-black dark:text-aura-white' 
                  : 'text-aura-slate hover:text-aura-black dark:hover:text-aura-white hover:bg-aura-silver/10 dark:hover:bg-aura-black/30'
                }`}
              >
                <LinkIcon className="w-4 h-4" />
                <span>Paste Link</span>
              </button>
              <button
                onClick={() => setActiveTab('description')}
                className={`p-6 text-center font-bold transition-all duration-300 flex items-center justify-center space-x-2 ${
                  activeTab === 'description' 
                  ? 'bg-aura-silver/20 dark:bg-aura-black/50 text-aura-black dark:text-aura-white' 
                  : 'text-aura-slate hover:text-aura-black dark:hover:text-aura-white hover:bg-aura-silver/10 dark:hover:bg-aura-black/30'
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>Describe Item</span>
              </button>
            </div>

            <div className="p-8 md:p-12">
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Product Info Section */}
                <div className="space-y-6">
                  <h3 className="text-lg font-bold text-aura-navy dark:text-aura-white tracking-tight">1. Product Information</h3>
                  
                  <div className={`transition-all duration-500 ${activeTab === 'link' ? 'opacity-100 translate-x-0' : 'hidden opacity-0 -translate-x-4'}`}>
                    {activeTab === 'link' && (
                      <div>
                        <label className="block text-xs font-bold uppercase text-aura-slate mb-2">Product URL</label>
                        <input
                          type="url"
                          name="productLink"
                          required
                          placeholder="https://www.zara.com/product/..."
                          value={formData.productLink}
                          onChange={handleInputChange}
                          className="w-full bg-aura-white dark:bg-aura-black border border-aura-silver dark:border-aura-slate/30 rounded-xl px-4 py-4 text-aura-black dark:text-aura-white placeholder-aura-slate/50 focus:outline-none focus:border-aura-navy dark:focus:border-aura-white focus:ring-1 focus:ring-aura-navy dark:focus:ring-aura-white transition-all duration-300 font-medium"
                        />
                      </div>
                    )}
                  </div>
                  
                  <div className={`transition-all duration-500 ${activeTab === 'description' ? 'opacity-100 translate-x-0' : 'hidden opacity-0 translate-x-4'}`}>
                    {activeTab === 'description' && (
                      <div>
                        <label className="block text-xs font-bold uppercase text-aura-slate mb-2">Item Description</label>
                        <textarea
                          name="description"
                          required
                          rows={4}
                          placeholder="E.g., Black leather jacket from Zara, size M, men's collection..."
                          value={formData.description}
                          onChange={handleInputChange}
                          className="w-full bg-aura-white dark:bg-aura-black border border-aura-silver dark:border-aura-slate/30 rounded-xl px-4 py-4 text-aura-black dark:text-aura-white placeholder-aura-slate/50 focus:outline-none focus:border-aura-navy dark:focus:border-aura-white focus:ring-1 focus:ring-aura-navy dark:focus:ring-aura-white transition-all duration-300 font-medium resize-none"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Contact Info Section */}
                <div className="space-y-6">
                  <h3 className="text-lg font-bold text-aura-navy dark:text-aura-white tracking-tight">2. Contact Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold uppercase text-aura-slate mb-2">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full bg-aura-white dark:bg-aura-black border border-aura-silver dark:border-aura-slate/30 rounded-xl px-4 py-4 text-aura-black dark:text-aura-white focus:outline-none focus:border-aura-navy dark:focus:border-aura-white focus:ring-1 focus:ring-aura-navy dark:focus:ring-aura-white transition-all duration-300 font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-aura-slate mb-2">WhatsApp Number</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        placeholder="+256..."
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full bg-gray-50 dark:bg-aura-black border border-aura-silver dark:border-aura-slate/30 rounded-xl px-4 py-4 text-aura-black dark:text-aura-white placeholder-aura-slate/50 focus:outline-none focus:border-aura-navy dark:focus:border-aura-white focus:ring-1 focus:ring-aura-navy dark:focus:ring-aura-white transition-all duration-300 font-medium"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-aura-slate mb-2">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full bg-gray-50 dark:bg-aura-black border border-aura-silver dark:border-aura-slate/30 rounded-xl px-4 py-4 text-aura-black dark:text-aura-white focus:outline-none focus:border-aura-navy dark:focus:border-aura-white focus:ring-1 focus:ring-aura-navy dark:focus:ring-aura-white transition-all duration-300 font-medium"
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting || isSuccess}
                  className={`w-full py-4 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-[1.01] active:scale-[0.99] shadow-lg flex items-center justify-center space-x-2 ${
                    isSuccess
                      ? 'bg-green-500 text-white cursor-default'
                      : 'bg-aura-black hover:bg-aura-navy dark:bg-aura-white dark:hover:bg-aura-silver text-white dark:text-aura-black'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Processing...</span>
                    </>
                  ) : isSuccess ? (
                    <>
                      <CheckCircle className="w-6 h-6" />
                      <span>Request Submitted!</span>
                    </>
                  ) : (
                    <span>Send Request</span>
                  )}
                </button>
              </form>

              {/* Quick Contact Panel */}
              <div className="mt-10 pt-8 border-t border-aura-silver dark:border-aura-slate/20 text-center">
                <p className="text-aura-slate mb-6 text-sm">Or contact us directly for immediate assistance:</p>
                <div className="flex justify-center space-x-4">
                  <a
                    href={CONTACT_INFO.fullWhatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2.5 rounded-lg bg-aura-white hover:bg-aura-silver dark:bg-aura-black dark:hover:bg-aura-navy text-aura-navy dark:text-aura-silver border border-aura-silver dark:border-aura-slate/30 transition-colors duration-300 font-medium text-sm flex items-center hover:border-aura-black dark:hover:border-aura-white"
                  >
                    WhatsApp
                  </a>
                  <a
                    href={CONTACT_INFO.fullInstagramLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2.5 rounded-lg bg-gray-50 hover:bg-gray-100 dark:bg-aura-black dark:hover:bg-aura-navy text-aura-navy dark:text-aura-silver border border-aura-silver dark:border-aura-slate/30 transition-colors duration-300 font-medium text-sm flex items-center hover:border-aura-black dark:hover:border-aura-white"
                  >
                    Instagram
                  </a>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default RequestForm;