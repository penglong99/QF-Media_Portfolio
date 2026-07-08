import { useMemo, useState } from 'react';
import SEO from '@/components/ui/SEO';
import Container from '@/components/ui/Container';
import PageHeader from '@/components/layout/PageHeader';
import CategoryFilter from '@/components/portfolio/CategoryFilter';
import PortfolioGrid from '@/components/portfolio/PortfolioGrid';
import Lightbox from '@/components/portfolio/Lightbox';
import ContactCTA from '@/components/sections/ContactCTA';
import { portfolioItems, portfolioCategories } from '@/data/portfolio';
import type { PortfolioCategory } from '@/types';

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory | 'All'>('All');
  const [activeId, setActiveId] = useState<string | null>(null);

  const filtered = useMemo(
    () =>
      activeCategory === 'All'
        ? portfolioItems
        : portfolioItems.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  return (
    <>
      <SEO
        title="Portfolio"
        description="Browse QF-Media's portfolio of video production, branding, photography, web design, and social media work."
      />

      <PageHeader
        eyebrow="Our Work"
        title="The full reel."
        description={`${portfolioItems.length} projects across video, branding, photography, web, and social — filter by discipline below.`}
      />

      <section className="py-20">
        <Container>
          <CategoryFilter
            categories={portfolioCategories}
            active={activeCategory}
            onChange={setActiveCategory}
          />

          <div className="mt-12">
            <PortfolioGrid items={filtered} onOpen={(item) => setActiveId(item.id)} />
          </div>
        </Container>
      </section>

      <Lightbox
        items={filtered}
        activeId={activeId}
        onClose={() => setActiveId(null)}
        onNavigate={(id) => setActiveId(id)}
      />

      <ContactCTA />
    </>
  );
}
