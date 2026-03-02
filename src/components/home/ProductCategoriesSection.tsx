import { Baby, Droplets, SmilePlus } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const categories = [
  {
    icon: Baby,
    title: "Feeding Bottles",
    description:
      "Safe, BPA-free feeding bottles designed for comfort, durability, and anti-colic performance.",
  },
  {
    icon: Droplets,
    title: "Nipples",
    description:
      "High-quality silicone and rubber nipples crafted for natural flow and safety.",
  },
  {
    icon: SmilePlus,
    title: "Oral Hygiene",
    description:
      "Gentle baby oral brushes designed to support early dental care and healthy smiles.",
  },
];

const ProductCard = ({
  cat,
  delay,
}: {
  cat: (typeof categories)[0];
  delay: number;
}) => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <div
      ref={ref}
      className="group flex flex-col items-center gap-5 rounded-2xl bg-white p-10 text-center transition-all duration-500"
      style={{
        border: '1px solid #e8e0d0',
        boxShadow: '0 4px 30px rgba(0,0,0,0.06)',
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
        transitionDelay: `${delay}s`,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-8px)';
        e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.12)';
        e.currentTarget.style.borderColor = '#c9a84c';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 4px 30px rgba(0,0,0,0.06)';
        e.currentTarget.style.borderColor = '#e8e0d0';
      }}
    >
      <div
        className="flex h-16 w-16 items-center justify-center rounded-full"
        style={{ background: 'rgba(201,168,76,0.12)' }}
      >
        <cat.icon className="h-8 w-8" style={{ color: '#c9a84c' }} />
      </div>
      <h3
        className="font-display text-2xl font-semibold"
        style={{ color: '#1a1f36' }}
      >
        {cat.title}
      </h3>
      <p
        className="text-[15px] leading-relaxed"
        style={{ color: '#64748b', fontFamily: "'DM Sans', sans-serif" }}
      >
        {cat.description}
      </p>
    </div>
  );
};

const ProductCategoriesSection = () => {
  const { ref: headRef, isVisible: headVisible } = useScrollReveal();

  return (
    <section className="py-20 md:py-28" style={{ background: '#ffffff' }}>
      <div className="container space-y-12 text-center">
        <div
          ref={headRef}
          className="mx-auto max-w-2xl space-y-4 transition-all duration-700"
          style={{
            opacity: headVisible ? 1 : 0,
            transform: headVisible ? 'translateY(0)' : 'translateY(40px)',
          }}
        >
          <h2
            className="font-display text-4xl font-bold tracking-tight md:text-[48px] md:leading-[1.15]"
            style={{ color: '#1a1f36' }}
          >
            Our Product Categories
          </h2>
          <div className="mx-auto mt-4 h-[2px] w-[80px]" style={{ background: '#c9a84c' }} />
          <p
            className="mt-4 text-[17px] leading-[1.9]"
            style={{ color: '#64748b', fontFamily: "'DM Sans', sans-serif" }}
          >
            We manufacture a comprehensive range of infant feeding and baby care
            products under our trusted brand portfolio.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat, i) => (
            <ProductCard key={cat.title} cat={cat} delay={i * 0.15} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductCategoriesSection;
