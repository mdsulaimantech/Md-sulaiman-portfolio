import { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import { navItems } from "./adminNavItems";

const AdminMobileMenu = ({ isOpen, onClose }) => {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose]);

  return (
    <div
      id="admin-mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Admin navigation"
      className={`fixed inset-0 z-50 md:hidden transition-[visibility] duration-300 motion-reduce:transition-none ${
        isOpen ? "visible" : "invisible"
      }`}
    >
      {/* Overlay */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`absolute inset-0 bg-black/60 transition-opacity duration-300 motion-reduce:transition-none ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Drawer */}
      <aside
        className={`absolute inset-y-0 left-0 flex w-64 max-w-[80%] flex-col surface-bg border-r theme-border p-6 transition-transform duration-300 motion-reduce:transition-none ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between mb-10">
          <p className="text-xl font-bold main-text">
            Admin<span className="text-purple-500">.</span>
          </p>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close admin menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border theme-border main-text hover:border-purple-500 hover:text-purple-400 transition"
          >
            ✕
          </button>
        </div>

        <nav className="flex flex-col gap-2">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/admin"}
              onClick={onClose}
              className={({ isActive }) =>
                `px-4 py-3 rounded-lg transition ${
                  isActive
                    ? "bg-purple-600 text-white"
                    : "muted-text hover:text-purple-400"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        <NavLink
          to="/"
          onClick={onClose}
          className="mt-auto px-4 py-3 muted-text hover:text-purple-400 transition"
        >
          ← View Site
        </NavLink>
      </aside>
    </div>
  );
};

export default AdminMobileMenu;
