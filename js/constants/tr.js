const TR_UPGS = {
	1: {
		cost: function(){
			return new ExpantaNum(50)
		},
		desc: "每次提升级别或阶层都使时间方盒的获取量增加10%。",
		current: function () {
			return tr1Eff();
		},
		disp: function (x) {
			return showNum(x) + "x";
		}
	},
	2: {
		cost: function(){
			return new ExpantaNum(300)
		},
		desc: "时间加快log(n+1)倍，其中n为时间方盒数值。",
		current: function () {
			return tr2Eff();
		},
		disp: function (x) {
			return showNum(x) + "x";
		}
	},
	3: { cost: function(){return new ExpantaNum(1000)}, desc: "级别需求的公式缓和10%。" },
	4: {
		cost: function(){
			return new ExpantaNum(2500)
		},
		desc: "每有1数量级的火箭，时间方盒的获取量就增加33%(在较高数值时达到软上限)。",
		current: function () {
			return tr4Eff();
		},
		disp: function (x) {
			return showNum(x) + "x";
		}
	},
	5: { cost: function(){return new ExpantaNum(15000)}, desc: "火箭燃料的效果增加10%。" },
	6: {
		cost: function(){
			return new ExpantaNum(25000)
		},
		desc: "每有1数量级的时间方盒，碎屑和智慧的获取量就增加10%。",
		current: function () {
			return tr6Eff();
		},
		disp: function (x) {
			return showNum(x) + "x";
		}
	},
	7: {
		cost: function(){
			return new ExpantaNum(40000)
		},
		desc: "每获得1个成就，时间就加快5%。",
		current: function () {
			return tr7Eff();
		},
		disp: function (x) {
			return showNum(x) + "x";
		}
	},
	8: {
		cost: function(){
			return new ExpantaNum(75000)
		},
		desc: "根据级别机器人的间隔数值，增加它的数量数值。",
		current: function () {
			return tr8Eff();
		},
		disp: function (x) {
			return showNum(x) + "x";
		}
	},
	9: {
		cost: function(){
			return new ExpantaNum(1.2e5)
		},
		desc: "根据阶层机器人的间隔数值，增加它的数量数值。效果比前一个升级弱。",
		current: function () {
			return tr9Eff();
		},
		disp: function (x) {
			return showNum(x) + "x";
		}
	},
	10: {
		cost: function(){
			return new ExpantaNum(2e5)
		},
		desc: "每有1数量级的时间方盒，火箭的获取量就增加10%(在较高数值时达到软上限)。",
		current: function () {
			return tr10Eff();
		},
		disp: function (x) {
			return showNum(x) + "x";
		}
	},
	11: {
		cost: function(){
			return new ExpantaNum(modeActive("extreme+hikers_dream") ? 1e70 : 1e60)
		},
		desc: "时间方盒和黑暗流互相加强，折算的级别延迟10级别出现。",
		current: function () {
			return tr11Eff();
		},
		disp: function (g) {
			return "时间方盒： " + showNum(g.cg) + " 倍，黑暗流： " + showNum(g.dcf) + "x";
		}
	},
	12: {
		cost: function(){
			return new ExpantaNum(modeActive("extreme+hikers_dream") ? 1e105 : 1e70)
		},
		desc: "黑暗圆环的每个组成部分都可以增加黑暗流的数值，折算的阶层延迟2阶层出现。",
		current: function () {
			return tr12Eff();
		},
		disp: function (x) {
			return showNum(x) + "x";
		}
	},
	13: {
		cost: function(){
			return new ExpantaNum(modeActive("extreme+hikers_dream") ? 1e115 : 1e105)
		},
		desc: "黑暗圆环的每个组成部分都可以增加病原体升级的效果。",
		current: function () {
			return tr13Eff();
		},
		disp: function (x) {
			return "+" + showNum(x.times(100)) + "%";
		}
	},
	14: {
		cost: function(){
			return new ExpantaNum(modeActive("extreme+hikers_dream") ? 1e123 : 1e115)
		},
		desc:
			"阶层不再重置任何东西。根据黑暗核心数值，使折算的阶层延迟出现。根据阶层数值，增加残骸的获取量。",
		current: function () {
			return tr14Eff();
		},
		disp: function (g) {
			return "阶层折算：延迟 " + showNum(g.ss) + " 次，残骸： " + showNum(g.cd) + "x";
		}
	},
	15: {
		cost: function(){
			return new ExpantaNum(modeActive("extreme+hikers_dream") ? 1e127 : 4.56e123)
		},
		desc:
			"折算的级别延迟32级别出现。根据黑暗核心数值，使黑暗圆环的所有效果变得更好。",
		current: function () {
			return tr15Eff();
		},
		disp: function (x) {
			return showNum(x) + "x";
		}
	},
	16: {
		cost: function(){
			return new ExpantaNum(4)
		},
		desc: "时间方盒的获取量和煤的获取量互相加强。",
		current: function () {
			return { tc: player.furnace.coal.plus(1).log10().sqrt().plus(1), co: player.tr.cubes.plus(1) };
		},
		disp: function (g) {
			return "时间方盒： " + showNum(g.tc) + " 倍，煤： " + showNum(g.co) + "x";
		}
	},
	17: {
		cost: function(){
			return new ExpantaNum(10)
		},
		desc: "根据时间方盒数值，使蓝色火焰的效果变得更好，获取火箭燃料不再重置任何东西。",
		current: function () {
			return player.tr.cubes.plus(1).times(10).slog(10);
		},
		disp: function (x) {
			return showNum(x) + "x";
		}
	},
	18: {
		cost: function(){
			return new ExpantaNum(500)
		},
		desc: "根据级别降价器数值，使时间加快。",
		current: function () {
			return ExpantaNum.pow(2, player.rankCheap.sqrt());
		},
		disp: function (x) {
			return showNum(x) + "x";
		}
	},
	19: {
		cost: function(){
			return new ExpantaNum(1e5)
		},
		desc: "根据级别降价器机器人的间隔数值，增加它的数量数值。",
		current: function () {
			return tr19Eff();
		},
		disp: function (x) {
			return showNum(x) + "x";
		}
	},
	20: {
		cost:function(){
			return new ExpantaNum(1.5e5)
		},
		desc: "级别降价器也可以使阶层降价，但倍率极低。",
		current: function () {
			return player.rankCheap.plus(1).log10().plus(1).log10().plus(1);
		},
		disp: function (x) {
			return "阶层花费提升速度减少 " + showNum(x) + " 倍";
		}
	},
	21: { cost: function(){ return new ExpantaNum(1e13)}, desc: "解锁自动熔炉。就这样，这是这些升级中最短的描述了，所以我决定加上一点废话。不然显示效果不太好。" },
	22: {
		cost: function(){
			return new ExpantaNum(1e24)
		},
		desc: "根据残骸数值，使级别降价器的效果变得更好(不追溯之前的)。",
		current: function () {
			return player.collapse.cadavers.plus(1).times(10).slog(10).sqrt();
		},
		disp: function (x) {
			return showNum(x) + "x";
		}
	},
	23: {
		cost: function(){
			return new ExpantaNum(2.5e26)
		},
		desc: "根据蓝色火焰数值，增加时间速度的数值。",
		current: function () {
			return ExpantaNum.pow(2.5, player.furnace.blueFlame);
		},
		disp: function (x) {
			return showNum(x) + "x";
		}
	},
	24: { cost: function(){return new ExpantaNum(1.2e30)}, desc: "“时骨无存”成就的奖励增加75%。" },
	25: { cost: function(){return new ExpantaNum(1e32)}, desc: "使煤的效果翻倍，且病原体的获取量变为原来的5倍。" },
	26: {
		cost: function(){
			return new ExpantaNum(modeActive("extreme+hikers_dream") ? 1e120 : 1e100)
		},
		desc: "根据黑暗流数值，使蓝色火焰的效果变得更好。",
		current: function () {
			let ret = tmp.dc.flow.max(1).log10().plus(1);
			return ret;
		},
		disp: function (x) {
			return showNum(x) + "x";
		}
	},
	27: {
		cost: function(){
			return new ExpantaNum(1e136)
		},
		desc: "根据煤数值，使病原体升级的效果变得更好。",
		current: function () {
			let ret = player.furnace.coal.plus(1).times(10).slog(10).sub(1).div(5).max(0);
			if (player.tr.upgrades.includes(32)) return player.furnace.coal.plus(1).log10().plus(1).log10().div(7.5).max(ret).times(1.04);
			else return ret
		},
		disp: function (x) {
			return "+" + showNum(x.times(100)) + "%";
		}
	},
	28: {
		cost: function(){
			return new ExpantaNum(modeActive("extreme+hikers_dream") ? 1e182 : 1e162)
		},
		desc: "根据煤数值，增加火箭的获取量。",
		current: function () {
			return player.furnace.coal.plus(1).pow(0.15);
		},
		disp: function (x) {
			return showNum(x) + "x";
		}
	},
	29: {
		cost: function(){
			return new ExpantaNum(modeActive("extreme+hikers_dream") ? 1e190 : 1e178)
		},
		desc: "根据黑暗流体和火箭数值，增加火箭的获取量。",
		current: function () {
			return player.rockets.plus(1).logBase(2).pow(player.dc.fluid.plus(1).times(10).slog(10).pow(2).max(1));
		},
		disp: function (x) {
			return showNum(x) + "x";
		}
	},
	30: {
		cost: function(){
			return new ExpantaNum(modeActive("extreme+hikers_dream") ? 1e210 : 1e190)
		},
		desc: "根据病原体数值，使时间速度变为某个数值为幂的指数。",
		current: function () {
			return extremeStadiumActive("flamis", 2)?new ExpantaNum(1):player.pathogens.amount.plus(1).log10().plus(1).times(10).slog(10).pow(1.2);
		},
		disp: function (x) {
			return "^" + showNum(x);
		}
	},
	31: { cost: function(){return new ExpantaNum("1e700")}, desc: "解锁第4个熔炉升级，煤的效果增加80%，极限模式对时间速度的减成效果更缓和。" },
	32: { 
		cost: function(){
			return new ExpantaNum(modeActive("extreme+hikers_dream") ? "8.8e888" : "8.8e880")
		}, 
		desc: "使上方升级的公式变得更好。" 
	},
	33: { 
		cost: function(){
			return new ExpantaNum(modeActive("extreme+hikers_dream") ? "1e1010" : "1e960")
		}, 
		desc: "火箭的效果还可以影响煤的获取量。" 
	},
	34: { 
		cost: function(){
			return new ExpantaNum(modeActive("extreme+hikers_dream") ? "1e1275" : "1e980")
		}, 
		desc: "根据蓝色火焰数值，增加时间速度的数值。",
		current: function() {
			return ExpantaNum.pow(10, player.furnace.blueFlame.pow(1.725));
		},
		disp: function(x) {
			return showNum(x)+"x"
		},
	},
	35: { 
		cost: function(){
			return new ExpantaNum(modeActive("extreme+hikers_dream") ? "1e1500" : "1e1350")
		}, 
		desc: "熔炉升级 4可以在熔炉挑战中生效，但效果减少。" 
	},
};
const TR_UPG_AMT = Object.keys(TR_UPGS).length;
