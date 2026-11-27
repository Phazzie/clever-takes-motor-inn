{
  const S = window.SITE, ALL = window.ROOMS.slice().sort((a, b) => a.no - b.no);
  const R = ALL.filter(r => r.tier !== "lost");          // rooms in the hallway
  const LOST = ALL.filter(r => r.tier === "lost");       // Lost & Found
  const WINGS = {
    music:   { name: "Sound Wing",     c: "var(--music)",   paper: "repeating-linear-gradient(45deg,#f3cf86 0 18px,#efc472 18px 36px)" },
    video:   { name: "Screening Wing", c: "var(--video)",   paper: "radial-gradient(circle at 20px 20px,#7fd6d2 3px,transparent 4px) 0 0/40px 40px,#bfe9e5" },
    writing: { name: "Writing Desk",   c: "var(--writing)", paper: "repeating-linear-gradient(90deg,#d9c8ea 0 22px,#cbb6e0 22px 26px)" },
    apps:    { name: "Workshop",       c: "var(--apps)",    paper: "linear-gradient(#0000 23px,#e9a596 24px) 0 0/24px 24px,linear-gradient(90deg,#0000 23px,#e9a596 24px) 0 0/24px 24px,#f6c7bb" },
  };
  const TIERS = {
    pick:  { name: "Housekeeping's pick", c: "#e23b2e", tape: "PICK" },
    wet:   { name: "Wet paint",           c: "#1ea7a4", tape: "WET PAINT" },
    kicks: { name: "Just for kicks",      c: "#e0a32b", tape: "KICKS" },
    lost:  { name: "Lost & Found",        c: "#8a7a70", tape: "LOST+FOUND" },
  };
  const esc = v => String(v ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const $ = id => document.getElementById(id);
  const okUrl = u => /^https:\/\/[^\s"'<>]+$/.test(u || "");
  const okId = v => /^[0-9a-f-]{36}$/i.test(v || "");
  const okFile = v => /^[\w.-]+$/.test(v || "");
  const okDay = v => /^\d{4}-\d{2}-\d{2}$/.test(v || "");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- sign + small print come from SITE so the name is one edit away ----------
  const t = esc(S.title).split(" ");
  const last = t.length > 2 ? t.splice(-2).join(" ") : "";
  const line = t.join(" ");
  $("sign-title").innerHTML = line.length > 3 ? line.slice(0, -1) + `<span class="flick">${line.slice(-1)}</span>` : line;
  $("sign-motor").textContent = last;
  $("sign-tag").textContent = S.tagline;
  $("smallprint").textContent = S.smallprint;
  $("foot-name").textContent = S.title + " · " + S.tagline;
  $("count").textContent = ALL.length + " rooms, all occupied";
  document.title = S.title;

  // ---------- filters ----------
  let wing = "all", tier = "all", q = "";
  const chip = (group, val, label, color) =>
    `<button class="chip" type="button" data-g="${group}" data-v="${val}" aria-pressed="${val === "all"}">${color ? `<i style="background:${color}"></i>` : ""}${esc(label)}</button>`;
  $("wings").innerHTML = chip("wing", "all", "Every wing") + Object.entries(WINGS).map(([k, w]) => chip("wing", k, w.name, w.c)).join("");
  $("tiers").innerHTML = chip("tier", "all", "Any sticker") + Object.entries(TIERS).filter(([k]) => k !== "lost").map(([k, w]) => chip("tier", k, w.name, w.c)).join("");

  const match = r => (wing === "all" || r.wing === wing) && (tier === "all" || r.tier === tier) &&
    (!q || [r.no, r.title, r.kind, r.series, r.clerk, r.owner, WINGS[r.wing].name].join(" ").toLowerCase().includes(q));

  // ---------- key board ----------
  $("keys").innerHTML = R.map(r => `<button class="key" type="button" data-no="${r.no}" style="--c:${WINGS[r.wing].c}" aria-label="Room ${r.no}: ${esc(r.title)}"><b>${r.no}</b><span>${esc(r.title)}</span>${r.series ? `<em>${esc(r.series)}</em>` : ""}</button>`).join("") +
    `<p class="empty" id="nokeys" hidden>The night clerk shrugs. No room matches that.</p>`;

  // ---------- hallway, with a sign at the start of each wing ----------
  let html = "", prevWing = "";
  for (const r of R) {
    if (r.wing !== prevWing) { html += `<div class="wingsign" data-wing="${r.wing}">${esc(WINGS[r.wing].name)} →</div>`; prevWing = r.wing; }
    const ti = TIERS[r.tier] || TIERS.wet;
    html += `<button class="door" type="button" data-no="${r.no}" style="--c:${WINGS[r.wing].c};--c0:${ti.c}" aria-label="Room ${r.no}: ${esc(r.title)}">
      <span class="slab"></span><span class="peep"></span><span class="plate">${r.no}</span><span class="knob"></span>
      <span class="hanger">${esc(ti.name)}</span><span class="label">${esc(r.title)}</span></button>`;
  }
  $("corridor").innerHTML = html;

  const apply = () => {
    let any = false;
    document.querySelectorAll(".key,.door").forEach(el => {
      const r = R.find(x => x.no === +el.dataset.no), on = match(r);
      el.hidden = !on; if (on && el.classList.contains("key")) any = true;
    });
    document.querySelectorAll(".wingsign").forEach(s => {
      s.hidden = !R.some(r => r.wing === s.dataset.wing && match(r));
    });
    $("nokeys").hidden = any;
  };
  document.addEventListener("click", e => {
    const c = e.target.closest(".chip");
    if (c) {
      if (c.dataset.g === "wing") wing = c.dataset.v; else tier = c.dataset.v;
      c.parentElement.querySelectorAll(".chip").forEach(b => b.setAttribute("aria-pressed", b === c));
      apply(); return;
    }
    const k = e.target.closest("[data-no]");
    if (k && !k.closest("dialog")) openRoom(+k.dataset.no);
  });
  $("q").addEventListener("input", e => { q = e.target.value.trim().toLowerCase(); apply(); });
  const anyRoom = () => { const pool = R.filter(match), list = pool.length ? pool : R; return list[Math.floor(Math.random() * list.length)]; };
  $("bell").addEventListener("click", () => openRoom(anyRoom().no));

  // ---------- the room phone: dial three digits ----------
  const screen = $("dialed");
  let digits = "", hangTimer = 0;
  const say = (msg, cls) => { screen.textContent = msg; screen.className = "lcd" + (cls ? " " + cls : ""); };
  const pad = $("pad");
  pad.innerHTML = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"].map(d =>
    `<button type="button" class="pkey" data-d="${d}" aria-label="${d === "*" ? "Clear" : d === "#" ? "Clear" : d}">${d}</button>`).join("");
  pad.addEventListener("click", e => {
    const b = e.target.closest("[data-d]"); if (!b) return;
    clearTimeout(hangTimer);
    const d = b.dataset.d;
    if (d === "*" || d === "#") { digits = ""; say("Dial a room number", ""); return; }
    if (digits === "" && d === "0") { say("Front desk. Sending you somewhere.", "ok"); hangTimer = setTimeout(() => openRoom(anyRoom().no), 650); return; }
    if (digits === "" && d === "9") { say("Outside line is out. You're here now.", "bad"); return; }
    digits += d; say(digits.padEnd(3, "_"), "");
    if (digits.length === 3) {
      const no = +digits, r = ALL.find(x => x.no === no); digits = "";
      if (r) { say(`Ringing room ${no}…`, "ok"); hangTimer = setTimeout(() => openRoom(no), 650); }
      else { say(`Room ${no} isn't a room at this motel.`, "bad"); }
    }
  });

  // ---------- the lounge jukebox: every song gets a title strip ----------
  const songs = R.filter(r => r.wing === "music");
  $("strips").innerHTML = songs.map((r, i) => `<button type="button" class="strip" data-no="${r.no}" style="--t:${(TIERS[r.tier] || TIERS.wet).c}" aria-label="Selection ${"ABCDEFGH"[Math.floor(i / 2)]}${i % 2 + 1}: ${esc(r.title)}">
      <b>${"ABCDEFGH"[Math.floor(i / 2)]}${i % 2 + 1}</b><span>${esc(r.title)}</span><small>${esc(r.kind.replace(/^(Song|Beat) · /, ""))}</small></button>`).join("");

  // ---------- the security office: a wall of monitors ----------
  const cams = ALL.filter(r => r.cam && okFile(r.cam) && r.tier !== "lost");
  $("monitors").innerHTML = cams.map((r, i) => `<button class="mon" type="button" data-no="${r.no}" aria-label="Camera on room ${r.no}: ${esc(r.title)}">
      <span class="feed">${okFile(r.poster) ? `<img alt="" loading="lazy" src="media/${r.poster}">` : ""}<video muted loop playsinline preload="none" data-src="media/${r.cam}"></video></span>
      <span class="osd"><b>CAM ${String(i + 1).padStart(2, "0")}</b> RM ${r.no}</span><span class="rec">● REC</span>
      <span class="ts">--</span><span class="cap">${esc(r.title)}</span></button>`).join("");
  $("camcount").textContent = cams.length + " cameras on the video rooms.";
  const fmt = new Intl.DateTimeFormat("en-US", { timeZone: "America/Detroit", month: "2-digit", day: "2-digit", year: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" });
  const clock = () => {
    const p = fmt.formatToParts(new Date());
    const g = k => (p.find(x => x.type === k) || {}).value || "";
    const ts = `${g("month")}-${g("day")}-${g("year")} ${g("hour")}:${g("minute")}:${g("second")}`;
    document.querySelectorAll(".mon .ts").forEach(el => { el.textContent = ts; });
  };
  clock(); setInterval(clock, 1000);
  if (!calm && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      const v = e.target.querySelector("video");
      if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; const p = v.play(); if (p) p.catch(() => {}); }
      else v.pause();
    }), { rootMargin: "120px" });
    document.querySelectorAll(".mon").forEach(m => io.observe(m));
  } else {
    document.querySelectorAll(".mon").forEach(m => m.classList.add("still"));
  }

  // ---------- house rules: the Twack commandments, posted on every door ----------
  const ruled = ALL.filter(r => Number.isInteger(r.rule)).sort((a, b) => a.rule - b.rule);
  const out13 = ALL.find(r => r.no === 224);
  $("houserules").innerHTML = ruled.map(r => `<li><button type="button" class="prule" data-no="${r.no}"><b>${r.rule}</b><span>${esc(r.ruleText)}</span><em>Room ${r.no} →</em></button></li>`).join("") +
    (out13 ? `<li><button type="button" class="prule thirteen" data-no="${out13.no}"><b>13</b><span>Get out.</span><em>Room ${out13.no} →</em></button></li>` : "");
  if (!ruled.length) $("rules").hidden = true;

  // ---------- the night audit tape ----------
  const nights = {};
  ALL.forEach(r => { const k = okDay(r.in) ? r.in : "before"; (nights[k] = nights[k] || []).push(r); });
  const order = Object.keys(nights).filter(k => k !== "before").sort().reverse().concat(nights.before ? ["before"] : []);
  const fmtNight = k => { const [y, m, d] = k.split("-"); return `NIGHT OF ${m}-${d}-${y.slice(2)}`; };
  let tape = `<p class="tl head">CLEVER TAKES MOTOR INN</p><p class="tl head">NIGHT AUDIT · ALL TAKES</p><p class="tl rule"></p>`;
  for (const k of order) {
    const list = nights[k];
    tape += `<p class="tl night">${k === "before" ? "ON THE BOOKS BEFORE THE AUDIT" : fmtNight(k)}</p>`;
    tape += list.map(r => `<button type="button" class="tl row" data-no="${r.no}"><span class="rn">RM ${r.no}</span><span class="tt">${esc(r.title.toUpperCase())}</span><span class="vd v-${r.tier}">${(TIERS[r.tier] || TIERS.wet).tape}</span></button>`).join("");
    tape += `<p class="tl sub"><span>CHECK-INS</span><span>${list.length}</span></p>`;
  }
  const tally = Object.keys(TIERS).map(k => `<p class="tl tot"><span>${TIERS[k].tape}</span><span>${ALL.filter(r => r.tier === k).length}</span></p>`).join("");
  tape += `<p class="tl rule thin"></p>${tally}<p class="tl tot big"><span>ROOMS OCCUPIED</span><span>${ALL.length}</span></p>
    <p class="tl rule"></p><p class="tl head">YOU THREW OUT: NOTHING</p><p class="tl head">EVERY TAKE IS STILL HERE</p><p class="tl head small">THANK YOU FOR STAYING</p>`;
  $("tape").innerHTML = tape;
  if (!calm && "IntersectionObserver" in window) {
    const lines = [...document.querySelectorAll("#tape .tl")];
    lines.forEach(l => l.classList.add("unprinted"));
    let printed = false;
    new IntersectionObserver((es, o) => {
      if (printed || !es.some(e => e.isIntersecting)) return;
      printed = true; o.disconnect();
      lines.forEach((l, i) => setTimeout(() => l.classList.remove("unprinted"), i * 40));
    }, { threshold: 0.02 }).observe($("tape"));
  }

  // ---------- Lost & Found ----------
  $("lostbox").innerHTML = LOST.length ? LOST.map((r, i) => `<button type="button" class="ltag" data-no="${r.no}" style="--tilt:${(i % 2 ? 1 : -1) * (3 + i * 2)}deg">
      <span class="hole"></span><b>Found in room ${r.no}</b><span class="what">${esc(r.lost || r.title)}</span><span class="claim">Claim it →</span></button>`).join("")
    : `<p class="empty">Nothing in the box. Everybody kept their stuff.</p>`;
  $("lostcount").textContent = LOST.length === 1 ? "1 thing nobody claimed." : LOST.length + " things nobody claimed.";

  // ---------- the room itself ----------
  const dlg = $("room");
  const tvFor = (r, three) => {
    const src = three && okFile(r.video3d) ? r.video3d : r.video;
    const poster = okFile(r.poster) && !three ? ` poster="media/${r.poster}"` : "";
    return `<div class="tv${three ? " wide" : ""}"><video controls playsinline preload="metadata"${poster} src="media/${src}"></video></div>`;
  };
  const setFor = r => {
    if (r.video && okFile(r.video)) return tvFor(r, false);
    if (r.suno && okId(r.suno)) {
      const page = `https://suno.com/song/${r.suno}`;
      const inner = S.embeds
        ? `<iframe src="https://suno.com/embed/${r.suno}" title="${esc(r.title)} on Suno" allow="autoplay; encrypted-media" loading="lazy"></iframe>
           <p style="margin:10px 0 0;text-align:center"><a class="btn ghost" style="color:#fff;border-color:#fff8" href="${page}" target="_blank" rel="noopener">Open on Suno</a></p>`
        : `<div class="dial"><span class="freq">${r.no}.7 FM</span><span>This radio plays through Suno.</span><a class="btn" href="${page}" target="_blank" rel="noopener">Play on Suno</a></div>`;
      return `<div class="radio"><div class="grille"></div>${inner}</div>`;
    }
    if (r.drive && okUrl(r.drive)) {
      return `<div class="note"><h4>Key's at the desk</h4>This cut is too big to hang in the room yet. It opens in your Google Drive, and only you can see it.<br><br><a class="btn" style="font-family:Bungee" href="${esc(r.drive)}" target="_blank" rel="noopener">Watch in Drive</a></div>`;
    }
    if (r.link && okUrl(r.link)) {
      return `<div class="note"><h4>${esc(r.title)}</h4>${esc(r.kind)}.<br><br><a class="btn" style="font-family:Bungee" href="${esc(r.link)}" target="_blank" rel="noopener">See the build</a></div>`;
    }
    return `<div class="note"><h4>Do not disturb</h4>Work in progress. This door opens when it's done.</div>`;
  };

  let current = null;
  function openRoom(no) {
    const r = ALL.find(x => x.no === no); if (!r) return;
    current = r;
    stay(r.no, 0, true);
    const w = WINGS[r.wing], ti = TIERS[r.tier] || TIERS.wet, isLost = r.tier === "lost";
    const pool = isLost ? LOST : (R.filter(match).length ? R.filter(match) : R);
    const list = pool.includes(r) ? pool : [r].concat(pool);
    const i = list.indexOf(r), prev = list[(i - 1 + list.length) % list.length], next = list[(i + 1) % list.length];
    const glasses = r.video3d && okFile(r.video3d)
      ? `<button class="glasses" type="button" aria-pressed="false" data-3d><span class="lens l"></span><span class="lens r"></span><span class="gl-txt">Put on the 3D glasses</span></button>` : "";
    dlg.innerHTML = `<button class="close" type="button" aria-label="Check out">✕</button>
      <div class="room${isLost ? " lostroom" : ""}" style="--c:${w.c};--paper:${isLost ? "repeating-linear-gradient(0deg,#b88d5c 0 6px,#b0844f 6px 12px)" : w.paper}">
        <div class="set">${setFor(r)}</div>
        <div class="card">
          <span class="no">Room ${r.no} · ${esc(w.name)}${r.series ? ` · ${esc(r.series)}` : ""}</span>
          <h3 id="room-title">${esc(r.title)}</h3>
          <p class="kind">${esc(r.kind)}</p>
          <div class="tierline"><i style="background:${ti.c}"></i>${esc(ti.name)}${okDay(r.in) ? `<span class="checked">Checked in ${esc(r.in.slice(5).replace("-", "/"))}</span>` : ""}</div>
          ${isLost && r.lost ? `<p class="losttag">${esc(r.lost)}</p>` : ""}
          ${glasses}
          <div class="book" aria-label="Guest book">
            <div class="entry ${r.owner ? "" : "blank"}"><b>From the owner, Trizzy</b><p>${r.owner ? esc(r.owner) : "Hasn't signed this page yet."}</p></div>
            <div class="entry"><b>From the night clerk, Claude</b><p>${esc(r.clerk)}</p></div>
          </div>
          <div class="roomnav">
            <button class="btn ghost" type="button" data-go="${prev.no}">← ${prev.no}</button>
            <button class="btn ghost" type="button" data-go="${next.no}">${next.no} →</button>
            <button class="btn" type="button" data-out>Check out</button>
          </div>
        </div>
      </div>`;
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
    try { if (location.hash !== "#room-" + r.no) history.replaceState(null, "", "#room-" + r.no); } catch (_) {}
  }
  const stopAll = () => dlg.querySelectorAll("video").forEach(v => v.pause());
  const checkout = () => { stopAll(); if (dlg.open) dlg.close(); };
  dlg.addEventListener("click", e => {
    const g = e.target.closest("[data-go]");
    if (g) { stopAll(); openRoom(+g.dataset.go); return; }
    const gl = e.target.closest("[data-3d]");
    if (gl && current) {
      const on = gl.getAttribute("aria-pressed") !== "true", old = dlg.querySelector(".tv video");
      const at = old ? old.currentTime : 0, playing = old && !old.paused;
      dlg.querySelector(".set").innerHTML = tvFor(current, on);
      const v = dlg.querySelector(".tv video");
      v.addEventListener("loadedmetadata", () => { try { v.currentTime = Math.min(at, v.duration || at); } catch (_) {} if (playing) { const p = v.play(); if (p) p.catch(() => {}); } }, { once: true });
      gl.setAttribute("aria-pressed", on);
      gl.querySelector(".gl-txt").textContent = on ? "Side by side, for your XR glasses. Take them off" : "Put on the 3D glasses";
      return;
    }
    if (e.target.closest(".close,[data-out]") || e.target === dlg) checkout();
  });
  dlg.addEventListener("close", () => { dlg.innerHTML = ""; current = null; try { history.replaceState(null, "", location.pathname + location.search); } catch (_) {} });
  dlg.addEventListener("keydown", e => {
    if (!current || e.target.closest("video,iframe")) return;
    const b = e.key === "ArrowRight" ? dlg.querySelectorAll("[data-go]")[1] : e.key === "ArrowLeft" ? dlg.querySelectorAll("[data-go]")[0] : null;
    if (b) { e.preventDefault(); openRoom(+b.dataset.go); }
  });

  // ---------- your folio: this guest's own bill, kept only on this device ----------
  const FKEY = "ctmi-folio";
  const readF = () => { try { const f = JSON.parse(localStorage.getItem(FKEY) || "{}"); return f && typeof f === "object" ? f : {}; } catch (_) { return {}; } };
  const saveF = f => { try { localStorage.setItem(FKEY, JSON.stringify(f)); } catch (_) {} };
  const mmss = t => { t = Math.round(t); const h = Math.floor(t / 3600), m = Math.floor(t % 3600 / 60), sec = String(t % 60).padStart(2, "0"); return h ? `${h}:${String(m).padStart(2, "0")}:${sec}` : `${m}:${sec}`; };
  let fTimer = null;
  function stay(no, secs, visit) {
    const f = readF(), k = String(no), e = f[k] || { v: 0, s: 0 };
    if (visit) { e.v++; e.at = Date.now(); }
    e.s = Math.min(1e6, (e.s || 0) + (secs || 0));
    f[k] = e; saveF(f);
    clearTimeout(fTimer); fTimer = setTimeout(drawFolio, 250);
  }
  // count seconds actually watched in a room (not seeking, not paused)
  let lastT = null;
  dlg.addEventListener("timeupdate", e => {
    const v = e.target; if (!current || !(v instanceof HTMLMediaElement) || v.paused) { lastT = null; return; }
    const d = lastT == null ? 0 : v.currentTime - lastT; lastT = v.currentTime;
    if (d > 0 && d < 2) stay(current.no, d, false);
  }, true);
  dlg.addEventListener("pause", () => { lastT = null; }, true);
  dlg.addEventListener("seeking", () => { lastT = null; }, true);
  function drawFolio() {
    const box = $("folio"); if (!box) return;
    const f = readF(), rows = Object.keys(f).map(k => ({ r: ALL.find(x => x.no === +k), e: f[k] })).filter(x => x.r && x.e.v).sort((a, b) => (b.e.at || 0) - (a.e.at || 0));
    const total = rows.reduce((t, x) => t + (x.e.s || 0), 0), nights = rows.reduce((t, x) => t + x.e.v, 0);
    const doors = R.length + LOST.length;
    box.innerHTML = `<div class="fhead"><b>${esc(S.name || "Clever Takes Motor Inn")}</b><span>GUEST FOLIO</span></div>` +
      (rows.length ? rows.map(x => `<button type="button" class="fl" data-no="${x.r.no}"><span>RM ${x.r.no}</span><span class="ft">${esc(x.r.title)}</span><span>${x.e.v}×</span><span>${mmss(x.e.s || 0)}</span></button>`).join("")
        : `<p class="fempty">No charges yet. Open a door and it shows up here.</p>`) +
      `<div class="ftot"><span>ROOMS VISITED</span><b>${rows.length} of ${doors}</b></div>` +
      `<div class="ftot"><span>TIMES YOU OPENED A DOOR</span><b>${nights}</b></div>` +
      `<div class="ftot"><span>TIME SPENT WATCHING</span><b>${mmss(total)}</b></div>` +
      `<div class="ftot big"><span>AMOUNT DUE</span><b>$0.00</b></div>` +
      `<p class="fnote">${rows.length >= doors ? "You've been in every room. Management owes you one." : rows.length ? `${doors - rows.length} rooms you haven't been in yet.` : "The night is young."}</p>`;
    $("tearup").hidden = !rows.length;
  }
  $("tearup").addEventListener("click", () => { try { localStorage.removeItem(FKEY); } catch (_) {} drawFolio(); });
  window.addEventListener("storage", e => { if (e.key === FKEY) drawFolio(); });
  drawFolio();

  // ---------- room service: tick a mood, hang it on the door, the bellhop picks ----------
  $("hanger").addEventListener("submit", e => {
    e.preventDefault();
    const fd = new FormData(e.target), ws = fd.getAll("w"), ts = fd.getAll("t");
    const seen = readF();
    const last = ALL.map(r => r.in).filter(okDay).sort().pop();
    let pool = ALL.filter(r => ws.includes(r.wing) && ts.includes(r.tier));
    if (fd.get("fresh")) pool = pool.filter(r => r.in === last);
    const fresh = pool.filter(r => !(seen[r.no] && seen[r.no].v));
    const say = t => { $("knock").textContent = t; };
    if (!pool.length) return say("The kitchen's out of that. Untick something.");
    if (fd.get("new") && !fresh.length) return say("You've had everything on that menu. Untick “a room I haven't been in” for seconds.");
    const list = fd.get("new") ? fresh : pool, r = list[Math.floor(Math.random() * list.length)];
    say(`Knock knock. Room ${r.no}.`);
    setTimeout(() => openRoom(r.no), 700);
  });

  // walking the hallway
  const cor = $("corridor");
  const walk = d => cor.scrollBy({ left: d * Math.max(220, cor.clientWidth * 0.7), behavior: "smooth" });
  $("prev").addEventListener("click", () => walk(-1));
  $("next").addEventListener("click", () => walk(1));
  cor.addEventListener("keydown", e => { if (e.key === "ArrowRight") { walk(1); e.preventDefault(); } if (e.key === "ArrowLeft") { walk(-1); e.preventDefault(); } });

  const fromHash = () => { const m = /^#room-(\d{3})$/.exec(location.hash); if (m) openRoom(+m[1]); };
  window.addEventListener("hashchange", fromHash);
  apply(); fromHash();
}
