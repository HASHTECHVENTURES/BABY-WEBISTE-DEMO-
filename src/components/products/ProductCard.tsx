import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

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
      <div className="flex h-40 items-center justify-center rounded-md bg-secondary overflow-hidden">
        <img src={product.image} alt={product.name} className="h-full w-full object-cover" loading="lazy" />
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
      <Button variant="outline" size="sm" className="w-full" asChild>
        <Link to="/contact">View Details</Link>
      </Button>
    </CardContent>
  </Card>
);

export default ProductCard;
