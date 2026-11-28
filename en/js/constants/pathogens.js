const PATHOGENS_UNL = new ExpantaNum(2.5e5);
const PTH_UPGS = {
	1: {
		start: new ExpantaNum(5),
		inc: new ExpantaNum(3.5),
		desc: "根据病原体数值，使时间反演升级 2的效果变得更好。"
	},
	2: { start: new ExpantaNum(100), inc: new ExpantaNum(10), desc: "根据残骸数值，增加火箭的获取量。" },
	3: { start: new ExpantaNum(100), inc: new ExpantaNum(10), desc: "根据残骸数值，增加时间方盒的获取量。" },
	4: { start: new ExpantaNum(800), inc: new ExpantaNum(4), desc: "根据病原体数值，增加最大速度的数值。" },
	5: { start: new ExpantaNum(300), inc: new ExpantaNum(10 / 3), desc: "增加病原体的获取量。" },
	6: {
		start: new ExpantaNum(800),
		inc: new ExpantaNum(12),
		desc: "将残骸转换为生命精华的转换率变得更高。"
	},
	7: { start: new ExpantaNum(3000), inc: new ExpantaNum(30), desc: "火箭获取量的软上限延迟出现。" },
	8: { start: new ExpantaNum(4000), inc: new ExpantaNum(40), desc: "火箭效果的软上限延迟出现。" },
	9: { start: new ExpantaNum(6000), inc: new ExpantaNum(60), desc: "残骸获取量的软上限延迟出现。" },
	10: { start: new ExpantaNum(8000), inc: new ExpantaNum(80), desc: "残骸效果的软上限延迟出现。" },
	11: {
		start: new ExpantaNum(1e75),
		inc: new ExpantaNum(1e5),
		desc: "根据病原体数值，使超级折算的火箭燃料延迟出现。",
		unl: function () {
			return tmp.inf ? tmp.inf.upgs.has("2;9") : false;
		}
	},
	12: {
		start: new ExpantaNum(1e80),
		inc: new ExpantaNum(1e3),
		desc: "根据火箭燃料数值，使折算的黑暗核心延迟出现。",
		unl: function () {
			return tmp.inf ? tmp.inf.upgs.has("2;9") : false;
		}
	},
	13: {
		start: new ExpantaNum(1e80),
		inc: new ExpantaNum(10),
		desc: "病原体升级 5额外获得2级。",
		unl: function () {
			return tmp.inf ? tmp.inf.upgs.has("2;9") : false;
		}
	},
	14: {
		start: new ExpantaNum(1e85),
		inc: new ExpantaNum(1e5),
		desc: "根据黑暗核心数值，使折算和超级折算的级别花费提升速度减少。",
		unl: function () {
			return tmp.inf ? tmp.inf.upgs.has("2;9") : false;
		}
	},
	15: {
		start: new ExpantaNum(1e85),
		inc: new ExpantaNum(1e15),
		desc: "折算的认可花费提升速度略微减少。",
		unl: function () {
			return tmp.inf ? tmp.inf.upgs.has("2;9") : false;
		}
	}
};
const PTH_AMT = Object.keys(PTH_UPGS).length;

const PTH_UPG_SCS = {
	1: new ExpantaNum(8),
	2: new ExpantaNum(10),
	3: new ExpantaNum(7),
	4: new ExpantaNum(16),
	5: new ExpantaNum(6),
	6: new ExpantaNum(6),
	7: new ExpantaNum(4),
	8: new ExpantaNum(4),
	9: new ExpantaNum(3),
	10: new ExpantaNum(3),
	11: new ExpantaNum(5),
	12: new ExpantaNum(4),
	13: new ExpantaNum(10),
	14: new ExpantaNum(4),
	15: new ExpantaNum(5)
}