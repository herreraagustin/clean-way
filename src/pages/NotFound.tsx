import { Link } from "react-router";

function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 text-center">
      <h1 className="text-5xl">404</h1>
      <p className="mt-2">La página que buscás no existe.</p>
      <Link to="/" className="mt-4 inline-block font-semibold text-sky">
        Volver al inicio
      </Link>
    </div>
  );
}

export default NotFound;