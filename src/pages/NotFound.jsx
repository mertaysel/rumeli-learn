import { useNavigate } from "react-router-dom";
import Button from "../components/ui/Button.jsx";

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div className="glass rounded-3xl p-10 text-center">
      <div className="text-6xl font-black">404</div>
      <div className="mt-2 text-slate-300">Sayfa bulunamadı.</div>
      <div className="mt-5">
        <Button onClick={() => navigate("/")}>Ana Sayfa</Button>
      </div>
    </div>
  );
}
