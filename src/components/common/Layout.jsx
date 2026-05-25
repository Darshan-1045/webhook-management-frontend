import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#020617]">
      {/* Navbar */}
      <Navbar />

      {/* Main Layout */}
      <div className="flex">
        {/* Sidebar */}
        <div className="hidden md:block">
          <Sidebar />
        </div>

        {/* Content Area */}
        <main className="flex-1 p-4 md:p-8">
          <div className="relative min-h-[calc(100vh-100px)] rounded-3xl bg-[#0f172a] border border-slate-800 shadow-2xl p-6 md:p-8 transition-all duration-300 overflow-hidden">
            
            {/* Top Glow Effect */}
            <div className="absolute top-0 left-0 h-40 w-40 bg-cyan-500/10 blur-3xl rounded-full pointer-events-none"></div>

            {/* Bottom Glow Effect */}
            <div className="absolute bottom-0 right-0 h-40 w-40 bg-blue-500/10 blur-3xl rounded-full pointer-events-none"></div>

            {/* Content */}
            <div className="relative z-10">
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;