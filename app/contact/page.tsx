'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const validate = () => {
    const nameHasNum = /\d/.test(form.name);
    if (nameHasNum) { setError('Name should not contain numbers'); return false; }
    if (!form.name.trim()) { setError('Name is required'); return false; }
    if (!form.email.match(/^[\w.-]+@[\w.-]+\.\w{2,}$/)) { setError('Invalid email address'); return false; }
    if (!form.message.trim()) { setError('Message is required'); return false; }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!validate()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500)); // Simulated delay
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div className="page-bg">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-12 px-4 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-orange-500/6 rounded-full blur-3xl" />
        <div className="max-w-3xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 glass-orange rounded-full px-4 py-2 mb-6 text-sm text-orange-300">
            ✉️ Get in Touch
          </div>
          <h1 className="text-5xl font-black font-['Sora'] text-white mb-4">
            Contact <span className="gradient-text">Us</span>
          </h1>
          <p className="text-gray-400 text-lg">Have a question or feedback? We&apos;d love to hear from you.</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 px-4 pb-24">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Info cards */}
            <div className="space-y-4">
              {[
                { emoji: '📍', title: 'Location', value: 'Bennett University, Plot No. 8-11, TechZone II, Greater Noida' },
                { emoji: '📞', title: 'Phone', value: '+91 1234567890' },
                { emoji: '✉️', title: 'Email', value: 'hello@campuscravings.com' },
                { emoji: '⏰', title: 'Hours', value: 'Mon–Sat: 8am – 10pm\nSun: 10am – 8pm' },
              ].map((info) => (
                <div key={info.title} className="glass rounded-2xl p-5 border border-white/10 flex items-start gap-4 card-hover">
                  <div className="w-10 h-10 glass-orange rounded-xl flex items-center justify-center text-xl flex-shrink-0">
                    {info.emoji}
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-sm">{info.title}</h4>
                    <p className="text-gray-400 text-sm mt-1 whitespace-pre-line">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              {submitted ? (
                <div className="glass rounded-3xl p-12 border border-white/10 flex flex-col items-center justify-center text-center h-full">
                  <div className="text-6xl mb-4">🎉</div>
                  <h3 className="text-2xl font-bold text-white mb-3">Message Sent!</h3>
                  <p className="text-gray-400 mb-6">We&apos;ll get back to you within 24 hours.</p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                    className="btn-primary"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <div className="glass rounded-3xl p-8 border border-white/10">
                  <h2 className="text-2xl font-bold text-white mb-6">Send a Message</h2>

                  {error && (
                    <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                      {error}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Full Name *</label>
                        <input
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          required
                          placeholder="Your name"
                          className="w-full px-4 py-3 glass rounded-xl text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-500/50 bg-white/5 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Email *</label>
                        <input
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          required
                          placeholder="you@email.com"
                          className="w-full px-4 py-3 glass rounded-xl text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-500/50 bg-white/5 transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Subject</label>
                      <select
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        className="w-full px-4 py-3 glass rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50 bg-[#1a1a1a] transition-all"
                      >
                        <option value="">Select a subject</option>
                        <option value="order">Order Issue</option>
                        <option value="feedback">Feedback</option>
                        <option value="partnership">Partnership</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Message *</label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        required
                        rows={6}
                        placeholder="Your message here..."
                        className="w-full px-4 py-3 glass rounded-xl text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-500/50 bg-white/5 transition-all resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-primary py-4 px-8 text-base flex items-center gap-2 disabled:opacity-50"
                    >
                      {loading ? (
                        <>
                          <svg className="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 12a8 8 0 018-8v8H4z" />
                          </svg>
                          Sending...
                        </>
                      ) : (
                        <>✈️ Send Message</>
                      )}
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
