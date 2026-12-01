'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function CampaignInquiryForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, message }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not send message right now.');
      }

      setSubmitted(true);
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setSubmitted(false);
    setError('');
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="bg-[#e4efff]/55 border border-blue-200/70 rounded-3xl p-6 sm:p-8"
    >
      <h3 className="text-xl sm:text-2xl font-bold font-display text-[#0b1324] mb-1.5">
        Let&apos;s connect.
      </h3>
      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
        Share a few details and I&apos;ll get back to you shortly.
      </p>

      {submitted ? (
        <div className="bg-emerald-50/90 border border-emerald-200 rounded-2xl p-6 text-center space-y-2">
          <p className="text-sm font-bold text-emerald-900">Message Sent</p>
          <p className="text-xs text-emerald-800 leading-relaxed">
            Thank you, {name}! A confirmation has been sent to <span className="font-semibold">{email}</span> and I&apos;ll reach out shortly.
          </p>
          <button
            type="button"
            onClick={resetForm}
            className="mt-3 text-xs font-semibold text-emerald-700 hover:text-emerald-900 underline"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Your Name <span className="text-orange-600">*</span>
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name"
              className="w-full bg-white/90 border border-blue-200/70 rounded-xl px-3.5 py-2.5 text-sm text-[#0b1324] placeholder:text-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Email Address <span className="text-orange-600">*</span>
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full bg-white/90 border border-blue-200/70 rounded-xl px-3.5 py-2.5 text-sm text-[#0b1324] placeholder:text-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                WhatsApp / Phone
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full bg-white/90 border border-blue-200/70 rounded-xl px-3.5 py-2.5 text-sm text-[#0b1324] placeholder:text-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Details
            </label>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me a bit about what you're looking for..."
              className="w-full bg-white/90 border border-blue-200/70 rounded-xl px-3.5 py-2.5 text-sm text-[#0b1324] placeholder:text-slate-400 focus:outline-none focus:border-blue-500 transition-colors resize-none"
            />
          </div>

          {error && (
            <p className="text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#0b1324] hover:bg-blue-600 disabled:opacity-60 text-white py-3 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            {loading ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      )}
    </motion.div>
  );
}
