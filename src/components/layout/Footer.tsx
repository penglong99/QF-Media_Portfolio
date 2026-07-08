import { Link } from 'react-router-dom';
import { FiArrowUpRight, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import Container from '@/components/ui/Container';
import { navItems } from '@/data/nav';
import { services } from '@/data/services';
import { socialLinks } from '@/data/social';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 bg-surface">
      <Container className="pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-4">
            <Link to="/" className="font-display text-3xl tracking-wider">
              QF<span className="text-accent">—</span>Media
            </Link>
            <p className="mt-4 text-sm text-white/55 leading-relaxed max-w-xs">
              A creative media agency producing cinematic film, brand identity, and digital work for
              ambitious companies.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/70 transition-colors hover:border-accent hover:text-accent"
                >
                  <social.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-2">
            <h4 className="qf-eyebrow !text-white/80">Site</h4>
            <ul className="mt-5 space-y-3">
              {navItems.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="text-sm text-white/55 hover:text-accent transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="md:col-span-3">
            <h4 className="qf-eyebrow !text-white/80">Services</h4>
            <ul className="mt-5 space-y-3">
              {services.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link
                    to="/services"
                    className="text-sm text-white/55 hover:text-accent transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <h4 className="qf-eyebrow !text-white/80">Contact</h4>
            <ul className="mt-5 space-y-4">
              <li className="flex items-start gap-3 text-sm text-white/55">
                <FiMapPin className="mt-0.5 shrink-0 text-accent" />
                <span>Phnom Penh</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-white/55">
                <FiMail className="shrink-0 text-accent" />
                <a href="mailto:hello@qf-media.com" className="hover:text-accent transition-colors">
                  hello@qf-media.com
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-white/55">
                <FiPhone className="shrink-0 text-accent" />
                <a href="tel:855 96 374 9999" className="hover:text-accent transition-colors">
                  (+855)  96 374 9999
                </a>
              </li>
            </ul>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:gap-2.5 transition-all"
            >
              Start a project <FiArrowUpRight />
            </Link>
          </div>
        </div>

        <div className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-8">
          <p className="font-mono text-xs tracking-wide text-white/35">
            © {year} QF-Media. All rights reserved.
          </p>
          <p className="font-mono text-xs tracking-wide text-white/35">Crafted in Cambodia</p>
        </div>
      </Container>
    </footer>
  );
}
