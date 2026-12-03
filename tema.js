// 2.19.7 · Modo claro de 7:00 a 18:59 y oscuro de 19:00 a 6:59, con la hora del teléfono.
// Va en el <head> de cada página, antes de pintar, para que no parpadee. Solo cambian los colores:
// cada página trae su paleta clara en html[data-theme="light"]. Se revisa cada minuto y al volver a
// la pestaña, así cambia sola a las 7:00 y a las 19:00 aunque la página siga abierta.
(function () {
  var d = document.documentElement;
  function apply() {
    var h = new Date().getHours(), t = h >= 7 && h < 19 ? "light" : "dark";
    if (d.getAttribute("data-theme") !== t) {
      d.setAttribute("data-theme", t);
      try { d.dispatchEvent(new CustomEvent("nova-tema", { detail: t })); } catch (e) {}
    }
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", t === "light" ? "#F5F2EA" : "#0F0F12");
  }
  apply();
  setInterval(apply, 60000);
  document.addEventListener("visibilitychange", function () { if (!document.hidden) apply(); });
})();
