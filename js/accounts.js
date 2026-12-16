// Konten auf diesem Gerät: Name und Passwort. Jedes Konto hat seinen eigenen Fortschritt.
// Die Daten liegen im Speicher dieses Browsers. Das Passwort wird nur als Hash (PBKDF2) gespeichert;
// es schützt vor Mitspielern am selben Gerät, nicht vor jemandem, der die Browserdaten ausliest.
const ACC_KEY = "sl2_accounts",
  SES_KEY = "sl2_session",
  // Diese Schlüssel gehören zum Fortschritt eines Nutzers (alles, was app.js über store speichert)
  USER_KEYS = ["profile", "bot", "instHide", "mig1216", "pcoach", "pev"],
  ITER = 120000;

const ls = {
  get(k, d) {
    try {
      const v = localStorage.getItem(k);
      return v == null ? d : JSON.parse(v);
    } catch {
      return d;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
      return true;
    } catch {
      return false;
    }
  },
};
const accounts = () => {
  const a = ls.get(ACC_KEY, []);
  return Array.isArray(a) ? a.filter((x) => x && x.id && x.name && x.hash && x.salt) : [];
};
const norm = (n) => String(n || "").trim().replace(/\s+/g, " ");
const same = (a, b) => norm(a).toLocaleLowerCase("de") === norm(b).toLocaleLowerCase("de");
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
const unhex = (h) => new Uint8Array(h.match(/../g).map((x) => parseInt(x, 16)));
async function hashPw(pw, saltHex, iter = ITER) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(pw), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: unhex(saltHex), iterations: iter }, key, 256);
  return hex(bits);
}
const prefixOf = (id) => "sl2u_" + id + "_";
// Fortschritt aus der Zeit vor den Konten (Schlüssel sl2_profile usw.)
const hasLegacy = () => {
  try {
    return localStorage.getItem("sl2_profile") != null && !ls.get("sl2_legacyClaimed", false);
  } catch {
    return false;
  }
};
function claimLegacy(id) {
  const p = prefixOf(id);
  for (const k of USER_KEYS) {
    try {
      const v = localStorage.getItem("sl2_" + k);
      if (v != null) localStorage.setItem(p + k, v);
    } catch {}
  }
  ls.set("sl2_legacyClaimed", true);
}
function session() {
  let s = null;
  try {
    s = JSON.parse(sessionStorage.getItem(SES_KEY) || "null") || ls.get(SES_KEY, null);
  } catch {}
  return s && accounts().find((a) => a.id === s.id) ? s : null;
}
function setSession(id, keep) {
  const v = JSON.stringify({ id });
  try {
    sessionStorage.setItem(SES_KEY, v);
    if (keep) localStorage.setItem(SES_KEY, v);
    else localStorage.removeItem(SES_KEY);
  } catch {}
}
function logout() {
  try {
    sessionStorage.removeItem(SES_KEY);
    localStorage.removeItem(SES_KEY);
  } catch {}
  location.reload();
}
async function deleteAccount(id, pw) {
  const a = accounts().find((x) => x.id === id);
  if (!a || (await hashPw(pw, a.salt, a.iter || ITER)) !== a.hash) return false;
  const p = prefixOf(id);
  try {
    for (const k of Object.keys(localStorage)) if (k.startsWith(p)) localStorage.removeItem(k);
  } catch {}
  ls.set(
    ACC_KEY,
    accounts().filter((x) => x.id !== id),
  );
  logout();
  return true;
}

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
const CSS = `
#acc{color-scheme:dark;position:fixed;inset:0;z-index:9999;display:grid;place-items:center;background:var(--bg);padding:20px;overflow:auto}
#acc .box{width:100%;max-width:380px;background:var(--panel);border:1px solid var(--line);border-radius:8px;padding:26px 24px}
#acc .brand{display:flex;align-items:center;gap:10px;font:650 20px/1.2 var(--fb);color:var(--ink);margin-bottom:4px}
#acc .brand svg{width:30px;height:30px}
#acc p.sub{color:var(--mute);font-size:14px;margin:0 0 18px;line-height:1.45}
#acc .tabs{display:flex;gap:4px;background:var(--field);border:1px solid var(--line);border-radius:6px;padding:3px;margin-bottom:16px}
#acc .tabs button{flex:1;min-height:34px;border-radius:4px;border:0;background:none;color:var(--mute);font:600 14px var(--fb);cursor:pointer}
#acc .tabs button.on{background:var(--panel2);color:var(--ink)}
#acc label{display:block;font-size:13px;font-weight:600;color:var(--mute);margin:10px 0 5px}
#acc input[type=text],#acc input[type=password]{width:100%;box-sizing:border-box;min-height:42px;padding:0 12px;border-radius:6px;border:1px solid var(--line2);background:var(--field);color:var(--ink);font:500 15px var(--fb)}
#acc input:focus{outline:2px solid var(--acc);outline-offset:1px}
#acc .chk{display:flex;gap:9px;align-items:flex-start;font-weight:500;color:var(--mute);margin-top:12px;cursor:pointer;line-height:1.35}
#acc .chk input{margin-top:2px}
#acc .go{width:100%;min-height:44px;margin-top:18px;border:0;border-radius:6px;background:var(--acc);color:#fff;font:650 15px var(--fb);cursor:pointer}
#acc .go:disabled{opacity:.6;cursor:wait}
#acc .err{color:var(--bad);font-size:13.5px;min-height:18px;margin-top:10px}
#acc .who{display:flex;flex-wrap:wrap;gap:6px;margin:-4px 0 6px}
#acc .who button{border:1px solid var(--line2);background:none;color:var(--ink);border-radius:14px;padding:5px 11px;font:550 13px var(--fb);cursor:pointer}
#acc .who button:hover{border-color:var(--acc)}
#acc .note{font-size:12.5px;color:var(--mute);margin-top:16px;line-height:1.45}
`;
const KNIGHT =
  '<svg viewBox="0 0 45 45" aria-hidden="true"><g fill="var(--ivory)" stroke="#101214" stroke-width="1.5" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.04-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-1-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.99 2.5-3c1 0 1 3 1 3"/></g></svg>';

