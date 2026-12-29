import { useState } from "react";
import type { FormEvent } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router";
import { Droplet, Menu, Search, ShoppingCart, User, X } from "lucide-react";
import Input from "../ui/input";

const navLinks = [
  { label: "Cocina", to: "/productos?categoria=cocina" },
  { label: "Baño", to: "/productos?categoria=bano" },
  { label: "Lavandería", to: "/productos?categoria=lavanderia" },
  { label: "Desinfectantes", to: "/productos?categoria=desinfectantes" },
  { label: "Nosotros", to: "/nosotros" },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const cartCount = 2; 

  const location = useLocation();
  const currentUrl = location.pathname + location.search;

  const navigate = useNavigate();
  const [searchText, setSearchText] = useState("");

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = searchText.trim();
    navigate(text ? `/productos?q=${encodeURIComponent(text)}` : "/productos");
    setMenuOpen(false);
  }

  const getLinkClasses = (to: string) =>
    [
      "text-sm font-semibold transition-colors hover:text-sky",
      currentUrl === to ? "text-sky" : "text-primary",
    ].join(" ");

  return (
    <header className="sticky top-0 z-50 border-b border-outline-variant bg-surface">
      <div className="mx-auto flex max-w-6xl items-center gap-6 px-6 py-3">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-surface">
            <Droplet size={18} />
          </span>
          <span className="font-display text-lg font-bold text-primary">
            CleanWay
          </span>
        </Link>

        <form
          onSubmit={handleSearch}
          role="search"
          className="hidden max-w-xs flex-1 md:block"
        >
          <Input
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
            placeholder="Buscar limpiadores, desinfectantes..."
            icon={<Search size={16} />}
            aria-label="Buscar productos"
          />
        </form>

        <nav className="ml-auto hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={getLinkClasses(link.to)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <Link
            to="/login"
            aria-label="Mi cuenta"
            className="rounded-full p-2 text-primary hover:bg-surface-container"
          >
            <User size={20} />
          </Link>

          <Link
            to="/carrito"
            aria-label="Carrito"
            className="relative rounded-full p-2 text-primary hover:bg-surface-container"
          >
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-sky px-1 text-[10px] font-bold text-primary">
                {cartCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            aria-label="Abrir menú"
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-full p-2 text-primary hover:bg-surface-container lg:hidden"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="flex flex-col gap-1 border-t border-outline-variant px-6 py-3 lg:hidden">
          <form onSubmit={handleSearch} role="search" className="mb-2 md:hidden">
            <Input
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              placeholder="Buscar productos..."
              icon={<Search size={16} />}
              aria-label="Buscar productos"
            />
          </form>

          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={getLinkClasses(link.to)}
              onClick={() => setMenuOpen(false)}
            >
              <span className="block rounded-lg px-2 py-2">{link.label}</span>
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}

export default Header;