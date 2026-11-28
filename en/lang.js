// 中英切换：两版共用同一份存档（同源 localStorage）
window.distincSwitchLang = function (to) {
  var inEn = location.pathname.indexOf("/en/") !== -1;
  try { localStorage.setItem("distinc-lang", to); } catch (e) {}
  if (to === "en") location.href = inEn ? "main.html" : "en/main.html";
  else location.href = inEn ? "../main.html" : "main.html";
};
(function () {
  var inEn = location.pathname.indexOf("/en/") !== -1;
  var zh = document.getElementById("distinc-lang-zh");
  var en = document.getElementById("distinc-lang-en");
  if (!zh || !en) return;
  zh.className = "btn tb opt ob" + (inEn ? "" : " optActive");
  en.className = "btn tb opt ob" + (inEn ? " optActive" : "");
  var ub = document.getElementById("distinc-units");
  var curU = "zh"; try { curU = localStorage.getItem("distinc-units") || "zh"; } catch (e) {}
  if (ub) ub.textContent = "单位：" + (curU === "en" ? "英文" : "中文");
  window.distincToggleUnits = function () {
    var cur = "zh"; try { cur = localStorage.getItem("distinc-units") || "zh"; } catch (e) {}
    var next = cur === "zh" ? "en" : "zh";
    try { localStorage.setItem("distinc-units", next); } catch (e) {}
    var b = document.getElementById("distinc-units");
    if (b) b.textContent = "单位：" + (next === "zh" ? "中文" : "英文");
    if (typeof updateHTML === "function") { try { updateHTML(); } catch (e) {} }
  };
  zh.title = inEn ? "切回简体中文版" : "当前：简体中文";
  en.title = inEn ? "当前：English" : "切换到英文原版";
})();