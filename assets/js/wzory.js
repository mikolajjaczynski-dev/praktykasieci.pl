/* Wzory w artykułach (math: true). Jekyll zamienia $$…$$ na \(…\) i \[…\], a tu rysuje je KaTeX z tego samego serwera. */
document.addEventListener("DOMContentLoaded", function () {
  var tresc = document.querySelector(".wpis-tresc");
  if (!tresc || !window.katex) return;
  var chodzik = document.createTreeWalker(tresc, NodeFilter.SHOW_TEXT), wezly = [], w;
  while ((w = chodzik.nextNode())) if (!w.parentElement.closest("pre,code,script")) wezly.push(w);
  wezly.forEach(function (n) {
    var czesci = n.data.split(/(\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\))/);
    if (czesci.length < 2) return;
    var f = document.createDocumentFragment();
    czesci.forEach(function (c) {
      var blok = c.slice(0, 2) === "\\[";
      if (!blok && c.slice(0, 2) !== "\\(") { f.append(c); return; }
      var el = document.createElement(blok ? "div" : "span");
      if (blok) el.className = "wzor";
      katex.render(c.slice(2, -2), el, { displayMode: blok, throwOnError: false, strict: false });
      f.append(el);
    });
    n.replaceWith(f);
  });
});
