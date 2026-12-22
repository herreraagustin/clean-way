import { Link } from "react-router";
import { ArrowRight, Sparkles } from "lucide-react";
import Badge from "../components/ui/badge";
import Button from "../components/ui/button";
import CategoryCard from "../components/product/CategoryCard";
import ProductCard from "../components/product/ProductCard";
import { products } from "../data/products";
import { categories } from "../types/product";

function Home() {
  const featuredProducts = products.filter((product) => product.featured);

  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      {/* Hero */}
      <section className="grid items-center gap-8 overflow-hidden rounded-3xl border border-outline-variant bg-surface-low md:grid-cols-2">
        <div className="flex flex-col items-start gap-5 p-8 md:p-12">
          <Badge variant="info" icon={<Sparkles size={12} />}>
            Nueva línea eco-activa 2026
          </Badge>
          <h1 className="text-4xl md:text-5xl">
            Limpieza profunda para un hogar más fresco
          </h1>
          <p className="text-sm text-outline">
            Fórmulas dermatológicamente probadas y biodegradables que eliminan
            el 99,9% de bacterias sin dejar residuos agresivos en tus
            superficies.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/productos">
              <Button>
                Explorar productos <ArrowRight size={16} />
              </Button>
            </Link>
            <Link to="/nosotros">
              <Button variant="secondary">Conocé nuestra historia</Button>
            </Link>
          </div>
        </div>

        {/* Marcador de imagen: se reemplaza cuando tengamos la foto */}
        <div className="min-h-64 self-stretch bg-sky-container md:min-h-full" />
      </section>

      {/* Categorías */}
      <section className="mt-12">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl">Categorías principales</h2>
          <p className="hidden text-xs text-outline sm:block">
            Soluciones especializadas por espacio
          </p>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <CategoryCard key={category} category={category} />
          ))}
        </div>
      </section>

      {/* Destacados */}
      <section className="mt-12">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl">Productos destacados</h2>
            <p className="mt-1 text-xs text-outline">
              Los favoritos para mantener cada rincón impecable.
            </p>
          </div>
          <Badge variant="info">Envío gratis +$45</Badge>
        </div>
        <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;