const COLLAPSE_UNL = new ExpantaNum(50 * DISTANCES.Mpc);
const ESSENCE_MILESTONES = {
	1: {
		req: new ExpantaNum(1),
		desc: "时间加快100倍，但随着游戏进度效果减少(最少为2倍，在50兆秒差距时达到此数值)。",
		disp: function () {
			return showNum(collapseMile1Eff()) + "x";
		}
	},
	2: { 
		req: new ExpantaNum(2),
		desc: "时间加快。",
		disp: function() {
			return showNum(modeActive("extreme")?2:5)+"x"
		},
	},
	3: { req: new ExpantaNum(3), desc: "重置时直接获得10个火箭。" },
	4: { req: new ExpantaNum(5), desc: "重置时直接获得1点火箭燃料" },
	5: {
		req: new ExpantaNum(10),
		desc: "解锁燃料机器人，根据时间方盒数值，增加残骸的获取量。",
		disp: function () {
			return showNum(collapseMile5Eff()) + "x";
		}
	},
	6: { req: new ExpantaNum(15), desc: "火箭的获取量变为10倍。" },
	7: { req: new ExpantaNum(25), desc: "重置时保留时间反演升级。" },
	8: {
		req: new ExpantaNum(50),
		desc: "时间速度以较低的倍率增加火箭的获取量。",
		disp: function () {
			return showNum(collapseMile8Eff()) + "x";
		}
	},
	9: {
		req: new ExpantaNum(75),
		desc: "每秒获得当前产量1%的火箭(不受时间速度影响)。"
	},
	10: {
		req: new ExpantaNum(100),
		desc: "根据生命精华数值，增加残骸的获取量。",
		disp: function () {
			return showNum(collapseMile10Eff()) + "x";
		}
	},
	11: { req: new ExpantaNum(1000), desc: "阶层不再重置级别。" },
	12: { req: new ExpantaNum(10000), desc: "级别不再重置任何东西。" }
};
const EM_AMT = Object.keys(ESSENCE_MILESTONES).length;
