import { NavLink, useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext.jsx";
import SearchBar from "../ui/SearchBar.jsx";

function LinkItem({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `rounded-xl px-3 py-2 text-sm font-semibold transition ${
          isActive
            ? "bg-white/10 text-white"
            : "text-slate-300 hover:bg-white/5 hover:text-white"
        }`
      }
    >
      {children}
    </NavLink>
  );
}

export default function Navbar() {
  const { state, dispatch } = useApp();
  const navigate = useNavigate();

  const fav = state.user.favorites.length;
  const my = state.user.enrolledCourses.length;

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-4">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="flex items-center gap-3 text-left"
        >
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-400 font-black shadow-glow">
            RL
          </span>
          <div>
            <div className="text-base font-extrabold leading-tight">
              RumeliLearn
            </div>
            <div className="text-xs text-slate-400">Online Kurs Platformu</div>
          </div>
        </button>

        <nav className="hidden items-center gap-1 md:flex">
          <LinkItem to="/">Ana Sayfa</LinkItem>
          <LinkItem to="/kurslar">Kurslar</LinkItem>
          <LinkItem to="/kurslarim">
            Kurslarım{" "}
            <span className="ml-2 rounded-full bg-blue-600/20 px-2 py-0.5 text-xs">
              {my}
            </span>
          </LinkItem>
          <LinkItem to="/favoriler">
            Favoriler{" "}
            <span className="ml-2 rounded-full bg-cyan-400/15 px-2 py-0.5 text-xs">
              {fav}
            </span>
          </LinkItem>
          <LinkItem to="/profil">Profil</LinkItem>
        </nav>

        <div className="flex items-center gap-2">
          <SearchBar
            value={state.search}
            placeholder="Kurs ara (React, Python...)"
            onChange={(v) => dispatch({ type: "SET_SEARCH", payload: v })}
            onSubmit={() => navigate("/kurslar")}
          />
        </div>
      </div>
    </header>
  );
}

