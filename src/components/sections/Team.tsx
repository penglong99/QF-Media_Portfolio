import { motion } from 'framer-motion';
import { FiInstagram, FiLinkedin, FiTwitter } from 'react-icons/fi';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import { team } from '@/data/team';

export default function Team() {
  return (
    <section className="py-28 lg:py-36 bg-surface border-y border-white/5">
      <Container>
        <SectionHeading
          eyebrow="00:04 — The Crew"
          title="Small team. Senior hands on every project."
          description="No account layers between you and the people doing the work. You talk directly to the director, designer, or strategist on your project."
          align="left"
        />

        <div className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6 justify-items-center">
          {team.map((member, i) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: (i % 6) * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="group"
            >
              <div className="qf-viewfinder relative aspect-[3/4] overflow-hidden rounded-xl border border-white/10">
                <img
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-background/95 via-background/30 to-transparent p-4">
                  <div className="flex items-center gap-2 opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                    {member.social.linkedin && (
                      <a
                        href={member.social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} on LinkedIn`}
                        className="text-white/80 hover:text-accent"
                      >
                        <FiLinkedin size={14} />
                      </a>
                    )}
                    {member.social.twitter && (
                      <a
                        href={member.social.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} on Twitter`}
                        className="text-white/80 hover:text-accent"
                      >
                        <FiTwitter size={14} />
                      </a>
                    )}
                    {member.social.instagram && (
                      <a
                        href={member.social.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} on Instagram`}
                        className="text-white/80 hover:text-accent"
                      >
                        <FiInstagram size={14} />
                      </a>
                    )}
                  </div>
                </div>
                <span className="vf-br" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-base text-white">{member.name}</h3>
              <p className="font-mono text-[10px] tracking-[0.15em] text-white/45 uppercase">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
