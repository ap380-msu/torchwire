// The torchwire.org home page: a tile for each page in pages.js, and the family sign-in (twauth.js).
(() => {
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const safe = u => /^(https:\/\/|[a-z0-9._\/-]+$)/i.test(String(u || "")) && !/^\/\//.test(u) ? u : "#";
  const PAGES = Array.isArray(window.TORCHWIRE_PAGES) ? window.TORCHWIRE_PAGES : [];
  const CFG = window.TORCHWIRE_CONFIG || {};
  let SB = null, USER = null, FAMILY = false, NAME = null, MYREQUEST = null;

  const tiles = () => {
    const list = PAGES.filter(p => p && p.name && (!p.family || FAMILY));
    $("tiles").innerHTML = list.map(p => {
      const pic = p.picture ? `<img src="${esc(safe(p.picture))}" alt=""${p.square ? ' class="square"' : ""}>`
        : `<span class="letter" aria-hidden="true">${esc(String(p.name).trim().charAt(0).toUpperCase())}</span>`;
      return `<a class="tile" href="${esc(safe(p.url))}">${pic}<div><h2>${esc(p.name)}</h2>${p.about ? `<p>${esc(p.about)}</p>` : ""}</div></a>`;
    }).join("");
  };

  const renderAuth = () => {
    const box = $("auth"); if (!SB) { box.hidden = true; return; }
    box.hidden = false; box.classList.remove("open");
    if (!USER) { window.TWAuth.signInForm(box, SB); return; }
    box.innerHTML = `<span>Signed in as <span id="tw-who">${esc(NAME || USER.email || "")}</span>${FAMILY ? "" : ", which isn't on the family list yet"}.</span> <button type="button" class="linkbtn" id="tw-account">Account</button> · <button type="button" class="linkbtn" id="signout">Sign out</button>
      <div id="tw-acctbox"></div>
      ${FAMILY ? "" : MYREQUEST ? `<div class="joinbox"><p>Thanks, ${esc(MYREQUEST.name)}. Your request to join is waiting for a family member to approve it. Once they do, reload this page.</p></div>`
        : `<div class="joinbox"><p>Ask to join and a family member can approve you. Then you can add to the family pages.</p>
          <form id="joinform"><label for="joinname">Your name</label><input id="joinname" autocomplete="name" maxlength="80" required>
          <button class="btn" type="submit">Ask to join</button><span class="small" id="joinmsg" role="status"></span></form></div>`}`;
    box.classList.toggle("open", !FAMILY);
    $("signout").onclick = async () => { await SB.auth.signOut(); };
    if ($("joinform")) $("joinform").onsubmit = async e => {
      e.preventDefault(); const name = $("joinname").value.trim(); if (!name) return;
      $("joinmsg").textContent = "Sending…";
      const { error } = await SB.from("join_requests").insert({ email: String(USER.email || "").toLowerCase(), name });
      if (error && error.code !== "23505") { $("joinmsg").textContent = "That didn't send: " + error.message; return; }
      MYREQUEST = { name }; renderAuth();
    };
    window.TWAuth.wireAccount(box, SB, USER, NAME, { stayOpen: !FAMILY });
  };

  const setUser = async session => {
    USER = (session && session.user) || null; FAMILY = false; NAME = null; MYREQUEST = null;
    if (USER) {
      NAME = await window.TWAuth.username(SB, USER);
      try { const { data } = await SB.rpc("is_family"); FAMILY = data === true; } catch (e) { FAMILY = false; }
      if (!FAMILY) { try { const { data } = await SB.from("join_requests").select("name").limit(1); MYREQUEST = (data && data[0]) || null; } catch (e) { MYREQUEST = null; } }
    }
    renderAuth(); tiles();
  };

  const loadScript = src => new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); });

  tiles();
  (async () => {
    if (!CFG.supabaseUrl || !CFG.supabaseKey || !window.TWAuth) return;
    try {
      await loadScript("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2");
      SB = window.TWAuth.client(CFG.supabaseUrl, CFG.supabaseKey);
      const { data } = await SB.auth.getSession();
      await setUser(data && data.session);
      if (/[?&]code=/.test(location.search)) history.replaceState(null, "", location.pathname + location.hash);
      SB.auth.onAuthStateChange((event, session) => {
        if (event === "INITIAL_SESSION" || event === "USER_UPDATED" || event === "TOKEN_REFRESHED") return;
        setTimeout(() => setUser(session), 0);
      });
    } catch (e) { SB = null; renderAuth(); }
  })();
})();
