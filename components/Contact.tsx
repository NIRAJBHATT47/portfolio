
import React, { useState } from 'react';
import { Phone, Mail, Linkedin, Send, CheckCircle2 } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Basic JS validation
    if (!formData.name || !formData.email || !formData.message) {
      setError('Please fill in all fields.');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setIsSent(false), 5000);
    }, 1500);
  };

  const contactInfo = [
    { icon: Phone, label: 'Phone', value: '9749319646', href: 'tel:9749319646' },
    { icon: Mail, label: 'Email', value: 'bhattniraj.9843@gmail.com', href: 'mailto:acharyaanil241@gmail.com' },
    { icon: Linkedin, label: 'LinkedIn', value: 'Niraj Bhatt', href: 'https://linkedin.com/in/anil-acharya-0898a420b' },
  ];

  return (
    <section id="contact" className="py-24 bg-slate-900/20">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-indigo-400 font-bold uppercase tracking-[0.2em] text-sm mb-4">Get In Touch</h2>
            <h3 className="text-4xl font-extrabold text-white mb-6">Let's Build Something Together</h3>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed">
              I'm always open to discussing new projects, creative ideas, or opportunities
              to be part of your vision. Feel free to reach out using the form or through
              my social links.
            </p>

            <div className="space-y-6">
              {contactInfo.map((info, idx) => (
                <a
                  key={idx}
                  href={info.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-6 p-6 glass-card rounded-[1.5rem] border-slate-800 hover:border-indigo-500/30 transition-all group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-indigo-600/10 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                    <info.icon size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase font-bold tracking-widest mb-1">{info.label}</p>
                    <p className="text-lg text-white font-medium">{info.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="glass-card p-8 md:p-12 rounded-[2.5rem] border-slate-800 shadow-2xl relative overflow-hidden">
            {isSent ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-20 animate-fade-in">
                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center text-green-500 mb-6">
                  <CheckCircle2 size={48} />
                </div>
                <h4 className="text-3xl font-bold text-white mb-2">Message Sent!</h4>
                <p className="text-slate-400">Thanks for reaching out, Niraj will get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-semibold text-slate-300 ml-1">Your Name</label>
                  <input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your full name"
                    className="w-full px-6 py-4 bg-slate-950 border border-slate-800 rounded-2xl focus:outline-none focus:border-indigo-500 text-white placeholder:text-slate-600 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-semibold text-slate-300 ml-1">Your Email</label>
                  <input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="example@email.com"
                    className="w-full px-6 py-4 bg-slate-950 border border-slate-800 rounded-2xl focus:outline-none focus:border-indigo-500 text-white placeholder:text-slate-600 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-semibold text-slate-300 ml-1">Your Message</label>
                  <textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="How can I help you today?"
                    className="w-full px-6 py-4 bg-slate-950 border border-slate-800 rounded-2xl focus:outline-none focus:border-indigo-500 text-white placeholder:text-slate-600 transition-all resize-none"
                  ></textarea>
                </div>

                {error && <p className="text-red-400 text-sm font-medium animate-bounce">{error}</p>}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-3 px-8 py-5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-2xl transition-all shadow-lg shadow-indigo-600/20 active:scale-[0.98]"
                >
                  {isSubmitting ? 'Processing...' : (
                    <>
                      Send Message
                      <Send size={20} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