function show() {
  const st = document.createElement("style");
  st.textContent = CSS;
  document.head.appendChild(st);
  const root = document.createElement("div");
  root.id = "acc";
  document.body.appendChild(root);
  let mode = accounts().length ? "in" : "new";
  let prefill = "";
  const render = () => {
    const list = accounts();
    const legacy = hasLegacy();
    root.innerHTML = `<form class="box" autocomplete="on" novalidate>
      <div class="brand">${KNIGHT}Schachlehrer</div>
      <p class="sub">${mode === "in" ? "Melde dich mit deinem Namen an." : "Leg ein Konto an. Jeder auf diesem Gerät bekommt so seinen eigenen Fortschritt."}</p>
      <div class="tabs" role="tablist"><button type="button" data-m="in" class="${mode === "in" ? "on" : ""}" role="tab">Anmelden</button><button type="button" data-m="new" class="${mode === "new" ? "on" : ""}" role="tab">Konto erstellen</button></div>
      ${mode === "in" && list.length ? `<div class="who">${list.map((a) => `<button type="button" data-n="${esc(a.name)}">${esc(a.name)}</button>`).join("")}</div>` : ""}
      <label for="accN">Name</label><input id="accN" type="text" name="username" autocomplete="username" maxlength="24" value="${esc(prefill)}" required>
      <label for="accP">Passwort</label><input id="accP" type="password" name="password" autocomplete="${mode === "in" ? "current-password" : "new-password"}" required>
      ${mode === "new" ? `<label for="accP2">Passwort wiederholen</label><input id="accP2" type="password" autocomplete="new-password" required>` : ""}
      ${mode === "new" && legacy ? `<label class="chk"><input type="checkbox" id="accL" checked> Bisherigen Fortschritt auf diesem Gerät in dieses Konto übernehmen</label>` : ""}
      <label class="chk"><input type="checkbox" id="accK" checked> Angemeldet bleiben</label>
      <button class="go" type="submit">${mode === "in" ? "Anmelden" : "Konto erstellen"}</button>
      <div class="err" id="accE" role="alert"></div>
      <div class="note">Die Konten gelten nur für dieses Gerät und diesen Browser. Ein vergessenes Passwort lässt sich nicht zurücksetzen.</div>
    </form>`;
    root.querySelectorAll("[data-m]").forEach((b) => (b.onclick = () => ((mode = b.dataset.m), render())));
    root.querySelectorAll("[data-n]").forEach(
      (b) =>
        (b.onclick = () => {
          root.querySelector("#accN").value = b.dataset.n;
          root.querySelector("#accP").focus();
        }),
    );
    const f = root.querySelector("form");
    f.onsubmit = (e) => {
      e.preventDefault();
      submit();
    };
    // In einer eingebetteten Vorschau ist Fokus ohne Klick nicht erlaubt
    if (window.top === window || navigator.userActivation?.hasBeenActive)
      (prefill ? root.querySelector("#accP") : root.querySelector("#accN")).focus();
  };
  const err = (t) => (root.querySelector("#accE").textContent = t);
  async function submit() {
    const name = norm(root.querySelector("#accN").value),
      pw = root.querySelector("#accP").value,
      keep = root.querySelector("#accK").checked,
      btn = root.querySelector(".go");
    prefill = name;
    if (!crypto || !crypto.subtle) return err("Dieser Browser erlaubt hier keine sichere Passwortprüfung. Öffne die App über https.");
    if (mode === "new") {
      if (name.length < 2) return err("Der Name braucht mindestens 2 Zeichen.");
      if (pw.length < 4) return err("Das Passwort braucht mindestens 4 Zeichen.");
      if (pw !== root.querySelector("#accP2").value) return err("Die beiden Passwörter sind verschieden.");
      if (accounts().some((a) => same(a.name, name))) return err("Diesen Namen gibt es hier schon. Wähle einen anderen oder melde dich an.");
      btn.disabled = true;
      const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
      const id = hex(crypto.getRandomValues(new Uint8Array(8)));
      const hash = await hashPw(pw, salt);
      const list = accounts();
      list.push({ id, name, salt, hash, iter: ITER, created: Date.now() });
      if (!ls.set(ACC_KEY, list)) {
        btn.disabled = false;
        return err("Speichern ging nicht: Der Speicher dieses Browsers ist voll oder gesperrt.");
      }
      const lc = root.querySelector("#accL");
      if (lc && lc.checked) claimLegacy(id);
      setSession(id, keep);
      return start();
    }
    const a = accounts().find((x) => same(x.name, name));
    btn.disabled = true;
    const ok = a && (await hashPw(pw, a.salt, a.iter || ITER)) === a.hash;
    btn.disabled = false;
    if (!ok) {
      root.querySelector("#accP").value = "";
      root.querySelector("#accP").focus();
      return err("Name oder Passwort stimmt nicht.");
    }
    setSession(a.id, keep);
    start();
  }
  render();
}

function start() {
  const s = session();
  const a = s && accounts().find((x) => x.id === s.id);
  if (!a) return show();
  globalThis.__SL = { prefix: prefixOf(a.id), user: { id: a.id, name: a.name }, logout, deleteAccount: (pw) => deleteAccount(a.id, pw) };
  const box = document.getElementById("acc");
  if (box) box.remove();
  import("./app.js");
}
start();
