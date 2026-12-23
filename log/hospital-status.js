/* PQ Robotics: Drone Hospital call handling.
   Drop this on any page with a "Call (404) 408-9063" link.
   When the shop is open, a call tap dials straight through.
   When it's closed (after hours, weekends, or the app is set to Closed / Out with a client),
   the tap opens a short note asking people to text instead.
   Around a holiday closure it also puts a notice across the top of the page.
   Include with:  <script defer src="/log/hospital-status.js"></script>
   Notice only, calls left alone:  <script defer src="/log/hospital-status.js" data-notice-only></script>  */
(function () {
  "use strict";
  var PHONE = "+14044089063";
  var STATUS_URL = "/log/status.json";
  var TEXT_BODY = "Hi PQ Robotics, I've got a drone that needs a look. ";
  var TZ = "America/New_York";   // the shop's clock, whatever time zone the visitor is in

  // Must match the app's schedule (2026-12-11, matches Google): Mon–Thu 9 AM–5:30 PM, Fri 10 AM–4 PM,
  // weekends closed. staff = the old front-desk hours, no longer on the schedule.
  var SCHEDULE = [
    { staff: null, tech: null },        // Sun closed
    { staff: null, tech: [540, 1050] }, // Mon 9–5:30
    { staff: null, tech: [540, 1050] },
    { staff: null, tech: [540, 1050] },
    { staff: null, tech: [540, 1050] }, // Thu 9–5:30
    { staff: null, tech: [600, 960] },  // Fri 10–4
    { staff: null, tech: null },        // Sat closed
  ];
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "June", "July", "Aug", "Sept", "Oct", "Nov", "Dec"];
  var COLORS = { open: "#6FAE86", staff: "#5A86D5", lunch: "#C9A45C", closed: "#B5503F" };

  function clock(m) {
    var h = Math.floor(m / 60) % 24, x = m % 60, ap = h >= 12 ? "PM" : "AM";
    return ((h + 11) % 12 + 1) + (x ? ":" + (x < 10 ? "0" + x : x) : "") + " " + ap;
  }

  // Holidays, every year by themselves. Must match the phone app (log/app.js), the daily report and Ward's guard.
  // Christmas (owner, 2026-12-22): closed Dec 23 to 25, back the next weekday.
  // Thanksgiving (owner, 2026-11-24): Wednesday 9 to 1, Thursday and Friday closed, back Monday.
  // Dates here are plain calendar days, kept in UTC so the visitor's time zone can't move them.
  function day(y, mo, d) { return new Date(Date.UTC(y, mo - 1, d)); }
  function plus(dt, n) { return new Date(dt.getTime() + n * 864e5); }
  function holiday(dt) {
    var y = dt.getUTCFullYear(), mo = dt.getUTCMonth() + 1, d = dt.getUTCDate();
    if (mo === 12 && d >= 23 && d <= 25) return { name: "Christmas", tech: null };
    if (mo === 11) {
      var thu = 1 + (4 - day(y, 11, 1).getUTCDay() + 7) % 7 + 21;
      if (d === thu || d === thu + 1) return { name: "Thanksgiving", tech: null };
      if (d === thu - 1) return { name: "Thanksgiving", tech: [540, 780] };
    }
    return null;
  }
  function hoursOn(dt) {
    var w = SCHEDULE[dt.getUTCDay()], h = holiday(dt);
    return h && w.tech ? { staff: null, tech: h.tech } : w;
  }
  function nextOpen(dt, m) {
    for (var i = 0; i < 15; i++) {
      var d = plus(dt, i), w = hoursOn(d), starts = [];
      if (w.staff) starts.push(w.staff[0]);
      if (w.tech) starts.push(w.tech[0]);
      starts.sort(function (a, b) { return a - b; });
      for (var j = 0; j < starts.length; j++)
        if (i > 0 || starts[j] > m)
          return { at: starts[j], day: d, when: i === 0 ? "today" : i === 1 ? "tomorrow" : DAYS[d.getUTCDay()] + (i > 3 ? ", " + shortDay(d) : "") };
    }
    return null;
  }
  function shortDay(d) { return MONTHS[d.getUTCMonth()] + " " + d.getUTCDate(); }
  function fullyClosed(d) { var h = holiday(d); return !!h && !h.tech; }

  // The closure to announce: from two days before it starts until the shop opens again.
  function closure(dt, m) {
    for (var i = -4; i <= 2; i++) {
      var first = plus(dt, i), h = holiday(first);
      if (!fullyClosed(first) || fullyClosed(plus(first, -1))) continue;
      var last = first;
      while (fullyClosed(plus(last, 1))) last = plus(last, 1);
      var back = nextOpen(last, 1440);
      if (dt > back.day || (+dt === +back.day && m >= back.at)) continue;
      return { name: h.name, first: first, last: last, back: back };
    }
    return null;
  }

  function atlanta() {
    var p = {};
    new Intl.DateTimeFormat("en-US", { timeZone: TZ, hour: "numeric", minute: "numeric", year: "numeric", month: "numeric", day: "numeric", hourCycle: "h23" })
      .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return { day: day(+p.year, +p.month, +p.day),
             m: parseInt(p.hour, 10) * 60 + parseInt(p.minute, 10), date: p.month + "/" + p.day + "/" + p.year };
  }
  function atlantaDate(ms) {
    return new Intl.DateTimeFormat("en-US", { timeZone: TZ, year: "numeric", month: "numeric", day: "numeric" }).format(new Date(ms));
  }

  function state(mode) {
    var now = atlanta(), m = now.m, w = hoursOn(now.day), off = closure(now.day, m);
    var away = off && now.day >= off.first;
    var staffNow = w.staff && m >= w.staff[0] && m < w.staff[1];
    var techNow = w.tech && m >= w.tech[0] && m < w.tech[1];
    var next = nextOpen(now.day, m);
    var nextLine = next ? "Next open " + next.when + " at " + clock(next.at) + "." : "";

    if (mode === "closed")
      return { c: COLORS.closed, status: away ? "Closed for " + off.name : "Closed right now", body: "Please reach out by text with your name and what's wrong, and we'll get back to you once we open back up. " + nextLine };
    if (mode === "client")
      return staffNow || techNow
        ? { c: COLORS.staff, status: "Out with a client", body: "The tech is out with a client right now. You can drop your drone off at the inbox in Suite 010 (basement level) \u2014 add your name, number and what's wrong \u2014 and we'll call you about the repair. Or send a text and we'll ring you back." }
        : { c: COLORS.lunch, status: "Out with a client", body: "We'll miss the call right now. Send a text with your name and what's wrong and we'll ring you straight back." };
    if (mode === "open")
      return { open: true, c: COLORS.open, status: "Open", body: "Someone's here now. Walk in, no appointment needed." };

    if (techNow)
      return { open: true, c: COLORS.open, status: "Open, tech on site", body: "We're in until " + clock(w.tech[1]) + ", so you can get it looked at and quoted today. Walk in, no appointment needed." };
    if (staffNow)
      return { open: true, c: COLORS.staff, status: "Front desk open", body: "Our front desk in Suite 010 (basement level) can take your drone in now and write up the job. The tech is in at " + clock(w.tech[0]) + " and will call you with a diagnosis." };
    if (w.staff && w.tech && m >= w.staff[1] && m < w.tech[0])
      return { c: COLORS.lunch, status: "Out to lunch", body: "Back at " + clock(w.tech[0]) + ". The safe mailbox in Suite 010 (basement level) is open if you'd rather leave it now — add your name, number and what's wrong." };
    return { c: COLORS.closed, status: away ? "Closed for " + off.name : "Closed right now", body: "Please reach out by text with your name and what's wrong, and we'll get back to you once we open back up. " + nextLine };
  }

  // The app publishes its override here. If it can't be read, fall back to the schedule.
  var mode = "auto";
  function loadMode() {
    try {
      var x = new XMLHttpRequest();
      x.open("GET", STATUS_URL + "?t=" + Date.now(), true);
      x.onload = function () {
        if (x.status < 200 || x.status >= 300) return;
        try {
          var d = JSON.parse(x.responseText);
          // An override only counts on the day it was set
          if (d.mode && d.mode !== "auto" && d.setAt && atlantaDate(d.setAt) === atlanta().date) mode = d.mode;
          else mode = "auto";
          if (mode === "open" && bar && bar.parentNode) bar.parentNode.removeChild(bar); // he opened up anyway
        } catch (e) { /* leave it on auto */ }
      };
      x.send();
    } catch (e) { /* leave it on auto */ }
  }

  function css() {
    var s = document.createElement("style");
    s.textContent = [
      ".pqs-bar{position:relative;z-index:50;background:#8E3527;color:#fff;text-align:center;font-size:15px;line-height:1.45;padding:10px 16px;font-family:inherit}",
      ".pqs-bar a{color:#fff;font-weight:700;text-decoration:underline}",
      ".pqs-wrap{position:fixed;inset:0;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center;padding:20px;z-index:99999;font-family:inherit}",
      ".pqs-box{background:#141418;color:#F1F1F3;border:1px solid #2B2B31;border-top:4px solid #6FAE86;border-radius:12px;max-width:390px;width:100%;padding:20px;box-shadow:0 20px 60px rgba(0,0,0,.6)}",
      ".pqs-label{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10px;letter-spacing:.2em;color:#9B9BA3;text-transform:uppercase}",
      ".pqs-status{font-size:21px;font-weight:800;margin-top:5px;display:flex;align-items:center;gap:9px;line-height:1.2}",
      ".pqs-dot{width:11px;height:11px;border-radius:50%;flex:none}",
      ".pqs-body{color:#C7CBD0;font-size:14.5px;line-height:1.5;margin-top:10px}",
      ".pqs-btns{display:flex;gap:9px;margin-top:16px}",
      ".pqs-btn{flex:1;text-align:center;text-decoration:none;border-radius:6px;padding:13px 10px;font-weight:700;font-size:15.5px;display:block}",
      ".pqs-call{background:#B5503F;color:#fff}",
      ".pqs-text{border:1px solid rgba(255,255,255,.3);color:#fff}",
      ".pqs-close{width:100%;background:none;border:0;color:#9B9BA3;font-size:13.5px;margin-top:12px;padding:6px;cursor:pointer;font-family:inherit}",
    ].join("");
    document.head.appendChild(s);
  }

  // "The shop is closed for Christmas" across the top of the page
  var bar = null;
  function notice() {
    var now = atlanta(), c = closure(now.day, now.m);
    var promise = document.querySelector("[data-pickup]"), left = nextOpen(now.day, now.m), today = hoursOn(now.day).tech;
    // The shop page's "ready to pick up before Christmas": only while that can still happen
    if (promise && c && left.day > c.last && !(today && now.m < today[1]))
      promise.textContent = "Reserve online. Pickup starts again " + DAYS[c.back.day.getUTCDay()] + ", " + shortDay(c.back.day) + ".";
    else if (promise && !c && now.day > day(now.day.getUTCFullYear(), 12, 25))
      promise.textContent = "Gifts and parts, ready to pick up.";
    if (!c || mode === "open") return;
    var span = +c.first === +c.last ? "on " + shortDay(c.first) : shortDay(c.first) + " to " + shortDay(c.last);
    bar = document.createElement("div");
    bar.className = "pqs-bar";
    bar.setAttribute("role", "status");
    bar.innerHTML = '<b></b> <span></span> <a href="sms:' + PHONE + '">Text us</a> any time.';
    bar.querySelector("b").textContent = "The shop is closed for " + c.name + ", " + span + ".";
    bar.querySelector("span").textContent = "Back " + DAYS[c.back.day.getUTCDay()] + ", " + shortDay(c.back.day) + " at " + clock(c.back.at) + ".";
    document.body.insertBefore(bar, document.body.firstChild);
    // First view only (owner, 2026-12-22): it slides off with the first scroll and doesn't come back at the top.
    // Taken out once the scrolling has settled, and the page is held still so nothing jumps.
    var settle;
    function gone() {
      if (!bar.parentNode) { window.removeEventListener("scroll", scrolled); return; }
      if (bar.getBoundingClientRect().bottom > 0) return;
      var mark = bar.nextElementSibling;
      while (mark && (/^(SCRIPT|STYLE|LINK|DIALOG)$/.test(mark.tagName) || !mark.offsetHeight || /fixed|sticky/.test(getComputedStyle(mark).position)))
        mark = mark.nextElementSibling;
      var before = mark ? mark.getBoundingClientRect().top : 0;
      bar.parentNode.removeChild(bar);
      window.removeEventListener("scroll", scrolled);
      var moved = mark ? mark.getBoundingClientRect().top - before : 0;
      if (moved) window.scrollBy({ top: moved, behavior: "instant" });
    }
    function scrolled() { clearTimeout(settle); settle = setTimeout(gone, 180); }
    window.addEventListener("scroll", scrolled, { passive: true });
  }

  function open(st) {
    // close any other popup first (e.g. the Education popup on the home page) so this one sits on top
    var other = document.querySelectorAll("dialog[open]");
    for (var i = 0; i < other.length; i++) other[i].close();
    var wrap = document.createElement("div");
    wrap.className = "pqs-wrap";
    wrap.setAttribute("role", "dialog");
    wrap.setAttribute("aria-label", "Drone Hospital status");
    wrap.innerHTML =
      '<div class="pqs-box" style="border-top-color:' + st.c + '">' +
        '<div class="pqs-label">Hospital status</div>' +
        '<div class="pqs-status"><span class="pqs-dot" style="background:' + st.c + '"></span><span></span></div>' +
        '<div class="pqs-body"></div>' +
        '<div class="pqs-btns">' +
          '<a class="pqs-btn pqs-call" href="sms:' + PHONE + '?&body=' + encodeURIComponent(TEXT_BODY) + '">Text (404) 408-9063</a>' +
        '</div>' +
        '<button class="pqs-close" type="button">Never mind</button>' +
      '</div>';
    wrap.querySelector(".pqs-status span:last-child").textContent = st.status;
    wrap.querySelector(".pqs-body").textContent = st.body;

    function shut() { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); document.removeEventListener("keydown", esc); }
    function esc(e) { if (e.key === "Escape") shut(); }
    wrap.addEventListener("click", function (e) { if (e.target === wrap) shut(); });
    wrap.querySelector(".pqs-close").addEventListener("click", shut);
    document.addEventListener("keydown", esc);
    document.body.appendChild(wrap);
  }

  function attach() {
    css();
    notice();
    loadMode();
    if (noticeOnly) return;
    document.addEventListener("click", function (e) {
      var a = e.target.closest ? e.target.closest('a[href^="tel:"]') : null;
      if (!a) return;
      var st = state(mode);
      if (st.open) return;          // open: let the call go straight through
      e.preventDefault();
      open(st);
    }, true);
  }

  var noticeOnly = !!(document.currentScript && document.currentScript.hasAttribute("data-notice-only"));
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", attach);
  else attach();
})();
