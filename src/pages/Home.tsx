import { products } from "../data/products";
import { categoryLabels } from "../types/product";
import { formatPrice } from "../utils/FormatPrice";

function Home() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <h1 className="text-3xl">Productos de prueba</h1>
      <ul className="mt-4 flex flex-col gap-2">
        {products.map((product) => (
          <li key={product.id}>
            {product.name} · {categoryLabels[product.category]} ·{" "}
            {formatPrice(product.price)}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Home;