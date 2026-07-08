import { useState } from 'react';
import type { FormEvent, ChangeEvent, ReactNode } from 'react';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiClock, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import SEO from '@/components/ui/SEO';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import GlassCard from '@/components/ui/GlassCard';
import PageHeader from '@/components/layout/PageHeader';
import { socialLinks } from '@/data/social';

const budgetOptions = ['Under $10k', '$10k – $25k', '$25k – $75k', '$75k+'];
const serviceOptions = [
  'Video Production',
  'Branding & Identity',
  'Photography',
  'Web & Digital',
  'Social Media',
  'Motion & Animation',
];

interface FormState {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  message: string;
}

const initialState: FormState = {
  name: '',
  email: '',
  company: '',
  service: serviceOptions[0],
  budget: budgetOptions[0],
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState<FormState>(initialState);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field: keyof FormState) => (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Static site — no backend. In production, wire this up to an email
    // service (Formspree, Resend, etc.) or your own API endpoint.
    setSubmitted(true);
  };

  return (
    <>
      <SEO
        title="Contact"
        description="Get in touch with QF-Media to start your next video, branding, photography, or digital project."
      />

      <PageHeader
        eyebrow="Get In Touch"
        title="Tell us about the project."
        description="Fill out the form and we'll reply within one business day — or reach out directly using the details below."
      />

      <section className="py-20">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Form */}
            <div className="lg:col-span-7">
              <GlassCard viewfinder={false} hoverLift={false} className="!p-8 sm:!p-10">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col items-center justify-center py-16 text-center"
                  >
                    <FiCheckCircle className="text-5xl text-accent" />
                    <h3 className="mt-6 text-2xl text-white">Message sent.</h3>
                    <p className="mt-2 max-w-sm text-sm text-white/55">
                      Thanks for reaching out — we'll get back to you within one business day.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setForm(initialState);
                        setSubmitted(false);
                      }}
                      className="mt-6 font-mono text-xs tracking-[0.2em] text-accent uppercase hover:underline"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <Field label="Full Name">
                        <input
                          required
                          type="text"
                          value={form.name}
                          onChange={handleChange('name')}
                          placeholder="Jordan Lee"
                          className="qf-input"
                        />
                      </Field>
                      <Field label="Email">
                        <input
                          required
                          type="email"
                          value={form.email}
                          onChange={handleChange('email')}
                          placeholder="jordan@company.com"
                          className="qf-input"
                        />
                      </Field>
                    </div>

                    <Field label="Company">
                      <input
                        type="text"
                        value={form.company}
                        onChange={handleChange('company')}
                        placeholder="Company name"
                        className="qf-input"
                      />
                    </Field>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <Field label="Service Needed">
                        <select value={form.service} onChange={handleChange('service')} className="qf-input">
                          {serviceOptions.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </Field>
                      <Field label="Budget Range">
                        <select value={form.budget} onChange={handleChange('budget')} className="qf-input">
                          {budgetOptions.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </Field>
                    </div>

                    <Field label="Project Details">
                      <textarea
                        required
                        rows={5}
                        value={form.message}
                        onChange={handleChange('message')}
                        placeholder="Tell us a bit about the project, timeline, and goals..."
                        className="qf-input resize-none"
                      />
                    </Field>

                    <Button type="submit" variant="primary" className="w-full sm:w-auto">
                      Send Message
                    </Button>
                  </form>
                )}
              </GlassCard>
            </div>

            {/* Info */}
            <div className="lg:col-span-5 space-y-6">
              <GlassCard>
                <ul className="space-y-5">
                  <li className="flex items-start gap-3">
                    <FiMapPin className="mt-1 shrink-0 text-accent" />
                    <div>
                      <p className="text-sm text-white">Adress</p>
                      <p className="text-sm text-white/55">Phnom Penh, Cambodia</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <FiMail className="mt-1 shrink-0 text-accent" />
                    <div>
                      <p className="text-sm text-white">Email</p>
                      <a href="mailto:hello@qf-media.com" className="text-sm text-white/55 hover:text-accent">
                        huymouyheng@234.com
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <FiPhone className="mt-1 shrink-0 text-accent" />
                    <div>
                      <p className="text-sm text-white">Phone</p>
                      <a href="tel:+12125550148" className="text-sm text-white/55 hover:text-accent">
                        (+855)  96 374 9999
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <FiClock className="mt-1 shrink-0 text-accent" />
                    <div>
                      <p className="text-sm text-white">Hours</p>
                      <p className="text-sm text-white/55">Mon – Fri, 9am – 6pm</p>
                    </div>
                  </li>
                </ul>

                <div className="mt-7 flex items-center gap-3 border-t border-white/10 pt-6">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/65 transition-colors hover:border-accent hover:text-accent"
                    >
                      <social.icon size={14} />
                    </a>
                  ))}
                </div>
              </GlassCard>

              {/* Map placeholder */}
              <div className="qf-viewfinder relative h-64 overflow-hidden rounded-2xl border border-white/10 bg-card">
                <div className="absolute inset-0 bg-[linear-gradient(transparent_95%,rgba(255,255,255,0.06)_95%),linear-gradient(90deg,transparent_95%,rgba(255,255,255,0.06)_95%)] bg-[length:32px_32px]" />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                  <FiMapPin className="text-3xl text-accent" />
                  <p className="font-mono text-xs tracking-[0.2em] text-white/50 uppercase">
                    Phnom Penh, Cambodia
                  </p>
                </div>
                <span className="vf-br" aria-hidden="true" />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <style>{`
        .qf-input {
          width: 100%;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 0.75rem;
          padding: 0.75rem 1rem;
          font-size: 0.875rem;
          color: white;
          transition: border-color 0.2s ease;
        }
        .qf-input::placeholder { color: rgba(255,255,255,0.3); }
        .qf-input:focus {
          outline: none;
          border-color: #4F7CFF;
        }
        .qf-input option {
          background: #14253D;
        }
      `}</style>
    </>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block font-mono text-[11px] tracking-[0.15em] text-white/50 uppercase">
        {label}
      </span>
      {children}
    </label>
  );
}
