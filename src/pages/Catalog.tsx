import { useSearchParams } from "react-router";
import { Search } from "lucide-react";
import Button from "../components/ui/button";
import Input from "../components/ui/input";
import ProductCard from "../components/product/ProductCard";
import { products } from "../data/products";
import { categories, categoryLabels } from "../types/product";
import type { Category } from "../types/product";

function isCategory(value: string | null): value is Category {
  return value !== null && categories.includes(value as Category);
}

function Catalog() {
  const [searchParams, setSearchParams] = useSearchParams();

  const categoryParam = searchParams.get("categoria");
  const activeCategory = isCategory(categoryParam) ? categoryParam : null;
  const query = searchParams.get("q") ?? "";

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === null || product.category === activeCategory;
    const matchesQuery = product.name
      .toLowerCase()
      .includes(query.trim().toLowerCase());
    return matchesCategory && matchesQuery;
  });

  function updateParam(key: string, value: string | null) {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    setSearchParams(next);
  }

  function clearFilters() {
    setSearchParams({});
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <h1 className="text-3xl">
        {activeCategory ? categoryLabels[activeCategory] : "Todos los productos"}
      </h1>
      <p className="mt-1 text-sm text-outline">
        {filteredProducts.length}{" "}
        {filteredProducts.length === 1 ? "producto" : "productos"}
      </p>

      {/* Filtros */}
      <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          <Button
            size="small"
            variant={activeCategory === null ? "primary" : "secondary"}
            onClick={() => updateParam("categoria", null)}
          >
            Todos
          </Button>
          {categories.map((category) => (
            <Button
              key={category}
              size="small"
              variant={activeCategory === category ? "primary" : "secondary"}
              onClick={() => updateParam("categoria", category)}
            >
              {categoryLabels[category]}
            </Button>
          ))}
        </div>

        <div className="w-full md:max-w-xs">
          <Input
            value={query}
            onChange={(event) => updateParam("q", event.target.value)}
            placeholder="Buscar por nombre..."
            icon={<Search size={16} />}
            aria-label="Buscar productos"
          />
        </div>
      </div>

      {/* Resultados */}
      {filteredProducts.length > 0 ? (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-12 flex flex-col items-center gap-3 text-center">
          <p className="text-lg font-semibold text-primary">
            No encontramos productos con esos filtros
          </p>
          <Button variant="secondary" onClick={clearFilters}>
            Limpiar filtros
          </Button>
        </div>
      )}
    </div>
  );
}

export default Catalog;