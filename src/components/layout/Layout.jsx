import { Outlet } from "react-router-dom";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";
import Modal from "../ui/Modal.jsx";
import { useApp } from "../../context/AppContext.jsx";

export default function Layout() {
  const { state, dispatch } = useApp();

  return (
    <div className="min-h-screen">
      {/* Glow arka plan */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-24 left-10 h-72 w-72 rounded-full bg-blue-600/25 blur-3xl" />
        <div className="absolute top-32 right-10 h-80 w-80 rounded-full bg-cyan-400/15 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-indigo-500/15 blur-3xl" />
      </div>

      <Navbar />
      <main className="mx-auto w-full max-w-6xl px-4 py-6">
        <Outlet />
      </main>
      <Footer />

      <Modal
        open={state.modal.open}
        title={state.modal.title}
        onClose={() => dispatch({ type: "CLOSE_MODAL" })}
      >
        <p>{state.modal.message}</p>
      </Modal>
    </div>
  );
}
