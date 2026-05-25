import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();

  const links = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "Create Webhook",
      path: "/create-webhook",
    },
    {
      name: "Logs",
      path: "/logs",
    },
  ];

  return (
    <div className="w-72 min-h-screen bg-[#0f172a] border-r border-slate-800 shadow-2xl p-6">
      
      <h2 className="text-3xl font-bold mb-10 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
        Dashboard
      </h2>

      <div className="flex flex-col gap-4">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`px-5 py-3 rounded-2xl font-medium transition-all duration-300 ${
              location.pathname === link.path
                ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20"
                : "bg-[#111827] border border-slate-800 text-gray-300 hover:bg-slate-800 hover:text-white"
            }`}
          >
            {link.name}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;