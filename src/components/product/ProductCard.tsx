import { useState } from "react";
import { Link } from "react-router";
import { ImageOff } from "lucide-react";
import Badge from "../ui/badge";
import Button from "../ui/button";
import { categoryLabels } from "../../types/product";
import type { Product } from "../../types/product";
import { formatPrice } from "../../utils/FormatPrice";

interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article className="flex flex-col gap-3 rounded-2xl border border-outline-variant bg-surface p-3 shadow-sm">

      <div className="flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-sky-container">
        {imageFailed ? (
          <ImageOff size={40} className="text-outline" aria-hidden="true" />
        ) : (
          <img
            src={product.image}
            alt={product.name}
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2">
        <Badge className="self-start">{categoryLabels[product.category]}</Badge>
        <h3 className="text-sm font-semibold text-primary">{product.name}</h3>
        <p className="text-lg font-bold text-primary">
          {formatPrice(product.price)}
        </p>
      </div>

      <Link to={`/producto/${product.id}`} tabIndex={-1}>
        <Button fullWidth size="small" tabIndex={0}>
          Ver detalle
        </Button>
      </Link>
    </article>
  );
}

export default ProductCard;