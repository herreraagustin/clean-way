import ProductCard  from "../components/product/ProductCard";
import { products } from "../data/products";

function Home() {
    return (
        <div className="mx-auto max-w-6xl px-6 py-8">
            <h1 className="text-3xl">Productos destacados</h1>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {products.map((product) => ( <ProductCard key={product.id} product={product} />
            ))}
            </div>
        </div>
    );
}

export default Home;