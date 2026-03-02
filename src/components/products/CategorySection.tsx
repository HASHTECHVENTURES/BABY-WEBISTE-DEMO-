import ProductCard, { type Product } from "./ProductCard";

interface CategoryProps {
  icon: React.ElementType;
  title: string;
  description: string;
  products: Product[];
  bg?: string;
}

const CategorySection = ({ icon: Icon, title, description, products: items, bg }: CategoryProps) => (
  <section className={`py-20 md:py-28 ${bg ?? ""}`}>
    <div className="container space-y-10">
      <div className="mx-auto max-w-2xl space-y-4 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent">
          <Icon className="h-7 w-7 text-primary" />
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">{title}</h2>
        <p className="leading-relaxed text-muted-foreground">{description}</p>
      </div>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => (
          <ProductCard key={p.name} product={p} />
        ))}
      </div>
    </div>
  </section>
);

export default CategorySection;
