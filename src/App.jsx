import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { NAMES, START, PHOTOS, MESSAGE, BODAS } from "./config.js";

const p2 = (n) => String(n).padStart(2, "0");
const fmt = (d) => d.toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });

function diff(a, b) {
  let y = b.getFullYear() - a.getFullYear(), m = b.getMonth() - a.getMonth(), d = b.getDate() - a.getDate();
  let H = b.getHours() - a.getHours(), M = b.getMinutes() - a.getMinutes(), S = b.getSeconds() - a.getSeconds();
  if (S < 0) { S += 60; M--; }
  if (M < 0) { M += 60; H--; }
  if (H < 0) { H += 24; d--; }
  if (d < 0) { d += new Date(b.getFullYear(), b.getMonth(), 0).getDate(); m--; }
  if (m < 0) { m += 12; y--; }
  return { y, m, d, H, M, S };
}

export default function App() {
  const [now, setNow] = useState(new Date());
  const [msg, setMsg] = useState("");
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(t); }, []);

  const t = diff(START, now);
  const days = Math.floor((now - START) / 864e5);
  const cells = [["anos", t.y], ["meses", t.m], ["dias", t.d], ["horas", p2(t.H)], ["min", p2(t.M)], ["seg", p2(t.S)]];
  const url = window.location.href.split("#")[0];

  const share = async () => {
    try { if (navigator.share) { await navigator.share({ title: NAMES.join(" & "), url }); return; } } catch {}
    try { await navigator.clipboard.writeText(url); setMsg("Link copiado!"); } catch { setMsg(url); }
  };

  const bodas = BODAS.map(([a, n]) => {
    const d = new Date(START); d.setFullYear(d.getFullYear() + a);
    return { a, n, d, left: Math.ceil((d - now) / 864e5) };
  });

  return (
    <main>
      <section>
        <div className="sub">nosso tempo juntos</div>
        <h1>{NAMES.join(" & ")}</h1>
        <div className="sub">desde {fmt(START)}</div>
        <div className="photos">
          {[0, 1, 2].map((i) => (
            <div className="ph" key={i}>
              {PHOTOS[i] ? <img src={import.meta.env.BASE_URL + PHOTOS[i]} alt="" /> : "♥"}
            </div>
          ))}
        </div>
      </section>

      <section><div className="card msg">{MESSAGE}</div></section>

      <section>
        <h2>Contando cada instante</h2>
        <div className="card">
          <div className="grid">
            {cells.map(([l, v]) => (<div className="cell" key={l}><b>{v}</b><span>{l}</span></div>))}
          </div>
          <div className="tot">São {days.toLocaleString("pt-BR")} dias de nós</div>
        </div>
      </section>

      <section>
        <h2>Nossas bodas</h2>
        <div className="card">
          {bodas.map((b) => (
            <div className="bod" key={b.a}>
              <div>Bodas de {b.n}<small>{b.a} {b.a > 1 ? "anos" : "ano"} · {fmt(b.d)}</small></div>
              <span className={"tag" + (b.left <= 0 ? " ok" : "")}>{b.left <= 0 ? "celebrada" : `faltam ${b.left} dias`}</span>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>Compartilhe</h2>
        <div className="card">
          <div id="qr"><QRCodeSVG value={url} size={160} /></div>
          <div>
            <button onClick={share}>Compartilhar</button>
            <button className="alt" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Voltar ao topo</button>
          </div>
          <div className="sub">{msg}</div>
        </div>
      </section>

      <footer>Feito com carinho, para você ♥</footer>
    </main>
  );
}
