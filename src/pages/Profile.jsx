import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import Button from "../components/ui/Button.jsx";

function AvatarCircle({ name, src }) {
  const [broken, setBroken] = useState(false);
  const initial = (name || "?").trim().charAt(0).toUpperCase();

  return (
    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-slate-900 grid place-items-center border border-white/10">
      {!broken && src ? (
        <img
          src={src}
          alt={name}
          className="h-full w-full object-cover"
          onError={() => setBroken(true)}
        />
      ) : (
        <div className="text-2xl font-black text-white">{initial}</div>
      )}
    </div>
  );
}

function MenuItem({ active, label, badge, onClick }) {
  return (
    <button
      type="button"
      className={`w-full px-4 py-3 text-left text-sm transition ${
        active
          ? "bg-white/10 text-white border-l-4 border-purple-400"
          : "text-slate-300 hover:bg-white/5 hover:text-white border-l-4 border-transparent"
      }`}
      onClick={onClick}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="font-medium">{label}</span>
        {typeof badge === "number" && (
          <span className="grid h-7 min-w-7 place-items-center rounded-full bg-purple-600 px-2 text-xs font-bold text-white">
            {badge}
          </span>
        )}
      </div>
    </button>
  );
}

function Divider() {
  return <div className="h-px bg-white/10" />;
}

export default function Profile() {
  const { state, dispatch } = useApp();
  const navigate = useNavigate();

  const [active, setActive] = useState("messages");
  const [name, setName] = useState(state.user.name);
  const [email, setEmail] = useState(state.user.email);

  const isDirty = name !== state.user.name || email !== state.user.email;

  const openSoon = (title) => {
    dispatch({
      type: "OPEN_MODAL",
      payload: { title: "Yakında", message: `${title} yakında eklenecek.` },
    });
  };

  const save = () => {
    if (!name.trim() || !email.trim()) {
      dispatch({
        type: "OPEN_MODAL",
        payload: { title: "Hata", message: "Ad ve e-posta boş olamaz." },
      });
      return;
    }
    dispatch({ type: "UPDATE_PROFILE", payload: { name, email } });
    dispatch({
      type: "OPEN_MODAL",
      payload: { title: "Kaydedildi", message: "Profil güncellendi." },
    });
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[360px_1fr]">
      <aside className="overflow-hidden rounded-3xl border border-white/10 bg-white/5">
        <div className="flex items-center gap-4 p-5">
          <AvatarCircle name={state.user.name} src={state.user.avatar} />
          <div className="min-w-0">
            <div className="truncate text-lg font-black">{state.user.name}</div>
            <div className="truncate text-sm text-slate-400">
              {state.user.email}
            </div>
          </div>
        </div>

        <Divider />

        <div className="py-2">
          <MenuItem
            label="Öğrenim İçeriğim"
            active={false}
            onClick={() => navigate("/kurslarim")}
          />
          <MenuItem label="Sepetim" active={false} onClick={() => openSoon("Sepetim")} />
          <MenuItem
            label="İstek Listesi"
            active={false}
            onClick={() => navigate("/favoriler")}
          />
          <MenuItem
            label="Eğitim verin"
            active={false}
            onClick={() => openSoon("Eğitim")}
          />
        </div>

        <Divider />

        <div className="py-2">
          <MenuItem
            label="Bildirimler"
            active={active === "notifications"}
            onClick={() => setActive("notifications")}
          />
          <MenuItem
            label="Mesajlar"
            active={active === "messages"}
            onClick={() => setActive("messages")}
          />
        </div>

        <Divider />

        <div className="py-2">
          <MenuItem
            label="Hesap ayarları"
            active={active === "account"}
            onClick={() => setActive("account")}
          />
          <MenuItem
            label="Ödeme yöntemleri"
            active={active === "payment"}
            onClick={() => setActive("payment")}
          />
          <MenuItem
            label="Abonelikler"
            active={active === "subs"}
            onClick={() => setActive("subs")}
          />
          <MenuItem
            label="Satın alma geçmişi"
            active={active === "orders"}
            onClick={() => setActive("orders")}
          />
        </div>
      </aside>

      <section className="glass rounded-3xl p-6">
        {active === "messages" && (
          <>
            <h1 className="text-2xl font-extrabold">Mesajlar</h1>
          </>
        )}

        {active === "notifications" && (
          <>
            <h1 className="text-2xl font-extrabold">Bildirimler</h1>
            <div className="mt-4 glass rounded-2xl p-4 text-slate-300">
              Yeni bildirim yok.
            </div>
          </>
        )}

        {active === "account" && (
          <>
            <h1 className="text-2xl font-extrabold">Hesap ayarları</h1>
            <div className="mt-4 grid gap-4 max-w-xl">
              <label className="block">
                <div className="mb-2 text-xs font-semibold text-slate-400">
                  Ad Soyad
                </div>
                <input
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-blue-500/60"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                />
              </label>

              <label className="block">
                <div className="mb-2 text-xs font-semibold text-slate-400">
                  E-posta
                </div>
                <input
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-blue-500/60"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />
              </label>

              <div className="flex flex-wrap gap-2 pt-2">
                <Button onClick={save} disabled={!isDirty}>
                  Kaydet
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => {
                    setName(state.user.name);
                    setEmail(state.user.email);
                  }}
                  disabled={!isDirty}
                >
                  Vazgeç
                </Button>
              </div>
            </div>
          </>
        )}

        {["payment", "subs", "orders"].includes(active) && (
          <>
            <h1 className="text-2xl font-extrabold">
              {active === "payment" && "Ödeme yöntemleri"}
              {active === "subs" && "Abonelikler"}
              {active === "orders" && "Satın alma geçmişi"}
            </h1>
          </>
        )}
      </section>
    </div>
  );
}
