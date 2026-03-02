import { Card, CardContent } from "@/components/ui/card";

export interface Product {
  name: string;
  features: string[];
  material: string;
  age: string;
  image: string;
}

const ProductCard = ({ product }: { product: Product }) => (
  <Card className="border bg-card shadow-sm transition-shadow hover:shadow-md">
    <CardContent className="space-y-4 p-6">
      <div className="relative w-full overflow-hidden rounded-md bg-secondary" style={{ aspectRatio: "3/4" }}>
        <img src={product.image} alt={product.name} className="h-full w-full object-contain object-center" loading="lazy" decoding="async" />
      </div>
      <h3 className="text-base font-semibold text-foreground">{product.name}</h3>
      <ul className="space-y-1">
        {product.features.map((f) => (
          <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            {f}
          </li>
        ))}
      </ul>
      <div className="space-y-1 text-sm text-muted-foreground">
        <p><span className="font-medium text-foreground">Material:</span> {product.material}</p>
        <p><span className="font-medium text-foreground">Age:</span> {product.age}</p>
      </div>
    </CardContent>
  </Card>
);

export default ProductCard;
