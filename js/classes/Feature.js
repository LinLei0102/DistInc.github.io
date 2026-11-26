// resZhSpace
window.dispZh = function (s) { var m = {"rockets":"火箭","rocket fuel":"火箭燃料","rank":"级别","tier":"阶层","collapse":"坍缩","time reversal":"时间反演","pathogens":"病原体","dark circle":"黑暗圆环","infinity":"无限","elementary":"基本粒子","elementary particles":"基本粒子","multiverse":"多宇宙","automation":"自动化","scrap":"碎屑","scraps":"碎屑","cadavers":"残骸","knowledge":"知识","rank cheapener":"级别降价器","tier bot":"阶层机器人","hadronic challenge":"强子挑战","quantum foam":"量子泡沫","multiversal compressors":"多元压缩器","the furnace":"熔炉","skyrmions":"斯格明子","entropy":"熵","life essence":"生命精华","multiversal energy":"多元能量","dark matter":"暗物质","dark cores":"黑暗核心","time cubes":"时间方盒","intelligence":"智慧","endorsements":"认可","endorsement":"认可","scaled endorsements":"折算认可","strings":"弦","entangled strings":"纠缠弦","preons":"前子","accelerons":"加速子","inflatons":"暴胀子","hadrons":"强子","supersymmetric particles":"超对称粒子","theory points":"学说点数","purge power":"净化能量","molten bricks":"熔化砖","blue flame":"蓝焰","dc":"黑暗圆环","ascension":"飞升","stadium":"竞技场","pantheon":"万神殿","derivatives":"导数","theory":"学说","planck":"普朗克","ascension power":"飞升能量","quarks":"夸克","leptons":"轻子","fermions":"费米子","bosons":"玻色子","gluons":"胶子","strings2":"弦"}; if (typeof s !== "string") return s; var v = m[String(s).toLowerCase()]; return v === undefined ? s : v; };
class Feature {
	constructor(data) {
		this.name = data.name;
		this.req = data.req;
		this.res = data.res;
		this.display = data.display;
		this.r = data.reached || (function() { return false });
		this.spec = data.spec ? data.spec : Array.isArray(data.res);
		this.superSpec = data.superSpec || false
		this.resName = data.resName || "???"
		this.disp = data.displayName ? data.displayName : data.name;
		this.progress = data.progress
			? data.progress
			: function () {
					return 0;
			  };
		this.res_amt = data.res_amt || 1;
		this.specRes = data.specRes || [];
	}

	amt(x = 1) {
		if (this.res_amt > 1) {
			if (this.superSpec?this.superSpec[x - 1]:false) return this.res[x - 1]()
			else return this.spec[x - 1] ? player[this.res[x - 1][0]][this.res[x - 1][1]] : player[this.res[x - 1]];
		} else {
			if (this.superSpec) return this.res()
			else return this.spec ? player[this.res[0]][this.res[1]] : player[this.res];
		}
	}

	dispAmt(x = 1) {
		if (this.specRes[x-1]) return this.specRes[x-1]
		if (this.res_amt > 1) {
			if (this.superSpec?this.superSpec[x - 1]:false) return capitalFirst(this.resName[x - 1])
			else return this.spec[x - 1] ? capitalFirst(this.res[x - 1][1]) : capitalFirst(this.res[x - 1]);
		} else {
			if (this.superSpec) return capitalFirst(this.resName)
			else return this.spec ? capitalFirst(this.res[1]) : capitalFirst(this.res);
		}
	}

	get reached() {
		if (this.res_amt > 1) {
			let bool = true;
			for (let i = 1; i <= this.res_amt; i++) bool = (bool && this.amt(i).gte(this.req[i - 1])) || this.r();
			return bool;
		} else return this.amt().gte(this.req()) || this.r();
	}

	get desc() {
		if (this.res_amt > 1) {
			let desc = "到达 ";
			if (!this.reached) {
				for (let i = 1; i <= this.res_amt; i++) {
					desc +=
						this.display[i - 1](this.req[i - 1]) +
						(this.res[i - 1] == "distance" ? "" : (" " + window.dispZh(this.dispAmt(i))));
					if (i == this.res_amt - 1) desc += "，以及 ";
					else if (i < this.res_amt - 1) desc += "、";
				}
				desc +=
					" 以解锁 " + window.dispZh(this.disp) + " (" + showNum(new ExpantaNum(this.progress() || 0).times(100)) + "%)";
				return desc;
			} else return "";
		} else {
			return this.reached
				? ""
				: "到达 " +
						this.display(this.req()) +
						" " +
						(this.res == "distance" ? "" : (window.dispZh(((this.name == 'multiversal compressors') ? this.resName : this.dispAmt())) + " ")) +
						"以解锁 " +
						window.dispZh(this.disp) +
						" (" +
						showNum(new ExpantaNum(this.progress() || 0).times(100)) +
						"%)";
		}
	}
}
