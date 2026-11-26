if (!window.__enc) {
  window.__enc = function (s) {
    var b = new TextEncoder().encode(String(s)), o = "", C = 0x8000;
    for (var i = 0; i < b.length; i += C) o += String.fromCharCode.apply(null, b.subarray(i, i + C));
    return window.btoa(o);
  };
  window.__dec = function (s) {
    var bin = window.atob(String(s)), u = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(u);
  };
}
window.__fixOpts = function (o) {
  if (!o) return o;
  var rev = {"每个时刻":"every tick","每 2 个时刻":"every 2 ticks","每 5 个时刻":"every 5 ticks","每 20 个时刻":"every 20 ticks","科学记数法":"scientific","工程记数法":"engineering","标准记数法":"standard","混合记数法":"mixed","十六进制":"hexadecimal","二进制":"binary","符号记数法":"symbols","超运算记数法":"tetrational","普通":"normal","暗色":"dark","新建存档":"new save","覆盖":"overwrite","对数":"logarithm","线性":"linear"};
  var keys = ["visUpd","not","theme","saveImp","featPerc","fonts"];
  for (var i = 0; i < keys.length; i++) { var k = keys[i], v = o[k]; if (typeof v === "string" && rev[v]) o[k] = rev[v]; }
  return o;
};
window.__fixModes = function (p) {
  if (!p || !Array.isArray(p.modes)) return p;
  var m = {"极限":"extreme","硬核":"hard","普通":"normal","荒诞":"absurd","简单":"easy","极端":"extreme"};
  p.modes = p.modes.map(function (x) { return m[x] || x; });
  if (p.autoModes) { var am = {"时间":"TIME","数量":"AMOUNT"}; for (var k in p.autoModes) { var v = p.autoModes[k]; if (am[v]) p.autoModes[k] = am[v]; } }
  return p;
};
function loadGame() {
	let ls = localStorage.getItem("dist-inc" + betaID);
	loaded = true;
	if (!((ls || "x") == "x")) {
		let data = JSON.parse(window.__dec(ls));
		player = transformToEN(data, DEFAULT_START); if (window.__fixOpts) window.__fixOpts(player.options); if (window.__fixModes) window.__fixModes(player);
		player.tab = DEFAULT_START.tab;
		player.optionsTab = DEFAULT_START.optionsTab;
	}
	let all = JSON.parse(
		window.__dec(
			localStorage.getItem("dist-inc-saves" + betaID)
				? localStorage.getItem("dist-inc-saves" + betaID)
				: window.__enc(JSON.stringify([]))
		)
	);
	if (player.modes.includes("absurd"))
		if (!confirm("您确定要在荒诞模式中继续玩吗？如果错过此对话框，刷新后即可再次出现。")) {
			let s = transformToEN(DEFAULT_START);
			if (all.indexOf(null) > -1) s.savePos = all.indexOf(null) + 1;
			else s.savePos = all.length + 1;
			if (s.savePos > MAX_SAVES) s.savePos = MAX_SAVES;
			player = transformToEN(s)
			player.modes = []
			localStorage.setItem("dist-inc" + betaID, window.__enc(JSON.stringify(ENString(player))));
			if (
				(all.includes(null) || all[player.savePos - 1] === undefined || all[player.savePos - 1].savePos == player.savePos) &&
				all.length >= player.savePos
			)
				all[player.savePos - 1] = ENString(player);
			else all.push(ENString(player));
			localStorage.setItem("dist-inc-saves" + betaID, window.__enc(JSON.stringify(all)));
			reload();
		}
	let c = 1;
	for (let i = 0; i < all.length; i++)
		if (all[i] !== null) {
			if (all[i].saveID == player.saveID && i < MAX_SAVES) c = i + 1;
			if (i >= MAX_SAVES) all[i] = undefined;
		}
	localStorage.setItem("dist-inc-saves" + betaID, window.__enc(JSON.stringify(all)));
	player.savePos = c;
	modeLoad([]);
	loadOptions(); if (window.__fixOpts) window.__fixOpts(player.options);
	setupHTML();
	if (modeActive("hikers_dream")) {
		updateTempHikersDream();
		calcInclines();
	}
	completedModeCombos = getCompletedModeCombos();
	completedModeCombos = completedModeCombos.map(x => calcModeAndBalanceName(x).balanceName);
	completedModeCombos = completedModeCombos.filter((x,i) => i==completedModeCombos.indexOf(x));
	interval = setInterval(function () {
		simulateTime();
	}, 50);
	intervalPerSec = setInterval(function () {
		autoPerSec();
		updateHTMLPerSec();
	}, 1000);
}

function onVersionChange() {
	return;
}

function simulateTime() {
	let time = nerfOfflineProg(new ExpantaNum(getCurrentTime()).sub(player.time!==undefined?player.time:getCurrentTime()));
	if (time.isNaN()) time = new ExpantaNum(0) 
	player.time = getCurrentTime();
	gameLoop(time.div(1000));
}

function modeLoad(resetted) {
	if (!resetted.includes("extremeStad") && modeActive("extreme")) if (player.activeFC==6) resetted = resetted.filter(x => x!="activeFC")
	if (player.elementary.bosons.scalar.higgs.upgrades.includes("1;0;0")) resetted = resetted.filter(x => x != "bestMotive")
	if (hasMltMilestone(3) && modeActive("hikers_dream")) resetted = resetted.filter(x => x != "energyUpgs");
	if (tmp.ach) if (tmp.ach[141].has) resetted = resetted.filter(x => x != "geners" && x != "genLvl")
	if (player.modes.some(x => Object.keys(MODE_VARS).includes(x))) {
		player.modes
			.filter(x => Object.keys(MODE_VARS).includes(x))
			.forEach(x =>
				(function () {
					let data = MODE_VARS[x];
					for (let i = 0; i < Object.keys(data).length; i++) {
						if (player[Object.keys(data)[i]] === undefined || resetted.includes(Object.keys(data)[i]))
							player[Object.keys(data)[i]] = deepCopy(Object.values(data)[i]);
					}
					player = MODE_EX[x](player);
				})()
			);
	}
}

function checkNaN() {
	if (player.distance.isNaN()) {
		exportSave()
		alert("我们在您的存档中发现了NaN错误！我们已将您的存档导出到了剪贴板(尽管它已经坏了)，并将硬重置您的游戏，以消除此错误。请进入Discord频道(位于选项菜单内)并告诉他们所发生的事情，希望您的存档能够恢复。我们对此错误感到非常抱歉。")
		hardReset(true)
	}
}