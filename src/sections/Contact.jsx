import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { FaEnvelope, FaPhone, FaLocationDot, FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import emailjs from '@emailjs/browser';
import Reveal3D from '../components/Reveal3D';
import Tilt3DCard from '../components/Tilt3DCard';

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_uz96rgn';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_shm5idp';
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '7RoGA3HIX-KaZVKia';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', title: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [invalidFields, setInvalidFields] = useState([]);
  const resetTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (invalidFields.includes(name)) {
      setInvalidFields((prev) => prev.filter((f) => f !== name));
    }
    if (status === 'error') {
      setStatus('idle');
      setErrorMessage('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (status === 'sending') return;

    const trimmed = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      title: formData.title.trim(),
      message: formData.message.trim(),
    };

    const newInvalidFields = [];
    if (!trimmed.name) newInvalidFields.push('name');
    if (!trimmed.email) newInvalidFields.push('email');
    if (!trimmed.title) newInvalidFields.push('title');
    if (!trimmed.message) newInvalidFields.push('message');

    if (newInvalidFields.length > 0) {
      setInvalidFields(newInvalidFields);
      setStatus('error');
      setErrorMessage('Please fill out all fields before sending.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmed.email)) {
      setInvalidFields(['email']);
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setStatus('sending');
    setErrorMessage('');

    emailjs
      .send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: trimmed.name,
          email: trimmed.email,
          title: trimmed.title,
          message: trimmed.message,
        },
        EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        setStatus('success');
        setFormData({ name: '', email: '', title: '', message: '' });
        setInvalidFields([]);
        if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
        resetTimerRef.current = setTimeout(() => setStatus('idle'), 5000);
      })
      .catch((error) => {
        console.error('EmailJS request failed:', error);
        setStatus('error');
        setErrorMessage('Failed to send message. Please verify network or try emailing directly.');
      });
  };

  const inputClass = (field) =>
    `w-full px-3.5 py-2.5 rounded-control border bg-paper text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 transition-colors duration-150 ${
      invalidFields.includes(field)
        ? 'border-negative focus:border-negative focus:ring-negative/20'
        : 'border-line-strong focus:border-accent focus:ring-accent/20'
    }`;

  return (
    <section id="contact" className="py-16 sm:py-20 md:py-28 border-t border-line relative">
      <div className="section-wrap">
        <div className="section-heading">
          <div>
            <span className="section-kicker">07 · Get in Touch</span>
            <h2 className="section-title">Contact</h2>
          </div>
        </div>

        {/* Inverted Split: Form Left, Direct Details Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Inquiry Form */}
          <div className="lg:col-span-7">
            <Reveal3D direction="left">
              <Tilt3DCard maxTilt={2.5} glareOpacity={0.07} scale={1.003}>
                <div className="card-3d p-5 sm:p-6 md:p-8">
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="contact-name" className="block text-xs font-semibold text-ink-secondary mb-2">
                          Your name
                        </label>
                        <input
                          type="text"
                          id="contact-name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          aria-invalid={invalidFields.includes('name')}
                          autoComplete="name"
                          placeholder="Enter your name"
                          className={inputClass('name')}
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-email" className="block text-xs font-semibold text-ink-secondary mb-2">
                          Email address
                        </label>
                        <input
                          type="email"
                          id="contact-email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          aria-invalid={invalidFields.includes('email')}
                          autoComplete="email"
                          placeholder="Enter your email"
                          className={inputClass('email')}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-title" className="block text-xs font-semibold text-ink-secondary mb-2">
                        Subject
                      </label>
                      <input
                        type="text"
                        id="contact-title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        aria-invalid={invalidFields.includes('title')}
                        placeholder="Subject of message"
                        className={inputClass('title')}
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-xs font-semibold text-ink-secondary mb-2">
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        aria-invalid={invalidFields.includes('message')}
                        placeholder="Write your message here"
                        className={`${inputClass('message')} resize-y min-h-[120px]`}
                      />
                    </div>

                    <AnimatePresence mode="wait">
                      {status === 'error' && (
                        <motion.div
                          key="error"
                          role="alert"
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.18 }}
                          className="p-3.5 rounded-control bg-negative-soft border border-negative/30 text-negative text-sm flex items-center gap-2.5"
                        >
                          <AlertCircle className="w-4 h-4 flex-shrink-0" strokeWidth={1.75} />
                          <span>{errorMessage}</span>
                        </motion.div>
                      )}

                      {status === 'success' && (
                        <motion.div
                          key="success"
                          role="status"
                          aria-live="polite"
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.18 }}
                          className="p-3.5 rounded-control bg-positive-soft border border-positive/30 text-positive text-sm flex items-center gap-2.5"
                        >
                          <CheckCircle2 className="w-4 h-4 flex-shrink-0" strokeWidth={1.75} />
                          <span>Your message was sent successfully.</span>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="btn-primary w-full"
                    >
                      {status === 'sending' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" strokeWidth={1.75} />
                          Sending message
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" strokeWidth={1.75} />
                          Send Message
                        </>
                      )}
                    </button>
                  </form>
                </div>
              </Tilt3DCard>
            </Reveal3D>
          </div>

          {/* Right Column: Direct Details */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal3D direction="right">
              <div className="space-y-3">
                <h3 className="font-display text-2xl md:text-3xl font-bold text-ink leading-tight tracking-[-0.02em]">
                  Let's discuss your next project.
                </h3>
                <p className="text-sm md:text-[15px] text-ink-secondary leading-relaxed">
                  Whether you have an opening, a question, or a project collaboration idea, feel free to reach out. I am highly responsive and available to connect.
                </p>
              </div>
            </Reveal3D>

            <div className="space-y-3">
              <Reveal3D direction="right" delay={0.05}>
                <Tilt3DCard maxTilt={6} glareOpacity={0.14} scale={1.015}>
                  <div className="card-3d p-4 flex items-center gap-3.5">
                    <span className="w-10 h-10 rounded-control bg-accent-soft border border-accent/25 text-accent inline-flex items-center justify-center flex-shrink-0">
                      <FaEnvelope className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs text-ink-muted">Email address</p>
                      <a
                        href="mailto:jagadeeshveeranki30@gmail.com"
                        className="text-[13px] sm:text-sm font-semibold text-ink hover:text-accent focus-ring rounded-tag transition-colors duration-150 break-all"
                      >
                        jagadeeshveeranki30@gmail.com
                      </a>
                    </div>
                  </div>
                </Tilt3DCard>
              </Reveal3D>

              <Reveal3D direction="right" delay={0.1}>
                <Tilt3DCard maxTilt={6} glareOpacity={0.14} scale={1.015}>
                  <div className="card-3d p-4 flex items-center gap-3.5">
                    <span className="w-10 h-10 rounded-control bg-accent-soft border border-accent/25 text-accent inline-flex items-center justify-center flex-shrink-0">
                      <FaPhone className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs text-ink-muted">Contact number</p>
                      <a
                        href="tel:+916302471838"
                        className="text-sm font-semibold text-ink hover:text-accent focus-ring rounded-tag tabular-nums transition-colors duration-150"
                      >
                        +91 6302471838
                      </a>
                    </div>
                  </div>
                </Tilt3DCard>
              </Reveal3D>

              <Reveal3D direction="right" delay={0.15}>
                <Tilt3DCard maxTilt={6} glareOpacity={0.14} scale={1.015}>
                  <div className="card-3d p-4 flex items-center gap-3.5">
                    <span className="w-10 h-10 rounded-control bg-accent-soft border border-accent/25 text-accent inline-flex items-center justify-center flex-shrink-0">
                      <FaLocationDot className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs text-ink-muted">Location</p>
                      <p className="text-sm font-semibold text-ink">
                        Eluru, Andhra Pradesh, India
                      </p>
                    </div>
                  </div>
                </Tilt3DCard>
              </Reveal3D>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 pt-1">
              <a
                href="https://github.com/jagadeeshveeranki36"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary flex-1 min-w-[120px] px-4 h-10 text-sm"
              >
                <FaGithub className="w-4 h-4" aria-hidden="true" />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/jagadeesh-veeranki-94a5b2300/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary flex-1 min-w-[120px] px-4 h-10 text-sm"
              >
                <FaLinkedinIn className="w-4 h-4" aria-hidden="true" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
