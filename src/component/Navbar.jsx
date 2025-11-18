import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";


const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/5 backdrop-blur-xl border-b border-white/10 shadow-[0_0_20px_rgba(140,0,255,0.2)]">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link to="/">
        <div className="flex items-center gap-3 hover:scale-105 transition-all">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="32"
            height="32"
            fill="url(#grad)"
            viewBox="0 0 16 16"
          >
            <defs>
              <linearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
            </defs>
            <path d="m.334 0 4.358 4.359h7.15v7.15l4.358 4.358V0zM.2 9.72l4.487-4.488v6.281h6.28L6.48 16H.2z" />
          </svg>

          <h1 className="text-3xl font-extrabold bg-linear-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent animate-pulse">
            ResumeXpert
          </h1>
        </div>
        </Link>

        {/* Buttons */}
        <div className="flex items-center gap-4">
          {!user ? (
            <>
              <Link to="/signup">
                <button className="px-6 py-2 rounded-xl bg-linear-to-r from-purple-600 to-pink-500 text-white shadow-lg shadow-purple-500/30 hover:scale-110 hover:shadow-purple-500/50 transition-all duration-300">
                  Sign Up
                </button>
              </Link>

              <Link to="/login">
                <button className="px-6 py-2 rounded-xl border border-purple-400 text-purple-300 hover:bg-purple-500/10 hover:border-purple-300 hover:scale-105 transition-all duration-300">
                  Login
                </button>
              </Link>
            </>
          ) : (
            <div className="flex items-center gap-4">
              <span className="text-white font-semibold px-4 py-2 rounded-xl bg-purple-600/80">
                {user.email} {/* or user.username if you have it */}
              </span>
              <button
                onClick={logout}
                className="px-4 py-2 rounded-xl border border-purple-400 text-purple-300 hover:bg-purple-500/10 hover:border-purple-300 hover:scale-105 transition-all duration-300"
              >
                Logout
              </button>
            </div>
          )}
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
