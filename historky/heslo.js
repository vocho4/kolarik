/* Jedno heslo pro celé Historky z cest: <script src="heslo.js"></script> v <head>. Po zadání platí do zavření prohlížeče.
   Na úvodní stránce je vidět přebal; heslo se chce až po kliknutí na něj (window.historkyZeptejSe). */
(function () {
  var HESLO = 'kamo';
  var klic = 'historky-heslo';
  var naIndexu = /(^|\/)(index\.html)?$/.test(location.pathname);
  function odemceno() { try { return sessionStorage.getItem(klic) === '1'; } catch (e) { return false; } }
  function uloz() { try { sessionStorage.setItem(klic, '1'); } catch (e) {} }
  window.historkyOdemceno = odemceno;

  var st = document.createElement('style');
  st.textContent =
    'html.zamceno body > *:not(#hesloBrana) { display: none !important; }' +
    'html.zamceno body { background: #ffffff; }' +
    '#hesloBrana { max-width: 340px; margin: 18vh auto 0; padding: 0 20px; text-align: center; font-family: Georgia, "Times New Roman", serif; color: #000000; }' +
    '#hesloBrana.prekryv { position: fixed; inset: 0; max-width: none; margin: 0; padding: 20px; background: rgba(0,0,0,0.55); display: flex; align-items: center; justify-content: center; z-index: 50; }' +
    '#hesloBrana.prekryv .okno { background: #ffffff; border-radius: 12px; padding: 26px 22px 20px; width: 100%; max-width: 340px; box-shadow: 0 8px 30px rgba(0,0,0,0.35); }' +
    '#hesloBrana label { display: block; font-style: italic; margin-bottom: 0.7rem; }' +
    '#hesloBrana input { font: inherit; width: 100%; box-sizing: border-box; padding: 10px 12px; border: 1px solid #999999; border-radius: 8px; background: #f4f4f4; color: #000000; text-align: center; letter-spacing: 0.15em; }' +
    '#hesloBrana button { font: inherit; margin-top: 0.7rem; padding: 9px 22px; border: 0; border-radius: 8px; background: #000000; color: #fff; cursor: pointer; }' +
    '#hesloBrana p { color: #000000; min-height: 1.4em; margin: 0.6rem 0 0; font-style: italic; }' +
    '#hesloBrana a { color: #000000; font-size: 0.9rem; cursor: pointer; }';
  document.head.appendChild(st);

  function formular(prekryv, onOk) {
    if (document.getElementById('hesloBrana')) return;
    var f = document.createElement('form');
    f.id = 'hesloBrana'; f.autocomplete = 'off';
    if (prekryv) f.className = 'prekryv';
    f.innerHTML = '<div class="okno"><label for="hesloKap">Historky z cest jsou zamčené. Zadejte heslo.</label>' +
      '<input type="password" id="hesloKap" autocomplete="off">' +
      '<button type="submit">Odemknout</button><p id="hesloKapChyba" role="alert"></p>' +
      (prekryv ? '<a id="hesloZpet" role="button" tabindex="0">← Zpět k obálce</a>' : '<a href="index.html">← Zpět na úvod</a>') + '</div>';
    document.body.appendChild(f);
    var pole = f.querySelector('input'), ch = f.querySelector('p');
    pole.focus();
    function zavri() { f.remove(); document.removeEventListener('keydown', esc); }
    function esc(e) { if (e.key === 'Escape') zavri(); }
    if (prekryv) {
      document.addEventListener('keydown', esc);
      f.querySelector('#hesloZpet').addEventListener('click', zavri);
      f.addEventListener('click', function (e) { if (e.target === f) zavri(); });
    }
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (pole.value.trim() === HESLO) { uloz(); zavri(); onOk(); }
      else { ch.textContent = 'Heslo nesouhlasí. Zkuste to znovu.'; pole.select(); }
    });
  }

  if (naIndexu) {
    window.historkyZeptejSe = function (onOk) { if (odemceno()) onOk(); else formular(true, onOk); };
    return;
  }
  if (odemceno()) return;
  var root = document.documentElement;
  root.classList.add('zamceno');
  function vloz() { formular(false, function () { root.classList.remove('zamceno'); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', vloz); else vloz();
})();
