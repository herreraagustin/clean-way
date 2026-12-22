import { Link } from "react-router";
import { ChefHat, Bath, Shirt, ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { categoryLabels } from "../../types/product";
import type { Category } from "../../types/product";

interface CategoryCardProps {
  category: Category;
}

const categoryInfo: Record<Category, { description: string; icon: LucideIcon }> = {
  cocina: { description: "Desengrasantes", icon: ChefHat },
  bano: { description: "Antisarro y gel", icon: Bath },
  lavanderia: { description: "Detergentes suaves", icon: Shirt },
  desinfectantes: { description: "Protección total", icon: ShieldCheck },
};

function CategoryCard({ category }: CategoryCardProps) {
  const { description, icon: Icon } = categoryInfo[category];

  return (
    <Link
      to={`/productos?categoria=${category}`}
      className="flex items-center gap-3 rounded-2xl border border-outline-variant bg-surface p-4 transition-colors hover:border-sky hover:bg-surface-low"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-container text-primary">
        <Icon size={20} />
      </span>
      <span className="flex flex-col">
        <span className="text-sm font-semibold text-primary">
          {categoryLabels[category]}
        </span>
        <span className="text-xs text-outline">{description}</span>
      </span>
    </Link>
  );
}

export default CategoryCard;