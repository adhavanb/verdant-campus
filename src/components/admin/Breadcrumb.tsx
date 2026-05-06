import { Link, useLocation } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

export default function Breadcrumb() {
  const { pathname } = useLocation();
  const parts = pathname.split("/").filter(Boolean);
  const crumbs = parts.map((p, i) => ({
    label: p.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
    to: "/" + parts.slice(0, i + 1).join("/"),
  }));

  return (
    <nav className="flex items-center gap-1.5 text-sm text-slate-500 mb-6 flex-wrap">
      <Link to="/admin" className="flex items-center gap-1 hover:text-indigo-600 transition">
        <Home className="w-3.5 h-3.5" />
      </Link>
      {crumbs.slice(1).map((c, i) => (
        <span key={c.to} className="flex items-center gap-1.5">
          <ChevronRight className="w-3.5 h-3.5" />
          {i === crumbs.length - 2 ? (
            <span className="text-slate-800 font-medium">{c.label}</span>
          ) : (
            <Link to={c.to} className="hover:text-indigo-600 transition">{c.label}</Link>
          )}
        </span>
      ))}
    </nav>
  );
}
