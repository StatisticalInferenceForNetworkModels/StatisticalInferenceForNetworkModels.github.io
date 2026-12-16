/* SINM page renderer. You should not need to edit this file.
   Each page decides which year to show from its URL (/archive/2025/ -> 2025;
   the home page -> currentYear), loads /years/<year>.js, and builds the page. */
(function () {
  var C = window.SINM_CONFIG;
  var m = location.pathname.match(/\/(\d{4})\/?(index\.html)?$/);
  var year = m ? +m[1] : C.currentYear;
  var isCurrent = year === C.currentYear;

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function link(text, url) { return url ? '<a href="' + esc(url) + '"' +
    (/^https?:/.test(url) ? ' target="_blank" rel="noopener"' : "") + ">" + esc(text) + "</a>" : esc(text); }

  function nav(d) {
    var items = [["Home", "#top"]];
    if (d.schedule) items.push(["Schedule", "#schedule"]);
    if (d.invited) items.push(["Invited Speakers", "#invited"]);
    if (isCurrent && d.submit !== false) items.push(["Submit Abstract", "mailto:" + C.email]);
    items.push(["Contact", "mailto:" + C.email]);
    var yrs = C.years.map(function (y) {
      var href = y === C.currentYear ? "/" : "/archive/" + y + "/";
      return '<a href="' + href + '"' + (y === year ? ' class="on"' : "") + ">" + y + "</a>";
    }).join("");
    return '<header class="bar"><div class="wrap"><a class="brand" href="/">' + esc(C.shortTitle) +
      "</a><nav>" + items.map(function (i) { return '<a href="' + i[1] + '">' + i[0] + "</a>"; }).join("") +
      '<details class="years"><summary>' + year + " ▾</summary><div>" + yrs + "</div></details></nav></div></header>";
  }

  function hero(d) {
    return '<section class="hero" id="top" style="background-image:url(\'' + esc(d.hero) + '\')"><div class="wrap">' +
      "<h1>" + esc(d.title || C.title) + "</h1><p>" + esc(d.tagline) + "</p>" +
      (d.date ? '<p class="when">' + esc(d.date) + (d.city ? " · " + esc(d.city) : "") + "</p>" : "") +
      "</div></section>";
  }

  function people(list) {
    return "<ul class=\"people\">" + list.map(function (p) {
      return "<li><strong>" + link(p.name, p.url) + "</strong>" + (p.affiliation ? ", " + esc(p.affiliation) : "") +
        (p.title ? " — <em>" + esc(p.title) + "</em>" : "") + (p.abstract ? "<p>" + esc(p.abstract) + "</p>" : "") + "</li>";
    }).join("") + "</ul>";
  }

  function schedule(rows) {
    return '<div class="table"><table><thead><tr><th>Time</th><th>Title</th><th>Speaker</th><th>Type</th></tr></thead><tbody>' +
      rows.map(function (r) {
        var brk = !r.speaker && !r.type;
        return "<tr" + (brk ? ' class="break"' : "") + "><td>" + esc(r.time) + "</td><td>" + esc(r.title) +
          "</td><td>" + esc(r.speaker) + "</td><td>" + esc(r.type) + "</td></tr>";
      }).join("") + "</tbody></table></div>";
  }

  function block(id, title, v, fn) {
    if (!v) return "";
    var body = typeof v === "string" ? v : fn(v);
    return '<section id="' + id + '">' + (title ? "<h1>" + title + "</h1>" : "") + body + "</section>";
  }

  function sidebar(d) {
    var s = "";
    if (d.keyDates && d.keyDates.length) s += "<h3>Key dates</h3><ul>" +
      d.keyDates.map(function (k) { return "<li>" + esc(k) + "</li>"; }).join("") + "</ul>";
    if (d.links && d.links.length) s += "<h3>Links</h3><ul>" +
      d.links.map(function (l) { return "<li>" + link(l[0], l[1]) + "</li>"; }).join("") + "</ul>";
    return s ? '<aside class="side">' + s + "</aside>" : "";
  }

  function render(d) {
    document.title = (isCurrent ? "" : year + " · ") + C.title + " (" + C.shortTitle + ")";
    var notice = isCurrent ? "" : '<div class="archive-note wrap">You are viewing the archived SINM ' + year +
      ' page. <a href="/">Go to the current edition (' + C.currentYear + ")</a>.</div>";
    document.getElementById("app").innerHTML = nav(d) + hero(d) + notice +
      '<main class="wrap grid">' + sidebar(d) + '<div class="content">' +
      block("about", "", d.intro) +
      block("schedule", "Schedule", d.schedule, schedule) +
      block("invited", "Invited Speakers", d.invited, people) +
      block("organizers", "Organizers", d.organizers, function (v) {
        return people(v) + (d.organizersNote ? '<p class="note">' + d.organizersNote + "</p>" : ""); }) +
      "</div></main>" +
      '<footer class="wrap">' + esc(C.title) + " · A NetSci satellite symposium · " + link(C.email, "mailto:" + C.email) + "</footer>";
    if (location.hash) { var el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView(); }
  }

  window.SINM = { addYear: render };
  if (C.years.indexOf(year) < 0) { location.replace("/"); return; }
  var s = document.createElement("script");
  s.src = "/years/" + year + ".js";
  s.onerror = function () { document.getElementById("app").innerHTML =
    '<p class="wrap">Could not load the ' + year + ' page. <a href="/">Go to the home page</a>.</p>'; };
  document.head.appendChild(s);
})();
