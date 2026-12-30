/* The three application forms: In-Person, Online, Coaching.
   Each form is one scrolling page made of sections, and each section is a list of questions. To change a question, edit FORMS below.
   r: 1 means the question must be answered. Only email is optional.
   All wording here is the English source text. The Chinese and Thai wording is in i18n/zh.js and i18n/th.js (SA_JS). */
(function () {
  "use strict";
  var T = window.SA_T || function (x) { return x; };
  var LANG = window.SA_LANG || "en";
  var LOC = LANG === "zh" ? "zh-CN" : LANG === "th" ? "th-TH-u-ca-gregory" : "en-GB";
  var CFG = window.SA_CONFIG || {};
  function num(v, d) { return typeof v === "number" && isFinite(v) ? v : d; }
  var LEAD_DAYS = num(CFG.leadDays, 7);          /* days from today that cannot be chosen */
  var OPEN = num(CFG.opensAt, 14) * 60;          /* 14 = 2 PM GMT+7 */
  var CLOSE = num(CFG.closesAt, 23) * 60;        /* 23 = 11 PM GMT+7, when a session must be finished */
  var MIN_AGE = 20;

  /* ---- QUESTIONS SHARED BY MORE THAN ONE FORM ---- */
  var NAME = { n: "name", t: "text", l: "Scene name or preferred name", r: 1, half: 1 };
  var AGE = { n: "age", t: "number", l: "Age", r: 1, half: 1, h: "You must be 20 or older." };
  var VIA = { n: "contact_method", t: "chips", l: "How can the Mistress contact you?", r: 1, o: ["Telegram", "LINE", "WhatsApp"] };
  var HANDLE = { n: "contact", t: "text", l: "Your username or number", r: 1, half: 1, p: "@username, LINE ID or phone number" };
  var EMAIL = { n: "email", t: "email", l: "Email (optional)", half: 1 };
  var FROM = { n: "from", t: "text", l: "Where are you from?", r: 1 };
  var FILM = { n: "filming", t: "chips", r: 1, l: "Do you agree that the Mistress may film our session?", o: ["Yes", "No"], h: "You can say no. Nothing is ever published without separate written consent." };
  var DEPOSIT = { n: "deposit", t: "ack", r: 1, l: "I understand that a deposit is required for a session to begin." };
  var TRUE_INFO = { n: "accurate", t: "ack", r: 1, l: "I confirm the information provided is accurate." };
  var NEXT = { t: "note", l: "After your application is accepted", x: ["The Mistress will contact you, mostly via Telegram or your email.", "Details will be provided after your application is accepted."] };

  var FORMS = {
    inperson: { title: "In-Person", parts: [
      { title: "About you", intro: "Use the name and contact method you want the Mistress to reply to.", f: [
        NAME, AGE, VIA, HANDLE, EMAIL, FROM,
        { n: "status", t: "chips", l: "Are you a tourist or a resident in Bangkok?", r: 1, o: ["Tourist", "Resident"] }
      ] },
      { title: "Your booking", intro: "The first 7 days from today are not available. All times are GMT+7.", f: [
        { n: "length", t: "chips", l: "How long would you like your session to be?", r: 1, dur: 1, h: "Minimum 90 minutes, maximum 4 hours.",
          o: ["90 minutes", "2 hours", "2.5 hours", "3 hours", "3.5 hours", "4 hours"] },
        { n: "first_choice", t: "slot", l: "First choice of date and time", r: 1, by: "length", min: 90 },
        { n: "second_choice", t: "slot", l: "Second choice of date and time", r: 1, by: "length", min: 90, not: "first_choice" },
        { n: "place", t: "cards", l: "Where would you like to session?", r: 1, o: [["My dungeon", "The Mistress's private dungeon in Bangkok."], ["Outcall to a hotel", "The Mistress comes to your hotel in Bangkok."]] },
        { n: "hotel", t: "text", l: "Hotel name", r: 1, when: ["place", "Outcall to a hotel"] }
      ] },
      { title: "Your session", intro: "Write plainly. I read for clarity, not length.", f: [
        { n: "kinks", t: "area", l: "Your kinks", r: 1 },
        { n: "limits", t: "area", l: "Your limits", r: 1, p: "Absolute no's. Write 'none known' if applicable." },
        { n: "want", t: "area", l: "What do you want to experience?", r: 1 },
        { n: "experience", t: "area", l: "What is your experience so far?", r: 1, p: "What you have done and how recently. Beginners are welcome to say so." },
        { n: "feel_during", t: "area", l: "How do you want to feel during the session?", r: 1 },
        { n: "feel_after", t: "area", l: "How do you want to feel after the session?", r: 1 },
        { n: "custom", t: "area", l: "Custom request", r: 1, h: "Write 'none' if you have none." }
      ] },
      { title: "Health and agreements", intro: "This is the section I read most carefully.", f: [
        { n: "health", t: "area", l: "Health issues", r: 1, h: "Conditions, allergies, injuries, medication or mental health. Write 'none' if you have none." },
        { t: "rules" },
        { n: "rules_ok", t: "ack", r: 1, l: "I have read and accept all five non-negotiable protocols." },
        FILM, DEPOSIT, TRUE_INFO, NEXT
      ] }
    ] },

    online: { title: "Online", parts: [
      { title: "About you", intro: "Use the name and contact method you want the Mistress to reply to.", f: [NAME, AGE, VIA, HANDLE, EMAIL, FROM] },
      { title: "What you want", intro: "The first 7 days from today are not available. All times are GMT+7.", f: [
        { n: "wants", t: "cards", multi: 1, l: "What would you like to apply for?", r: 1, h: "Choose one or more.", o: [
          ["Online session", "Text, voicemail or a call."],
          ["Training program", "Daily tasks for 1 day to 1 week."],
          ["Custom video", "A video made on request, only for you."]] },
        { t: "head", l: "Online session", when: ["wants", "Online session"] },
        { n: "session_type", t: "chips", l: "Type of session", r: 1, when: ["wants", "Online session"], o: ["Text-only session", "Voicemail-only session", "Leisure call", "Custom message"] },
        { n: "message", t: "area", l: "Your custom message", r: 1, when: ["session_type", "Custom message"], p: "Describe what you have in mind." },
        { n: "length", t: "chips", l: "Length", r: 1, when: ["wants", "Online session"], o: ["30 minutes", "1 hour", "1.5 hours"] },
        { n: "session_slot", t: "slot", l: "Preferred date and time", r: 1, when: ["wants", "Online session"], by: "length", min: 30 },
        { t: "head", l: "Training program", when: ["wants", "Training program"] },
        { n: "program", t: "chips", l: "Length of training", r: 1, when: ["wants", "Training program"], o: ["1 day", "3 days", "5 days", "1 week"] },
        { t: "note", l: "Before you choose training", when: ["wants", "Training program"], x: ["I will not give more than 3 tasks per day.", "I am not available from 9 PM to 9 AM GMT+7."] },
        { n: "training_start", t: "slot", l: "Preferred start date", r: 1, dateOnly: 1, when: ["wants", "Training program"] },
        { t: "head", l: "Custom video", when: ["wants", "Custom video"] },
        { n: "video", t: "area", l: "Describe the video you want", r: 1, when: ["wants", "Custom video"] }
      ] },
      { title: "Your desires", intro: "Write plainly. I read for clarity, not length.", f: [
        { n: "desires", t: "area", l: "Tell me about your desires and fantasies", r: 1 },
        { n: "risks", t: "area", l: "List your risks", r: 1, h: "Limits, triggers, privacy concerns or anything I should be careful with." },
        { n: "health", t: "area", l: "Health issues", r: 1, h: "Conditions, allergies, injuries, medication or mental health. Write 'none' if you have none." }
      ] },
      { title: "Agreements", intro: "Read these before you submit.", f: [FILM, DEPOSIT, TRUE_INFO, NEXT] }
    ] },

    coaching: { title: "Coaching", parts: [
      { title: "About you", intro: "Tell me who you are and how to reach you.", f: [
        { n: "name", t: "text", l: "Preferred name", r: 1, half: 1 }, AGE,
        VIA, HANDLE, EMAIL,
        { n: "from", t: "text", l: "City and country", r: 1, half: 1 },
        { n: "fetlife", t: "text", l: "FetLife profile", r: 1, half: 1, p: "Write 'none' if you have none." }
      ] },
      { title: "Your learning", intro: "Choose what fits. We decide the details together.", f: [
        { n: "topics", t: "chips", multi: 1, other: 1, l: "What are you interested in learning?", r: 1, h: "Choose one or more.", o: ["Sharps", "Impact", "Medical play", "Bondage", "BDSM 101 / Foundations"] },
        { n: "level", t: "chips", l: "Current experience level", r: 1, o: ["Beginner", "Some experience", "Experienced", "Professional or practitioner"] },
        { n: "role", t: "chips", other: 1, l: "Learning primarily as a", r: 1, o: ["Top", "Bottom", "Switch"] },
        { n: "goal", t: "area", l: "What would you most like to become competent or confident in?", r: 1 },
        { n: "availability", t: "chips", other: 1, l: "Preferred availability", r: 1, o: ["Weekdays", "Weekends", "Flexible"] },
        { n: "format", t: "chips", l: "Preferred training format", r: 1, o: ["Private 1:1", "Small group", "Either"] },
        { n: "medium", t: "chips", l: "Online or in person?", r: 1, o: ["Online", "In person", "Either"] },
        { n: "scholarship", t: "chips", other: 1, l: "Are you applying for a scholarship or supported training?", r: 1, o: ["Yes", "No", "Already approved"] }
      ] },
      { title: "Safety and agreements", intro: "This is the section I read most carefully.", f: [
        { n: "hands_on", t: "chips", l: "Are you comfortable with hands-on demonstrations and supervised practice?", r: 1, o: ["Yes", "No", "I would like to discuss it"] },
        { n: "health", t: "area", l: "Medical history, medication, allergies or healing issues", r: 1, h: "Write 'none' if you have none." },
        { n: "filming", t: "chips", l: "Do you agree to be filmed?", r: 1, o: ["Yes, including my face", "Yes, with my face hidden", "No"] },
        { n: "notes", t: "area", l: "Anything else I should know?", r: 1, h: "Write 'none' if you have none." },
        { n: "deposit", t: "ack", r: 1, l: "I understand that this form does not confirm a booking. Dates are secured only after approval and a deposit." },
        NEXT
      ] }
    ] }
  };
  var MINUTES = { "30 minutes": 30, "1 hour": 60, "1.5 hours": 90, "90 minutes": 90, "2 hours": 120, "2.5 hours": 150, "3 hours": 180, "3.5 hours": 210, "4 hours": 240 };

  /* ---- SMALL HELPERS ---- */
  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- DATES (always counted in GMT+7) ---- */
  function iso(d) { return d.toISOString().slice(0, 10); }
  function minDate() { return iso(new Date(Date.now() + 7 * 3600000 + LEAD_DAYS * 86400000)); }
  function dayText(d, loc) { return new Intl.DateTimeFormat(loc, { weekday: "short", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(d + "T00:00:00Z")); }
  function timeText(m, lang) {
    var h = Math.floor(m / 60), mm = ("0" + m % 60).slice(-2);
    return lang === "en" ? ((h + 11) % 12 + 1) + ":" + mm + (h < 12 ? " AM" : " PM") : ("0" + h).slice(-2) + ":" + mm;
  }
  function slotText(v, f, english) {
    if (!v || !v.d) return "";
    var s = dayText(v.d, english ? "en-GB" : LOC);
    if (!f.dateOnly && v.t != null) s += ", " + timeText(v.t, english ? "en" : LANG) + " (" + (english ? "GMT+7" : T("GMT+7")) + ")";
    return s;
  }
  function localText(v) {
    var p = v.d.split("-"), at = new Date(Date.UTC(+p[0], p[1] - 1, +p[2], 0, v.t) - 7 * 3600000);
    if (at.getTimezoneOffset() === -420) return "";
    return T("In your time zone:") + " " + new Intl.DateTimeFormat(LOC, { weekday: "short", day: "numeric", month: "long", hour: "numeric", minute: "2-digit" }).format(at);
  }

  /* ---- ONE FORM ---- */
  function Form(kind) {
    var def = FORMS[kind], V = {}, items = [], me = this;
    var form = el("form"); form.noValidate = true; form.setAttribute("aria-label", T(def.title));
    var hp = el("input", "hp"); hp.type = "text"; hp.name = "website"; hp.tabIndex = -1; hp.autocomplete = "off"; hp.setAttribute("aria-hidden", "true"); form.appendChild(hp);
    var alertBox = el("div", "falert"); alertBox.setAttribute("role", "alert");
    me.el = form; me.kind = kind; me.def = def;

    function has(n, v) { var x = V[n]; return Array.isArray(x) ? x.indexOf(v) > -1 : x === v; }
    function byName(n) { return items.filter(function (i) { return i.f.n === n; })[0]; }
    function on(f) { if (!f.when) return true; var p = byName(f.when[0]); return has(f.when[0], f.when[1]) && (!p || on(p.f)); }
    function changed() {
      items.forEach(function (i) { i.box.hidden = !on(i.f); if (i.refresh) i.refresh(); });
      progress();
    }
    /* The red line at the top grows as questions are answered */
    function progress() {
      var must = items.filter(function (i) { return i.f.n && i.f.r && on(i.f); });
      $("pFill").style.width = must.filter(function (i) { return !problem(i.f); }).length / must.length * 100 + "%";
      if (alertBox.classList.contains("show")) warn(items.filter(function (i) { return i.f.n && on(i.f) && problem(i.f); }).length);
    }
    function set(i, v) { V[i.f.n] = v; i.box.classList.remove("bad"); if (i.err) i.err.classList.remove("show"); changed(); }

    /* Text of an answer, always in English, for the Google Doc */
    function answer(f) {
      var v = V[f.n];
      if (f.t === "ack") return v ? "Yes" : "No";
      if (f.t === "slot") return slotText(v, f, true);
      if (f.t === "chips" || f.t === "cards") return [].concat(v || []).map(function (x) { return x === "Other" ? "Other: " + (V[f.n + "_other"] || "").trim() : x; }).join(", ");
      return String(v == null ? "" : v).trim();
    }

    function head(box, f, forId) {
      var l = el(forId ? "label" : "span", forId ? "" : "fleg", T(f.l)); if (forId) l.htmlFor = forId; else l.id = kind + "-" + f.n + "-l";
      if (f.r) { l.appendChild(document.createTextNode(" ")); l.appendChild(el("span", "req", "*")); }
      box.appendChild(l); return l;
    }

    function calendar(i, box) {
      var f = i.f, first = minDate(), last = iso(new Date(Date.parse(first + "T00:00:00Z") + 365 * 86400000)), view = first.slice(0, 7);
      var cal = el("div", "cal"), bar = el("div", "cal__bar"), prev = el("button", "cal__nav", "\u2190"), next = el("button", "cal__nav", "\u2192"), title = el("span", "cal__title");
      title.setAttribute("aria-live", "polite");
      prev.type = next.type = "button"; prev.setAttribute("aria-label", T("Previous month")); next.setAttribute("aria-label", T("Next month"));
      var grid = el("div", "cal__grid"), side = el("div", "cal__side"), wrap = el("div", "slot"), sum = el("p", "slot__sum"), local = el("p", "field__hint"), sel = null;
      bar.appendChild(prev); bar.appendChild(title); bar.appendChild(next); cal.appendChild(bar); cal.appendChild(grid); wrap.appendChild(cal); wrap.appendChild(side); box.appendChild(wrap);
      cal.setAttribute("role", "group"); cal.setAttribute("aria-labelledby", kind + "-" + f.n + "-l");
      if (!f.dateOnly) {
        var lab = el("label", "", T("Start time")); sel = el("select"); sel.id = kind + "-" + f.n; lab.htmlFor = sel.id;
        side.appendChild(lab); side.appendChild(sel);
        side.appendChild(el("p", "field__hint", T("Sessions run between 2 PM and 11 PM GMT+7.").replace("2 PM", timeText(OPEN, "en").replace(":00", "")).replace("11 PM", timeText(CLOSE, "en").replace(":00", "")).replace("14:00", timeText(OPEN, "x")).replace("23:00", timeText(CLOSE, "x"))));
        sel.onchange = function () { set(i, { d: (V[f.n] || {}).d || null, t: sel.value === "" ? null : +sel.value }); };
      }
      side.appendChild(sum); side.appendChild(local);
      function month(step) { var p = view.split("-"); view = iso(new Date(Date.UTC(+p[0], p[1] - 1 + step, 1))).slice(0, 7); draw(); }
      prev.onclick = function () { month(-1); }; next.onclick = function () { month(1); };
      function draw() {
        var p = view.split("-"), y = +p[0], m = p[1] - 1, start = (new Date(Date.UTC(y, m, 1)).getUTCDay() + 6) % 7, days = new Date(Date.UTC(y, m + 1, 0)).getUTCDate(), picked = (V[f.n] || {}).d;
        title.textContent = new Intl.DateTimeFormat(LOC, { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(Date.UTC(y, m, 1)));
        prev.disabled = view <= first.slice(0, 7); next.disabled = view >= last.slice(0, 7);
        grid.textContent = "";
        for (var w = 0; w < 7; w++) { var wd = el("span", "cal__wd", new Intl.DateTimeFormat(LOC, { weekday: LANG === "en" ? "short" : "narrow", timeZone: "UTC" }).format(new Date(Date.UTC(2024, 0, 1 + w)))); wd.setAttribute("aria-hidden", "true"); grid.appendChild(wd); }
        for (var s = 0; s < start; s++) grid.appendChild(el("span"));
        for (var d = 1; d <= days; d++) (function (d) {
          var id = iso(new Date(Date.UTC(y, m, d))), b = el("button", "cal__d", d); b.type = "button";
          b.disabled = id < first || id > last;
          b.setAttribute("aria-label", dayText(id, LOC) + (b.disabled ? ", " + T("not available") : ""));
          b.setAttribute("aria-pressed", id === picked ? "true" : "false");
          b.onclick = function () { set(i, { d: id, t: (V[f.n] || {}).t == null ? null : V[f.n].t }); var again = grid.querySelector("[aria-pressed='true']"); if (again) again.focus(); };
          grid.appendChild(b);
        })(d);
      }
      i.refresh = function () {
        var v = V[f.n];
        if (sel) {
          var lastStart = CLOSE - (MINUTES[V[f.by]] || f.min || 0);
          if (v && v.t != null && v.t > lastStart) { V[f.n] = v = { d: v.d, t: null }; }
          sel.textContent = ""; var o = el("option", "", T("Select...")); o.value = ""; sel.appendChild(o);
          for (var t = OPEN; t <= lastStart; t += 30) { o = el("option", "", timeText(t, LANG)); o.value = t; sel.appendChild(o); }
          sel.value = v && v.t != null ? String(v.t) : "";
        }
        draw();
        sum.textContent = v && v.d ? (f.dateOnly || v.t != null ? slotText(v, f, false) : dayText(v.d, LOC)) : T("No date chosen yet.");
        sum.classList.toggle("on", !!(v && v.d));
        local.textContent = !f.dateOnly && v && v.d && v.t != null ? localText(v) : "";
      };
    }

    function build(f, step, si) {
      var id = kind + "-" + (f.n || f.t + items.length), box = el("div", f.half ? "field field--h" : "field"), i = { f: f, box: box, part: si }, inp;
      if (f.t === "note") {
        box.className = "notice notice--soft"; box.appendChild(el("h4", "", T(f.l)));
        var ul = el("ul"); f.x.forEach(function (x) { ul.appendChild(el("li", "", T(x))); }); box.appendChild(ul);
      } else if (f.t === "head") {
        box.className = "fsub"; box.appendChild(el("h3", "", T(f.l)));
      } else if (f.t === "rules") {
        /* The same five protocols as on the Sessions page, so the text only has to be edited once */
        box.className = "frules"; var src = $("bk-proto");
        box.appendChild(el("p", "meta meta--red", T("Not open to discussion"))); box.appendChild(el("h3", "", T("Non-negotiable session protocols")));
        var copy = src.querySelector(".bk-protos").cloneNode(true);
        Array.prototype.forEach.call(copy.querySelectorAll(".r"), function (a) { a.classList.remove("r"); }); box.appendChild(copy);
      } else if (f.t === "ack") {
        box.className = "ackbox"; var a = el("label", "ack"); inp = el("input"); inp.type = "checkbox"; inp.id = id; inp.required = !!f.r;
        inp.onchange = function () { set(i, inp.checked); };
        var ab = el("span", "ack__box"); ab.setAttribute("aria-hidden", "true"); a.appendChild(inp); a.appendChild(ab);
        var at = el("span", "ack__t", T(f.l)); if (f.r) { at.appendChild(document.createTextNode(" ")); at.appendChild(el("span", "req", "*")); }
        if (f.h) at.appendChild(el("small", "", T(f.h))); a.appendChild(at); box.appendChild(a);
      } else if (f.t === "chips" || f.t === "cards") {
        head(box, f); var cards = f.t === "cards", g = el("div", cards ? "cards" : "choices"); g.setAttribute("role", f.multi ? "group" : "radiogroup"); g.setAttribute("aria-labelledby", kind + "-" + f.n + "-l");
        var opts = f.other ? f.o.concat(["Other"]) : f.o, extra = null;
        opts.forEach(function (o) {
          var val = cards ? o[0] : o, lb = el("label", cards ? "cc" : "choice"), r = el("input"); r.type = f.multi ? "checkbox" : "radio"; r.name = id; r.value = val;
          r.onchange = function () {
            if (f.multi) { var list = [].concat(V[f.n] || []).filter(function (x) { return x !== val; }); if (r.checked) list.push(val); set(i, opts.map(function (q) { return cards ? q[0] : q; }).filter(function (q) { return list.indexOf(q) > -1; })); }
            else set(i, val);
            if (extra) extra.hidden = !has(f.n, "Other");
          };
          lb.appendChild(r);
          if (cards) { var d = el("div"); d.appendChild(el("h4", "", T(val))); d.appendChild(el("p", "cd", T(o[1]))); lb.appendChild(d); } else lb.appendChild(el("span", "", T(val)));
          g.appendChild(lb);
        });
        box.appendChild(g);
        if (f.other) { extra = el("input", "other"); extra.type = "text"; extra.hidden = true; extra.maxLength = 300; extra.placeholder = T("Please describe"); extra.setAttribute("aria-label", T("Please describe")); extra.oninput = function () { V[f.n + "_other"] = extra.value; box.classList.remove("bad"); if (i.err) i.err.classList.remove("show"); progress(); }; box.appendChild(extra); }
      } else if (f.t === "slot") {
        head(box, f); calendar(i, box);
      } else {
        head(box, f, id); inp = el(f.t === "area" ? "textarea" : "input"); inp.id = id;
        if (f.t === "area") { inp.rows = 3; inp.maxLength = 3000; } else { inp.type = f.t; inp.maxLength = 200; inp.autocomplete = "off"; }
        if (f.t === "number") { inp.min = MIN_AGE; inp.max = 99; inp.inputMode = "numeric"; }
        if (f.p) inp.placeholder = T(f.p);
        inp.required = !!f.r; inp.oninput = function () { V[f.n] = inp.value; box.classList.remove("bad"); i.err.classList.remove("show"); progress(); };
        box.appendChild(inp);
      }
      if (f.h && f.t !== "ack") box.appendChild(el("p", "field__hint", T(f.h)));
      if (f.n) { i.err = el("span", "errmsg"); i.err.id = id + "-e"; box.appendChild(i.err); if (inp) inp.setAttribute("aria-describedby", i.err.id); }
      items.push(i); step.appendChild(box);
    }

    var top = el("header", "formtop"); top.appendChild(el("h2", "", T(def.title)));
    top.appendChild(el("p", "fnote", T("Applying is free. You'll hear back within 48 hours.") + " " + T("Please answer every question. Only email is optional."))); form.appendChild(top);
    def.parts.forEach(function (s, si) {
      var sec = el("section", "fpart"), h = el("header", "fstep__hd"), body = el("div", "fbody");
      h.appendChild(el("h3", "", T(s.title))); h.appendChild(el("p", "", T(s.intro).replace("7", LEAD_DAYS)));
      sec.appendChild(h); sec.appendChild(body); s.f.forEach(function (f) { build(f, body, si); }); form.appendChild(sec);
    });
    var nav = el("div", "fnav"), back = el("button", "btn btn--ghost", T("\u2190 Choose another form")), send = el("button", "btn", T("Submit application"));
    back.type = "button"; send.type = "submit"; nav.appendChild(back); nav.appendChild(send); form.appendChild(alertBox); form.appendChild(nav);

    function problem(f) {
      var v = V[f.n];
      if (f.t === "slot") {
        if (!v || !v.d) return f.r ? T("Choose a date.") : "";
        if (!f.dateOnly && v.t == null) return T("Choose a start time.");
        var o = f.not && V[f.not]; if (o && o.d === v.d && o.t === v.t) return T("Choose a different date or time from your first choice.");
        return "";
      }
      var empty = v == null || v === false || (Array.isArray(v) ? !v.length : typeof v === "string" && !v.trim());
      if (empty) return !f.r ? "" : f.t === "ack" ? T("Please tick this box to continue.") : f.t === "chips" || f.t === "cards" ? T("Select one to continue.") : T("Required.");
      if (f.other && has(f.n, "Other") && !(V[f.n + "_other"] || "").trim()) return T("Please describe your answer.");
      if (f.n === "age" && !(/^\d+$/.test(String(v).trim()) && +v >= MIN_AGE && +v <= 120)) return T("Must be 20 or older.");
      if (f.t === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v).trim())) return T("Check the email address.");
      return "";
    }
    function warn(count) { alertBox.textContent = count ? T("Some answers are missing or invalid.") + " (" + count + ")" : ""; alertBox.classList.toggle("show", !!count); }
    function check() {
      var bad = null, count = 0;
      items.forEach(function (i) {
        if (!i.f.n || !on(i.f)) return;
        var p = problem(i.f); i.box.classList.toggle("bad", !!p); i.err.textContent = p; i.err.classList.toggle("show", !!p); if (p) { count++; bad = bad || i; }
      });
      warn(count);
      if (bad) { var c = bad.box.querySelector("input:not([hidden]),textarea,.cal__d:not(:disabled)"); if (c) c.focus({ preventScroll: true }); bad.box.scrollIntoView({ block: "center", behavior: still ? "auto" : "smooth" }); }
      return !bad;
    }
    me.show = function () { $("pName").textContent = T(def.title); progress(); };
    back.onclick = function () { screen("pick"); };
    form.addEventListener("keydown", function (e) { if (e.key === "Enter" && e.target.tagName === "INPUT") e.preventDefault(); });
    form.addEventListener("submit", function (e) { e.preventDefault(); if (check()) submit(me); });
    me.payload = function () {
      return { form: kind, form_title: def.title, website: hp.value, name: V.name.trim(), age: +V.age, contact: answer({ n: "contact" }), email: answer({ n: "email" }),
        sections: def.parts.map(function (s, si) {
          return { title: s.title, rows: items.filter(function (i) { return i.part === si && i.f.n && on(i.f) && answer(i.f); }).map(function (i) { return { n: i.f.n, q: i.f.l, a: answer(i.f) }; }) };
        }), booked: booked() };
    };
    /* The date and time asked for, used to name the applicant's file */
    function booked() {
      var n = ["first_choice", "session_slot", "training_start"].filter(function (k) { var i = byName(k); return i && on(i.f) && V[k] && V[k].d; })[0];
      return n ? { d: V[n].d, t: V[n].t == null ? null : V[n].t } : null;
    }
    me.sendBtn = send; changed();
  }

  /* ---- SCREENS: age check, choice of form, form ---- */
  var overlay = $("overlay"), gate = $("gate"), pick = $("pick"), appNav = $("appNav"), shell = $("formShell"), made = {}, passed = false, wanted = null, opener = null;
  function screen(name) {
    gate.hidden = name !== "gate"; pick.hidden = name !== "pick"; appNav.hidden = shell.hidden = name !== "form"; overlay.scrollTop = 0;
  }
  window.startForm = function (kind) {
    if (!FORMS[kind]) return;
    var fresh = !made[kind]; if (fresh) { made[kind] = new Form(kind); $("formHost").appendChild(made[kind].el); }
    Object.keys(made).forEach(function (k) { made[k].el.hidden = k !== kind; });
    screen("form"); made[kind].show();
  };
  window.openOverlay = function (kind) {
    wanted = FORMS[kind] ? kind : null; opener = document.activeElement;
    overlay.style.display = "block"; document.body.style.overflow = "hidden";
    void overlay.offsetHeight; requestAnimationFrame(function () { overlay.classList.add("visible"); });
    if (!passed) screen("gate"); else if (wanted) window.startForm(wanted); else screen("pick");
  };
  window.passGate = function () { passed = true; if (wanted) window.startForm(wanted); else screen("pick"); };
  window.closeOverlay = function () {
    overlay.classList.remove("visible"); document.body.style.overflow = "";
    setTimeout(function () { overlay.style.display = "none"; }, still ? 0 : 300); if (opener && opener.focus) opener.focus();
  };

  /* ---- RESULT POPUP ---- */
  var nt = $("notice"), ntEsc = null;
  function notice(kind, title, text, act, alt) {
    $("ntBox").className = "appres__box appres__box--" + kind; $("ntIcon").textContent = kind === "ok" ? "\u2713" : kind === "err" ? "!" : "";
    $("ntTitle").textContent = title; $("ntText").textContent = text;
    [["ntAct", act], ["ntAlt", alt]].forEach(function (p) { var b = $(p[0]); b.hidden = !p[1]; if (p[1]) { b.textContent = p[1].label; b.onclick = p[1].fn; } });
    ntEsc = alt ? alt.fn : act ? act.fn : null; nt.hidden = false; if (act) setTimeout(function () { $("ntAct").focus(); }, 40);
  }
  function hide() { nt.hidden = true; }
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (!nt.hidden) { if (ntEsc) ntEsc(); } else if (overlay.classList.contains("visible")) window.closeOverlay();
  });

  /* ---- SENDING ---- */
  function post(p, mode) { return fetch(CFG.applyUrl, { method: "POST", mode: mode, headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(p) }); }
  function submit(form) {
    var btn = form.sendBtn; btn.disabled = true;
    notice("wait", T("Sending your application\u2026"), T("Please wait. Do not close this page."));
    function failed(msg) {
      btn.disabled = false;
      notice("err", T("Could not send"), (msg || T("The application could not be sent. Check your connection and try again.")) + " " + T("Your answers are still on this page."),
        { label: T("Try again"), fn: function () { hide(); submit(form); } }, { label: T("Close"), fn: hide });
    }
    if (!CFG.applyUrl) { if (window.console) console.error("applyUrl is empty in config.js, so applications cannot be sent."); failed(); return; }
    form.id = form.id || (window.crypto && crypto.randomUUID ? crypto.randomUUID() : Date.now() + "-" + Math.random().toString(36).slice(2, 10));
    var p = form.payload(); p.lang = LANG; p.submission_id = form.id; p.submitted_at = new Date().toISOString(); p.key = CFG.applyKey || "";
    /* text/plain keeps this a "simple" request, so the browser sends no CORS preflight */
    post(p, "cors").then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json().catch(function () { return { ok: true }; });
    }).catch(function (e) {
      if (/^HTTP/.test(e.message)) throw e;
      /* The reply could not be read. Send once more without reading it: the script skips an id it already saved. */
      return post(p, "no-cors").then(function () { return { ok: true }; });
    }).then(function (d) {
      if (d && d.ok === false) { var er = new Error("server"); er.code = d.error; throw er; }
      notice("ok", T("Application sent"), T("Thank you. If your application is accepted, the Mistress will contact you within 48 hours, mostly via Telegram or your email. Please do not message repeatedly while you wait."),
        { label: T("Back to home"), fn: function () { location.replace("index.html"); } });
    }).catch(function (e) {
      failed(e.code === "busy" ? T("Too many requests right now. Please try again in a minute.") : e.code ? T("Some details were not accepted. Please check your answers.") : null);
    });
  }
})();
