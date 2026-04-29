import { NavLink } from "react-router-dom";

const navItems = [
  { path: "/", label: "Home" },
  { path: "/services", label: "Services" },
  { path: "/apply", label: "Apply Form" },
  { path: "/recruitment-alerts", label: "Recruitment Alerts" },
  { path: "/login", label: "Login" },
  { path: "/signup", label: "Signup" },
];

const Navbar = () => {
  return (
    <header className="border-b border-slate-200 bg-slate-950 shadow-sm">
      <div className="mx-auto flex flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="text-lg font-semibold tracking-tight text-white">
            Digital Seva Portal
          </p>
          <p className="text-xs text-slate-400 sm:text-sm">
            One-stop digital platform for citizen service applications.
          </p>
        </div>
        <nav className="flex flex-wrap items-center gap-3">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-medium transition duration-300 ${
                  isActive
                    ? "bg-cyan-400 text-slate-950"
                    : "text-slate-200 hover:bg-slate-800 hover:text-white"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
