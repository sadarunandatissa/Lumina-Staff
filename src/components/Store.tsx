/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  Truck, 
  ShieldCheck, 
  Smartphone, 
  Leaf, 
  ChevronDown, 
  CheckCircle2, 
  AlertCircle,
  Package,
  CreditCard,
  MapPin,
  Mail,
  Phone,
  User,
  MessageSquare,
  Lock
} from 'lucide-react';
import { createClient } from '@supabase/supabase-js';
import { STORE_CONFIG, BENEFITS, FAQ } from '../constants';

const supabase = createClient(STORE_CONFIG.SUPABASE_URL, STORE_CONFIG.SUPABASE_PUBLISHABLE_KEY);

const IconMap: Record<string, React.ReactNode> = {
  ShieldCheck: <ShieldCheck className="w-6 h-6" />,
  Smartphone: <Smartphone className="w-6 h-6" />,
  Leaf: <Leaf className="w-6 h-6" />,
};

export default function Store({ onAdminClick }: { onAdminClick: () => void }) {
  const [formData, setFormData] = useState({
    customer_name: '',
    phone: '',
    email: '',
    city: '',
    address: '',
    country: STORE_CONFIG.DEFAULT_COUNTRY,
    product_variant: STORE_CONFIG.VARIANTS[0],
    quantity: 1,
    notes: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.customer_name.trim()) newErrors.customer_name = 'Name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const { error } = await supabase
        .from('orders')
        .insert([
          {
            ...formData,
            product_name: STORE_CONFIG.PRODUCT_NAME,
            status: 'pending',
          },
        ]);

      if (error) throw error;

      setSubmitStatus('success');
      setFormData({
        customer_name: '',
        phone: '',
        email: '',
        city: '',
        address: '',
        country: STORE_CONFIG.DEFAULT_COUNTRY,
        product_variant: STORE_CONFIG.VARIANTS[0],
        quantity: 1,
        notes: '',
      });
    } catch (err) {
      console.error('Error submitting order:', err);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const totalPrice = formData.quantity * STORE_CONFIG.PRICE_PER_UNIT;

  return (
    <div className="min-h-screen pastel-gradient selection:bg-blue-100">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-200">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-900">{STORE_CONFIG.STORE_NAME}</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => scrollToSection('how-it-works')}
              className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
            >
              How COD Works
            </button>
            <button 
              onClick={() => scrollToSection('faq')}
              className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
            >
              FAQ
            </button>
            <button 
              onClick={() => scrollToSection('order-form')}
              className="px-5 py-2 bg-slate-900 text-white text-sm font-semibold rounded-full hover:bg-slate-800 transition-all shadow-md active:scale-95"
            >
              Order Now
            </button>
          </nav>
          <button 
            onClick={() => scrollToSection('order-form')}
            className="md:hidden p-2 text-slate-900"
          >
            <ShoppingBag className="w-6 h-6" />
          </button>
        </div>
      </header>

      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-32 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider mb-6">
                  <Truck className="w-3.5 h-3.5" />
                  Free Cash on Delivery
                </div>
                <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-[1.1] mb-6 tracking-tight">
                  {STORE_CONFIG.PRODUCT_NAME}
                </h1>
                <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-lg">
                  {STORE_CONFIG.PRODUCT_DESCRIPTION}
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button 
                    onClick={() => scrollToSection('order-form')}
                    className="px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 flex items-center justify-center gap-2 group active:scale-95"
                  >
                    Order Now - {STORE_CONFIG.CURRENCY_SYMBOL}{STORE_CONFIG.PRICE_PER_UNIT}
                    <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
                  </button>
                  <button 
                    onClick={() => scrollToSection('how-it-works')}
                    className="px-8 py-4 bg-white text-slate-900 font-bold rounded-2xl border border-slate-200 hover:bg-slate-50 transition-all flex items-center justify-center active:scale-95"
                  >
                    How it Works
                  </button>
                </div>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <div className="aspect-square rounded-[3rem] bg-gradient-to-br from-blue-100 to-indigo-50 overflow-hidden shadow-2xl border-8 border-white">
                  <img 
                    src={`https://picsum.photos/seed/product/800/800`} 
                    alt={STORE_CONFIG.PRODUCT_NAME}
                    className="w-full h-full object-cover mix-blend-multiply opacity-90"
                    referrerPolicy="no-referrer"
                  />
                </div>
                {/* Floating Badge */}
                <div className="absolute -bottom-6 -left-6 glass-card p-6 rounded-3xl shadow-xl max-w-[200px]">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                    </div>
                    <span className="font-bold text-slate-900">Verified Quality</span>
                  </div>
                  <p className="text-xs text-slate-500">Trusted by over 10,000+ happy customers worldwide.</p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Why Choose Us?</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">We focus on delivering the best experience from the moment you order until it arrives at your door.</p>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-8">
            {BENEFITS.map((benefit, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -5 }}
                className="p-8 rounded-3xl bg-slate-50 border border-slate-100 transition-all"
              >
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm text-blue-600 mb-6">
                  {IconMap[benefit.icon]}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{benefit.title}</h3>
                <p className="text-slate-600 leading-relaxed">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* How COD Works */}
        <section id="how-it-works" className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">How Cash on Delivery Works</h2>
              <p className="text-slate-500">No credit card? No problem. Pay when you receive.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-12 relative">
              {/* Connector Line */}
              <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-slate-200 -translate-y-1/2 z-0" />
              
              {[
                { step: "01", title: "Place Order", desc: "Fill out the order form with your delivery details.", icon: <Package className="w-6 h-6" /> },
                { step: "02", title: "We Ship", desc: "We process and ship your product within 24 hours.", icon: <Truck className="w-6 h-6" /> },
                { step: "03", title: "Pay at Door", desc: "Pay the delivery person in cash when you get it.", icon: <CreditCard className="w-6 h-6" /> }
              ].map((item, idx) => (
                <div key={idx} className="relative z-10 flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-xl shadow-blue-200 mb-6 border-4 border-white">
                    {item.icon}
                  </div>
                  <span className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-2">Step {item.step}</span>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-500 text-sm max-w-[200px]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Order Form Section */}
        <section id="order-form" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-5 gap-12">
              {/* Form Side */}
              <div className="lg:col-span-3">
                <div className="mb-10">
                  <h2 className="text-3xl font-bold text-slate-900 mb-4">Complete Your Order</h2>
                  <p className="text-slate-500">Fill in your details below to secure your {STORE_CONFIG.PRODUCT_NAME}.</p>
                </div>

                <AnimatePresence mode="wait">
                  {submitStatus === 'success' ? (
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="p-8 rounded-3xl bg-emerald-50 border border-emerald-100 text-center"
                    >
                      <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center text-white mx-auto mb-6 shadow-lg shadow-emerald-200">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <h3 className="text-2xl font-bold text-emerald-900 mb-2">Order Successful!</h3>
                      <p className="text-emerald-700 mb-6">Thank you for your purchase. We'll contact you shortly to confirm your delivery.</p>
                      <button 
                        onClick={() => setSubmitStatus('idle')}
                        className="px-6 py-3 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-all"
                      >
                        Place Another Order
                      </button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      {submitStatus === 'error' && (
                        <div className="p-4 rounded-xl bg-red-50 border border-red-100 flex items-center gap-3 text-red-700">
                          <AlertCircle className="w-5 h-5 flex-shrink-0" />
                          <p className="text-sm font-medium">Something went wrong. Please try again or contact support.</p>
                        </div>
                      )}

                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                            <User className="w-4 h-4 text-slate-400" /> Full Name
                          </label>
                          <input 
                            type="text"
                            placeholder="John Doe"
                            className={`w-full px-4 py-3 rounded-xl border ${errors.customer_name ? 'border-red-300 bg-red-50' : 'border-slate-200'} focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all`}
                            value={formData.customer_name}
                            onChange={(e) => setFormData({...formData, customer_name: e.target.value})}
                          />
                          {errors.customer_name && <p className="text-xs font-medium text-red-500">{errors.customer_name}</p>}
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                            <Phone className="w-4 h-4 text-slate-400" /> Phone Number
                          </label>
                          <input 
                            type="tel"
                            placeholder="+1 (555) 000-0000"
                            className={`w-full px-4 py-3 rounded-xl border ${errors.phone ? 'border-red-300 bg-red-50' : 'border-slate-200'} focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all`}
                            value={formData.phone}
                            onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          />
                          {errors.phone && <p className="text-xs font-medium text-red-500">{errors.phone}</p>}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                          <Mail className="w-4 h-4 text-slate-400" /> Email Address
                        </label>
                        <input 
                          type="email"
                          placeholder="john@example.com"
                          className={`w-full px-4 py-3 rounded-xl border ${errors.email ? 'border-red-300 bg-red-50' : 'border-slate-200'} focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all`}
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                        />
                        {errors.email && <p className="text-xs font-medium text-red-500">{errors.email}</p>}
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-slate-400" /> City
                          </label>
                          <input 
                            type="text"
                            placeholder="New York"
                            className={`w-full px-4 py-3 rounded-xl border ${errors.city ? 'border-red-300 bg-red-50' : 'border-slate-200'} focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all`}
                            value={formData.city}
                            onChange={(e) => setFormData({...formData, city: e.target.value})}
                          />
                          {errors.city && <p className="text-xs font-medium text-red-500">{errors.city}</p>}
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-slate-400" /> Country
                          </label>
                          <select 
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white"
                            value={formData.country}
                            onChange={(e) => setFormData({...formData, country: e.target.value})}
                          >
                            <option value="United States">United States</option>
                            <option value="Canada">Canada</option>
                            <option value="United Kingdom">United Kingdom</option>
                            <option value="Australia">Australia</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-slate-400" /> Full Delivery Address
                        </label>
                        <textarea 
                          rows={3}
                          placeholder="Street name, building number, apartment..."
                          className={`w-full px-4 py-3 rounded-xl border ${errors.address ? 'border-red-300 bg-red-50' : 'border-slate-200'} focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none`}
                          value={formData.address}
                          onChange={(e) => setFormData({...formData, address: e.target.value})}
                        />
                        {errors.address && <p className="text-xs font-medium text-red-500">{errors.address}</p>}
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                            <Package className="w-4 h-4 text-slate-400" /> Select Variant
                          </label>
                          <select 
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white"
                            value={formData.product_variant}
                            onChange={(e) => setFormData({...formData, product_variant: e.target.value})}
                          >
                            {STORE_CONFIG.VARIANTS.map((v, i) => (
                              <option key={i} value={v}>{v}</option>
                            ))}
                          </select>
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                            <ShoppingBag className="w-4 h-4 text-slate-400" /> Quantity
                          </label>
                          <div className="flex items-center gap-4">
                            <button 
                              type="button"
                              onClick={() => setFormData({...formData, quantity: Math.max(1, formData.quantity - 1)})}
                              className="w-12 h-12 flex items-center justify-center rounded-xl border border-slate-200 hover:bg-slate-50 font-bold text-xl"
                            >
                              -
                            </button>
                            <span className="w-8 text-center font-bold text-lg">{formData.quantity}</span>
                            <button 
                              type="button"
                              onClick={() => setFormData({...formData, quantity: formData.quantity + 1})}
                              className="w-12 h-12 flex items-center justify-center rounded-xl border border-slate-200 hover:bg-slate-50 font-bold text-xl"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                          <MessageSquare className="w-4 h-4 text-slate-400" /> Order Notes (Optional)
                        </label>
                        <textarea 
                          rows={2}
                          placeholder="Any special instructions for delivery?"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
                          value={formData.notes}
                          onChange={(e) => setFormData({...formData, notes: e.target.value})}
                        />
                      </div>

                      <button 
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed active:scale-[0.98]"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Processing...
                          </>
                        ) : (
                          <>
                            Confirm Order - {STORE_CONFIG.CURRENCY_SYMBOL}{totalPrice}
                            <CheckCircle2 className="w-5 h-5" />
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </AnimatePresence>
              </div>

              {/* Summary Side */}
              <div className="lg:col-span-2">
                <div className="glass-card p-8 rounded-[2rem] sticky top-24">
                  <h3 className="text-xl font-bold text-slate-900 mb-6">Order Summary</h3>
                  
                  <div className="flex gap-4 mb-6 pb-6 border-b border-slate-100">
                    <div className="w-20 h-20 bg-slate-100 rounded-2xl overflow-hidden flex-shrink-0">
                      <img 
                        src={`https://picsum.photos/seed/product/200/200`} 
                        alt={STORE_CONFIG.PRODUCT_NAME}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm mb-1">{STORE_CONFIG.PRODUCT_NAME}</h4>
                      <p className="text-xs text-slate-500 mb-2">Variant: {formData.product_variant}</p>
                      <p className="text-sm font-bold text-blue-600">{STORE_CONFIG.CURRENCY_SYMBOL}{STORE_CONFIG.PRICE_PER_UNIT}</p>
                    </div>
                  </div>

                  <div className="space-y-4 mb-8">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Subtotal ({formData.quantity} item)</span>
                      <span className="font-medium text-slate-900">{STORE_CONFIG.CURRENCY_SYMBOL}{totalPrice}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Shipping</span>
                      <span className="font-bold text-emerald-600 uppercase text-xs tracking-wider">Free</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Payment Method</span>
                      <span className="font-medium text-slate-900">Cash on Delivery</span>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-100 flex justify-between items-center mb-8">
                    <span className="text-lg font-bold text-slate-900">Total</span>
                    <span className="text-2xl font-extrabold text-blue-600">{STORE_CONFIG.CURRENCY_SYMBOL}{totalPrice}</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-blue-50 border border-blue-100 flex gap-3">
                    <ShieldCheck className="w-5 h-5 text-blue-600 flex-shrink-0" />
                    <p className="text-xs text-blue-800 leading-relaxed">
                      <strong>Secure Checkout:</strong> Your data is protected. You only pay when you receive the product.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-24 bg-slate-50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
              <p className="text-slate-500">Everything you need to know about our product and service.</p>
            </div>
            <div className="space-y-4">
              {FAQ.map((item, idx) => (
                <details key={idx} className="group glass-card rounded-2xl overflow-hidden border border-slate-200">
                  <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                    <span className="font-bold text-slate-900">{item.question}</span>
                    <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform" />
                  </summary>
                  <div className="px-6 pb-6 text-slate-600 leading-relaxed">
                    {item.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white py-12 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center">
                <ShoppingBag className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-lg text-slate-900">{STORE_CONFIG.STORE_NAME}</span>
            </div>
            <div className="flex gap-8 text-sm font-medium text-slate-500">
              <button onClick={() => scrollToSection('how-it-works')} className="hover:text-blue-600 transition-colors">How it Works</button>
              <button onClick={() => scrollToSection('faq')} className="hover:text-blue-600 transition-colors">FAQ</button>
              <button onClick={() => scrollToSection('order-form')} className="hover:text-blue-600 transition-colors">Order Now</button>
              <button onClick={onAdminClick} className="flex items-center gap-1 hover:text-blue-600 transition-colors">
                <Lock className="w-3 h-3" /> Admin
              </button>
            </div>
            <p className="text-sm text-slate-400">© 2026 {STORE_CONFIG.STORE_NAME}. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
