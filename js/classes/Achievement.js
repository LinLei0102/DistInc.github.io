window.__achParse = function (txt) {
  var t = String(txt).replace(/（/g, "(").replace(/）/g, ")");
  var guard = 0;
  while (t.indexOf("boolean(") !== -1 && guard++ < 20) {
    t = t.replace(/boolean\(([^)]*)\)/, function (m, args) {
      var a = args.split(",");
      return modeActive(a[0]) ? (a[1] || "") : (a[2] || "");
    });
  }
  t = t.replace(/showNup\[([^\]]*)\]/g, function (m, a) { return showNum(a); });
  t = t.replace(/showNum\(([^)]*)\)/g, function (m, a) { return showNum(a); });
  t = t.replace(/formatDistance\(([^)]*)\)/g, function (m, a) { return formatDistance(a); });
  t = t.replace(/formatTime\(([^)]*)\)/g, function (m, a) { return formatTime(a); });
  return t;
};
class Achievement {
	constructor(id) {
		this.name = id;
	}
	
	get has() { return player.achievements.includes(this.name) }

	parse(txt) { return window.__achParse(txt); }
	get reward() {
		return ACH_DATA.rewards[this.name] !== undefined ? this.parse(ACH_DATA.rewards[this.name]) : "";
	}

	get title() {
		return ACH_DATA.names[this.name] !== undefined ? ACH_DATA.names[this.name] : "";
	}

	get desc() {
		return (
			this.title +
			"\n" +
			(ACH_DATA.descs[this.name] !== undefined
				? this.parse(ACH_DATA.descs[this.name])
				: "目前还未引入。") +
			"\n" +
			(this.reward === "" ? "" : "奖励：" + this.reward)
		);
	}

	select() {
		tmp.selAch = this.name;
	}

	grant() {
		if (!player.achievements.includes(this.name) && getAllAchievements().includes(this.name)) {
			player.achievements.push(this.name);
			notifier.success("成就已获得：" + ACH_DATA.names[this.name]);
		}
	}
	
	static hasRow(x) { 
		for (let i=1;i<=ACH_DATA.cols;i++) if (!player.achievements.includes(x*10+i)) return false;
		return true;
	}
}
