import { Link } from "react-router";
import { Droplet } from "lucide-react";

const columns = [
  {
    title: "Categorías",
    links: [
      { label: "Cocina", to: "/productos?categoria=cocina" },
      { label: "Baño", to: "/productos?categoria=bano" },
      { label: "Lavandería", to: "/productos?categoria=lavanderia" },
      { label: "Desinfectantes", to: "/productos?categoria=desinfectantes" },
    ],
  },
  {
    title: "Empresa",
    links: [
      { label: "Sobre Nosotros", to: "/nosotros" },
      { label: "Mi Cuenta", to: "/login" },
      { label: "Panel Admin", to: "/admin/productos" },
    ],
  },
];

function Footer() {
  return (
    <footer className="bg-primary text-surface">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="flex flex-col gap-3">
            <Link to="/" className="flex items-center gap-2">
              <Droplet size={20} />
              <span className="font-display text-lg font-bold">CleanWay</span>
            </Link>
            <p className="text-sm text-primary-container">
              Higiene moderna, segura y sustentable para cada espacio de tu
              hogar.
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="mb-3 text-sm font-semibold text-sky">
                {column.title}
              </h3>
              <ul className="flex flex-col gap-2">
                {column.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm transition-colors hover:text-sky"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="mb-3 text-sm font-semibold text-sky">
              Atención al cliente
            </h3>
            <ul className="flex flex-col gap-2 text-sm">
              <li>
                <a
                  href="mailto:hola@cleanway.com"
                  className="transition-colors hover:text-sky"
                >
                  hola@cleanway.com
                </a>
              </li>
              <li>Lun a Vie · 9:00 – 18:00</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-surface/20 pt-4 text-xs sm:flex-row sm:justify-between">
          <p>© 2026 CleanWay. Todos los derechos reservados.</p>
          <p>Envíos a todo el país</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;