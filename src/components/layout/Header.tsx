import { NavLink } from "react-router-dom";
import { useCart } from "../../context/useCart";

export default function Header() {
  const { totalItems, openCart } = useCart(); // <-- add openCart

  const navLinks = [
    { label: "Home", to: "/" },
    { label: "Products", to: "/products" },
    { label: "Calculator", to: "/calculator" },
    { label: "COA", to: "/coa" },
    { label: "Guides", to: "/guides" },
    { label: "Articles", to: "/articles" },
    { label: "Track", to: "/track" },
    { label: "FAQ", to: "/faq" },
    { label: "Contact", to: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-surface/90 backdrop-blur-md border-b border-muted/20">
      <div className="max-w-8xl mx-auto px-6 py-4 relative flex items-center">
        {/* LEFT: Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center">
            <span className="text-primary font-bold text-lg">P</span>
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-foreground font-semibold tracking-wide">
              Peptides Store
            </span>
            <span className="text-muted text-xs">
              Modern skincare essentials
            </span>
          </div>
        </div>

        {/* CENTER: Nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm text-muted absolute left-1/2 transform -translate-x-1/2">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative group px-3 py-2 rounded-xl transition duration-200 ${
                  isActive
                    ? "text-foreground font-semibold bg-primary/10"
                    : "hover:text-foreground hover:bg-primary/5"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`inline-block transition-transform duration-200 ${
                      isActive ? "scale-105" : "group-hover:scale-105"
                    }`}
                  >
                    {link.label}
                  </span>

                  <span className="absolute left-0 -bottom-1 h-[2px] w-full rounded-full overflow-hidden">
                    <span
                      className={`block h-full w-full transform origin-center transition-transform duration-300 ${
                        isActive
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      } bg-gradient-to-r from-primary via-accent to-[#314cb6]`}
                    />
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* RIGHT: Actions */}
        <div className="ml-auto flex items-center gap-3">
          <button className="hidden md:inline-flex px-4 py-2 rounded-xl border border-muted/30 bg-surface/60 hover:bg-primary/10 transition hover:-translate-y-0.5 active:translate-y-0.5 hover:shadow-lg">
            <span className="text-muted text-sm">Sign in</span>
          </button>

          {/* 🔥 CLICK HERE TO OPEN CART */}
          <button
            onClick={openCart} // <-- add this
            className="relative px-4 py-2 rounded-xl border border-muted/30 bg-surface/70 hover:bg-primary/10 transition shadow-sm hover:shadow-lg active:scale-95"
          >
            🛒
            <span className="absolute -top-2 -right-2 inline-flex items-center justify-center px-2 py-1 rounded-full text-xs font-bold bg-accent text-surface">
              {totalItems}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
