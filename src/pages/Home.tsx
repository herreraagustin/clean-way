import CategoryCard from "../components/product/CategoryCard";
import ProductCard from "../components/product/ProductCard";
import { products } from "../data/products";
import { categories } from "../types/product";

function Home() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <section>
        <h2 className="text-2xl">Categorías principales</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <CategoryCard key={category} category={category} />
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl">Productos destacados</h2>
        <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;