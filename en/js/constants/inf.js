// Infinity
const INF_UNL = new ExpantaNum(Number.MAX_VALUE).times(DISTANCES.uni);
const INF_UPGS = {
	rows: 11,
	cols: 11,
	dispReqs: {
		4: new ExpantaNum(3),
		5: new ExpantaNum(6),
		6: new ExpantaNum(10),
		7: new ExpantaNum(15),
		8: new ExpantaNum(21),
		9: new ExpantaNum(28),
	},
	rowReqs: {
		4: function () {
			return player.inf.endorsements.gte(3);
		},
		5: function () {
			return player.inf.endorsements.gte(6);
		},
		6: function () {
			return player.inf.endorsements.gte(10);
		},
		7: function () {
			return player.inf.endorsements.gte(15);
		},
		8: function () {
			return player.inf.endorsements.gte(21);
		},
		9: function () {
			return player.inf.endorsements.gte(28);
		},
		10: function() {
			return tmp.elm.bos.hasHiggs("4;0;0");
		},
		11: function() {
			return hasMltMilestone(25);
		},
	},
	colReqs: {
		4: function () {
			return player.inf.endorsements.gte(3);
		},
		5: function () {
			return player.inf.endorsements.gte(6);
		},
		6: function () {
			return player.inf.endorsements.gte(10);
		},
		7: function () {
			return player.inf.endorsements.gte(15);
		},
		8: function () {
			return player.inf.endorsements.gte(21);
		},
		9: function () {
			return player.inf.endorsements.gte(28);
		},
		10: function() {
			return tmp.elm.bos.hasHiggs("4;0;0");
		},
		11: function() {
			return hasMltMilestone(25);
		},
	},
	costs: {
		"1;1": new ExpantaNum(40),
		"1;2": new ExpantaNum(200),
		"1;3": new ExpantaNum(3.5e3),
		"1;4": new ExpantaNum(1e4),
		"1;5": new ExpantaNum(1e7),
		"1;6": new ExpantaNum(2.5e10),
		"1;7": new ExpantaNum(5e19),
		"1;8": new ExpantaNum(2e23),
		"1;9": new ExpantaNum(1e35),
		"1;10": new ExpantaNum(1e75),
		"2;1": new ExpantaNum(200),
		"2;2": new ExpantaNum(400),
		"2;3": new ExpantaNum(8e3),
		"2;4": new ExpantaNum(5e4),
		"2;5": new ExpantaNum(1e8),
		"2;6": new ExpantaNum(5e10),
		"2;7": new ExpantaNum(1e21),
		"2;8": new ExpantaNum(2.5e23),
		"2;9": new ExpantaNum(1.2e35),
		"2;10": new ExpantaNum(1e115),
		"3;1": new ExpantaNum(1e3),
		"3;2": new ExpantaNum(8e3),
		"3;3": new ExpantaNum(5e4),
		"3;4": new ExpantaNum(1e5),
		"3;5": new ExpantaNum(2.5e8),
		"3;6": new ExpantaNum(1e11),
		"3;7": new ExpantaNum(4e21),
		"3;8": new ExpantaNum(4e23),
		"3;9": new ExpantaNum(1e39),
		"3;10": new ExpantaNum(1.2e120),
		"4;1": new ExpantaNum(1e4),
		"4;2": new ExpantaNum(5e4),
		"4;3": new ExpantaNum(1e5),
		"4;4": new ExpantaNum(2.5e5),
		"4;5": new ExpantaNum(4e8),
		"4;6": new ExpantaNum(2e11),
		"4;7": new ExpantaNum(7.5e21),
		"4;8": new ExpantaNum(1e24),
		"4;9": new ExpantaNum(2e39),
		"4;10": new ExpantaNum(1.23e123),
		"5;1": new ExpantaNum(1e7),
		"5;2": new ExpantaNum(1e8),
		"5;3": new ExpantaNum(2.5e7),
		"5;4": new ExpantaNum(2.5e8),
		"5;5": new ExpantaNum(1e9),
		"5;6": new ExpantaNum(1e12),
		"5;7": new ExpantaNum(1.5e22),
		"5;8": new ExpantaNum(2.5e24),
		"5;9": new ExpantaNum(2.5e39),
		"5;10": new ExpantaNum(1e138),
		"6;1": new ExpantaNum(2e10),
		"6;2": new ExpantaNum(6e10),
		"6;3": new ExpantaNum(1.8e11),
		"6;4": new ExpantaNum(5.4e11),
		"6;5": new ExpantaNum(1e12),
		"6;6": new ExpantaNum(2e12),
		"6;7": new ExpantaNum(2e22),
		"6;8": new ExpantaNum(6e24),
		"6;9": new ExpantaNum(3e39),
		"6;10": new ExpantaNum(1e142),
		"7;1": new ExpantaNum(1e13),
		"7;2": new ExpantaNum(2e13),
		"7;3": new ExpantaNum(4e13),
		"7;4": new ExpantaNum(5e13),
		"7;5": new ExpantaNum(1e18),
		"7;6": new ExpantaNum(1e20),
		"7;7": new ExpantaNum(5e22),
		"7;8": new ExpantaNum(1e25),
		"7;9": new ExpantaNum(5e43),
		"7;10": new ExpantaNum(1e143),
		"8;1": new ExpantaNum(1.5e26),
		"8;2": new ExpantaNum(2e26),
		"8;3": new ExpantaNum(3.2e26),
		"8;4": new ExpantaNum(4.8e26),
		"8;5": new ExpantaNum(1.2e27),
		"8;6": new ExpantaNum(5e27),
		"8;7": new ExpantaNum(7.5e27),
		"8;8": new ExpantaNum(4e28),
		"8;9": new ExpantaNum(1e44),
		"8;10": new ExpantaNum(1e147),
		"9;1": new ExpantaNum(2.5e30),
		"9;2": new ExpantaNum(3e31),
		"9;3": new ExpantaNum(6.4e31),
		"9;4": new ExpantaNum(2.5e32),
		"9;5": new ExpantaNum(4e32),
		"9;6": new ExpantaNum(3.33e33),
		"9;7": new ExpantaNum(1e34),
		"9;8": new ExpantaNum(1.5e34),
		"9;9": new ExpantaNum(2e44),
		"9;10": new ExpantaNum(1e149),
		"10;1": new ExpantaNum(4e76),
		"10;2": new ExpantaNum(1.5e118),
		"10;3": new ExpantaNum(4e119),
		"10;4": new ExpantaNum(1.22e122),
		"10;5": new ExpantaNum(1e140),
		"10;6": new ExpantaNum(1e141),
		"10;7": new ExpantaNum(1e143),
		"10;8": new ExpantaNum(1.2e143),
		"10;9": new ExpantaNum(1e158),
		"10;10": new ExpantaNum(1.5e161),

		"1;11": new ExpantaNum("1e1.55e6"),
		"2;11": new ExpantaNum("1e1.65e6"),
		"3;11": new ExpantaNum('e7.5e7'),
		"4;11": new ExpantaNum('e1.35e8'),
		"5;11": new ExpantaNum('e2e8'),
		"6;11": new ExpantaNum('e2.18e8'),
		"7;11": new ExpantaNum('e1e9'),
		"8;11": new ExpantaNum(1/0),
		"9;11": new ExpantaNum(1/0),
		"10;11": new ExpantaNum(1/0),
		"11;1": new ExpantaNum("1e1.5e6"),
		"11;2": new ExpantaNum("1e1.7e6"),
		"11;3": new ExpantaNum("e7e7"),
		"11;4": new ExpantaNum('e1.45e8'),
		"11;5": new ExpantaNum('e1.475e8'),
		"11;6": new ExpantaNum('e5.5e8'),
		"11;7": new ExpantaNum('e9e8'),
		"11;8": new ExpantaNum(1/0),
		"11;9": new ExpantaNum(1/0),
		"11;10": new ExpantaNum(1/0),
		"11;11": new ExpantaNum(1/0),
	},
	descs: {
		"1;1": "根据级别和阶层数值，增加时间速度。",
		"1;2": "根据知识数值，增加火箭的获取量。",
		"1;3": "重置时直接获得前两行的时间反演升级。",
		"1;4": "重置时保留时间反演升级。",
		"1;5": "折算的阶层花费提升速度减少20%。",
		"1;6": "折算的级别和阶层延迟2次出现。",
		"1;7": "先于其他加成生效，将知识的获取量变为原来的1.25次方。",
		"1;8": "根据加速能量数值，使时间反演升级 11的效果变得更好。",
		"1;9": "根据阶层数值，使无限9;7升级的效果变得更好。",
		"1;10": "根据知识数值，使究级折算的阶层花费提升速度减少。",
		"2;1": "根据知识数值，使火箭的效果变得更好。",
		"2;2": "时间速度以较低的倍率增加知识的获取量",
		"2;3": "知识与时间方盒相互协同。",
		"2;4": "每秒获得当前产量1%的残骸。",
		"2;5": "超级折算的阶层花费提升速度减少5%。",
		"2;6": "超级折算的火箭燃料延迟5次出现。",
		"2;7": "根据竞技场挑战完成数量，使折算的阶层花费提升速度减少。",
		"2;8": "根据天堂碎片和恶魔灵魂数值，增加知识的基础获取量。",
		"2;9": "解锁5个新的病原体升级。",
		"2;10": "超级折算的黑暗核心延后 5 层才开始折算，基础知识获取量变为三倍，且在任何其他加成生效之前，知识获取量会取 1.15 次方。",
		"3;1": "重置时直接获得所有坍缩里程碑。",
		"3;2": "知识与残骸相互协同。",
		"3;3": "病原体升级的效果增加10%。",
		"3;4": "解锁自动病原体升级。",
		"3;5": "折算的火箭燃料花费提升速度减少25%。",
		"3;6": "病原体升级的软上限延迟1次出现。",
		"3;7": "根据启迪数值，增加飞升能量的获取量。",
		"3;8": "病原体升级 6至10的公式变得更好。",
		"3;9": "根据火箭燃料数值，增加飞升能量的获取量。",
		"3;10": "根据机器人的间隔数值，增加天堂碎片的获取量。",
		"4;1": "黑暗流翻倍。",
		"4;2": "解锁自动黑暗核心。",
		"4;3": "折算的级别花费提升速度减少50%。",
		"4;4": "如果无限2;1升级，无限2;2升级，无限2;3升级和无限3;2升级被撤销了，则使它们重新生效。",
		"4;5": "折算的病原体升级延迟2次出现。",
		"4;6": "黑暗流翻倍。",
		"4;7": "根据时间速度数值，使加速度和最大速度变得更多。",
		"4;8": "使火箭的获取量变为生命精华数值的倍数。",
		"4;9": "级别和阶层不再重置高于加速度的导数。",
		"4;10": "根据基本重置次数，使“宇之不存”成就的奖励变得更好。",
		"5;1": "黑暗流翻倍。",
		"5;2": "病原体升级的效果增加5%。",
		"5;3": "每秒获得当前产量10%的生命精华。",
		"5;4": "根据残骸数值，增加知识的获取量。",
		"5;5": "根据知识和认可数值，增加黑暗流的数值。",
		"5;6": "根据知识数值，使特权持续更久。",
		"5;7": "根据最大速度数值，使超级折算的阶层延迟出现。",
		"5;8": "火箭还可以加强加速能量的效果。",
		"5;9": "光谱宝石的需求更早开始。",
		"5;10": "希格斯玻色子和病原体互相加强。",
		"6;1": "折算的火箭燃料延迟10次出现。",
		"6;2": "超级折算的级别延迟5次出现。",
		"6;3": "病原体升级的效果增加2.5%。",
		"6;4": "折算的黑暗核心延迟2次出现。",
		"6;5": "根据知识数值，增加飞升能量的获取量。",
		"6;6": "最大速度还可以加强加速度的效果，您可以同时激活2个特权。",
		"6;7": "最大速度被替换为速度能量。",
		"6;8": "黑暗能量和黑暗能量的公式变得更好。",
		"6;9": "高于速度的导数，其倍率变为原来的4次方。",
		"6;10": "火箭的效果指数乘以16。",
		"7;1": "竞技场挑战的完成次数可以加强特权的效果，并使它们持续更久。",
		"7;2": "飞升能量和黑暗流互相加强。",
		"7;3": "无限重置后直接解锁黑暗圆环。",
		"7;4": "根据病原体数值，使无限2;3升级和无限3;2升级的效果变得更好。",
		"7;5": "病原体升级 5强化自身。",
		"7;6": "每个黑暗核心使黑暗流增加20%。",
		"7;7": "解锁加速能量，效果基于级别和阶层的数值，可以增加速度能量的效果，反过来也可以增加时间速度。",
		"7;8": "根据幽冥宝石，天使和恶魔数值，增加黑暗流的数值。",
		"7;9": "级别的级别花费提升速度减少2%。",
		"7;10": "W玻色子对Z玻色子的获取量提升公式变得更好。",
		"8;1": "黑暗圆环的圆环间减成公式变得更缓和。",
		"8;2": "加速能量和净化能量互相加强。",
		"8;3": "根据认可数值，增加天堂碎片和恶魔灵魂的获取量。",
		"8;4": "时骨无存成就奖励的软上限变为某个数值的倍率，此数值为净化能量的17次方。",
		"8;5": "残骸效果的软上限效果减少80%。",
		"8;6": "根据认可数值，使折算的黑暗核心及级别的级别花费提升速度减少。",
		"8;7": "折算的病原体升级花费提升速度减少84%。",
		"8;8": "根据净化能量数值，使无限8;1升级和无限3;8升级的效果变得更好。",
		"8;9": "飞升能量的获取量变为10倍。",
		"8;10": "规范作用力效果的公式变得更好。",
		"9;1": "根据加加速度数值，使加速能量和知识的获取量变得更多。",
		"9;2": "导数变换和导数提升增加火箭的效果。",
		"9;3": "天使和恶魔互相加强，且折算的认可延迟1次出现。",
		"9;4": "导数提升还可以增加时间速度的数值。",
		"9;5": "每有1点认可，病原体升级的效果就增加1%。",
		"9;6": "根据恶魔灵魂数值，使超级折算的级别和阶层花费提升速度减少。",
		"9;7": "根据级别数值，使导数提升的效果变得更好。",
		"9;8": "火箭的获取量变为某个数值的倍率，此数值为(n+1)^0.1，其中n为时间方盒数值(在较高数值时达到软上限)。",
		"9;9": "知识的获取量变为某个数值的倍率，此数值为(n+1)^0.2，其中n为飞升能量数值。",
		"9;10": "根据标量玻色子数值，使病原体升级的效果变得更好。",
		"10;1": "根据飞升能量数值，使超级折算的病原体升级花费提升速度减少。距离能够以较低的倍率产生加加加速度(不受时间速度的影响)。",
		"10;2": "速度能量能够以较低的倍率使加速能量的数值变得更多。无限7;7升级中，增加速度能量效果的公式变得更好。",
		"10;3": "火箭的效果还可以影响时间速度。",
		"10;4": "根据机器人的数量数值，增加恶魔灵魂的获取量。净化能量的效果指数减半。",
		"10;5": "根据夸克数值，增加黑暗流和病原体的获取量。",
		"10;6": "根据轻子数值，使特权持续更久。",
		"10;7": "究级折算的火箭燃料延迟20次出现。",
		"10;8": "特权加速器增加特权效果的公式变得更好。",
		"10;9": "引力子的获取量变为100倍。",
		"10;10": "每拥有 1 级别，黑暗流与病原体的获取量提升 90%；每拥有 1 阶层，提升 750%。",

		"1;11": "黑暗流与病原体获取提升1.5倍。",
		"2;11": "超级折算认可的折算起点根据幻影数量延后。",
		"3;11": "所有泡沫类型的产量根据 &Omega; 粒子提升。",
		"4;11": "多元能量总量加成基本粒子的获取。",
		"5;11": "费米子获取公式产生的强子更多。",
		"6;11": "多元能量获取的软上限延后10倍。",
		"7;11": "根据多宇宙压缩器数值，获得更多多宇宙能量。",
		"8;11": "占位。",
		"9;11": "占位。",
		"10;11": "占位。",
		"11;1": "每有500级别，阶层需求降低5%；每有10阶层，级别需求降低2.5%。",
		"11;2": "无限2;2 的效果过强。",
		"11;3": "由费米子获得强子的获取量现在也受时间速度影响，只是效果更弱。",
		"11;4": "折算与超级折算的幽冥宝石、导数提升的花费提升速度减少50%。",
		"11;5": "认可对知识获取的效果提高100。",
		"11;6": "若选择介子强子，由费米子获得强子的获取量提高至1.75次方。",
		"11;7": "使黑暗核心的效果变为10倍。",
		"11;8": "占位。",
		"11;9": "占位。",
		"11;10": "占位。",
		"11;11": "占位。",
	},
	reqs: {
		"1;2": ["1;1"],
		"1;3": ["1;2"],
		"1;4": ["2;3"],
		"1;5": ["4;4"],
		"1;6": ["5;5"],
		"1;7": ["6;6"],
		"1;8": ["7;7"],
		"1;9": ["9;7"],
		"1;10": ["9;9"],
		"2;1": ["1;1"],
		"2;2": ["1;2", "2;1"],
		"2;3": ["2;2", "1;3"],
		"2;4": ["1;4"],
		"2;5": ["4;4"],
		"2;6": ["5;5"],
		"2;7": ["1;7"],
		"2;8": ["1;8"],
		"2;9": ["1;9"],
		"2;10": ["9;9"],
		"3;1": ["2;1"],
		"3;2": ["2;2", "3;1"],
		"3;3": ["2;3", "3;2"],
		"3;4": ["2;4"],
		"3;5": ["4;4"],
		"3;6": ["5;5"],
		"3;7": ["2;7"],
		"3;8": ["2;8"],
		"3;9": ["2;9"],
		"3;10": ["9;9"],
		"4;1": ["3;2"],
		"4;2": ["4;1"],
		"4;3": ["4;2"],
		"4;4": ["4;3"],
		"4;5": ["4;4"],
		"4;6": ["5;5"],
		"4;7": ["3;7"],
		"4;8": ["3;8"],
		"4;9": ["3;9"],
		"4;10": ["9;9"],
		"5;1": ["4;4"],
		"5;2": ["4;4"],
		"5;3": ["4;4"],
		"5;4": ["4;4"],
		"5;5": ["4;5", "5;4"],
		"5;6": ["4;6"],
		"5;7": ["4;7"],
		"5;8": ["4;8"],
		"5;9": ["4;9"],
		"5;10": ["9;9"],
		"6;1": ["4;4"],
		"6;2": ["4;4"],
		"6;3": ["4;4"],
		"6;4": ["4;4"],
		"6;5": ["4;4"],
		"6;6": ["5;6", "6;5"],
		"6;7": ["5;7"],
		"6;8": ["5;8"],
		"6;9": ["5;9"],
		"6;10": ["9;9"],
		"7;1": ["6;6"],
		"7;2": ["7;1"],
		"7;3": ["7;2"],
		"7;4": ["7;3"],
		"7;5": ["7;4"],
		"7;6": ["7;5"],
		"7;7": ["6;7", "7;6"],
		"7;8": ["6;8"],
		"7;9": ["6;9"],
		"7;10": ["9;9"],
		"8;1": ["7;7"],
		"8;2": ["8;1"],
		"8;3": ["8;2"],
		"8;4": ["8;3"],
		"8;5": ["8;4"],
		"8;6": ["8;5"],
		"8;7": ["8;6"],
		"8;8": ["7;8", "8;7"],
		"8;9": ["7;9"],
		"8;10": ["9;9"],
		"9;1": ["8;8"],
		"9;2": ["9;1"],
		"9;3": ["9;2"],
		"9;4": ["9;3"],
		"9;5": ["9;4"],
		"9;6": ["9;5"],
		"9;7": ["9;6"],
		"9;8": ["9;7"],
		"9;9": ["8;9", "9;8"],
		"9;10": ["9;9"],
		"10;1": ["9;9"],
		"10;2": ["9;9"],
		"10;3": ["9;9"],
		"10;4": ["9;9"],
		"10;5": ["9;9"],
		"10;6": ["9;9"],
		"10;7": ["9;9"],
		"10;8": ["9;9"],
		"10;9": ["9;9"],
		"10;10": ["10;9", "9;10"],

		"1;11": ["10;10"],
		"2;11": ["10;10"],
		"3;11": ["10;10"],
		"4;11": ["10;10"],
		"5;11": ["10;10"],
		"6;11": ["10;10"],
		"7;11": ["10;10"],
		"8;11": ["10;10"],
		"9;11": ["10;10"],
		"10;11": ["10;10"],
		"11;1": ["10;10"],
		"11;2": ["10;10"],
		"11;3": ["10;10"],
		"11;4": ["10;10"],
		"11;5": ["10;10"],
		"11;6": ["10;10"],
		"11;7": ["10;10"],
		"11;8": ["10;10"],
		"11;9": ["10;10"],
		"11;10": ["10;10"],
		"11;11": ["10;11", "11,10"],
	},
	repeals: {
		"2;2": ["1;2", "2;1"],
		"2;3": ["3;2"],
		"2;4": ["3;2"],
		"3;2": ["2;1"],
		"3;3": ["2;2"],
		"4;2": ["2;3"],
		"5;5": ["4;1", "5;1"]
	},
	repealed: {
		"1;2": ["2;2"],
		"2;1": ["2;2", "3;2"],
		"2;2": ["3;3"],
		"2;3": ["4;2"],
		"3;2": ["2;3", "2;4"],
		"4;1": ["5;5"],
		"5;1": ["5;5"]
	},
	effects: {
		"1;1": function () {
			if (nerfActive("noInf1;1") || extremeStadiumActive("spectra", 5)) return new ExpantaNum(1);
			let total = player.rank.plus(player.tier.pow(2));
			let exp = new ExpantaNum(3);
			if (player.modes.includes("extreme")) exp = exp.times(Math.pow(player.inf.upgrades.length+1, 0.54))
			if (tmp.inf) if (tmp.inf.stadium.completed("spaceon")) exp = exp.times(STADIUM_REWARDS.effects.spaceon());
			let ret = total.plus(1).pow(exp);
			return ret;
		},
		"1;2": function () {
			let exp = player.inf.knowledge.plus(1).slog(2);
			let ret = player.inf.knowledge.plus(1).log10().plus(1).pow(exp);
			return ret;
		},
		"1;8": function () {
			let e = tmp.accEn ? tmp.accEn : new ExpantaNum(0);
			let ret = e.plus(1).pow(0.08);
			if (ret.gte(2)) ret = ret.logBase(2).times(2).min(ret);
			if (ret.gte(14)) ret = ret.sub(4).slog(10).plus(13).min(ret);
			return ret;
		},
		"1;9": function () {
			let ret = player.tier.sqrt().div(2).plus(1);
			if (modeActive("extreme") && player.inf.upgrades.includes("9;9")) ret = ret.pow(1.35)
			return ret;
		},
		"1;10": function() {
			let ret = player.inf.knowledge.plus(1).times(10).slog(10).div(10)
			if (ret.gte(0.9)) ret = ret.div(10).plus(0.89)
			if (ret.gte(0.975)) ret = new ExpantaNum(0.975)
			return ret
		},
		"2;1": function () {
			let ret = player.inf.knowledge.plus(1).slog(10).sqrt();
			if (ret.gte(1.1)) ret = ret.pow(0.001).times(ExpantaNum.pow(1.1, 0.999));
			return ret.max(1);
		},
		"2;2": function () {
			let ret = tmp.timeSpeed ? tmp.timeSpeed.log10().plus(1) : new ExpantaNum(1);
			if (tmp.inf) if (tmp.inf.upgs.has("11;2")) ret = tmp.timeSpeed ? ExpantaNum.pow(10, tmp.timeSpeed.log10().plus(1).root(1.4)) : new ExpantaNum(1);
			if (modeActive('extreme')) ret = ret.div(2).max(1)
			return ret;
		},
		"2;3": function () {
			let exp = new ExpantaNum(1);
			if (tmp.inf) if (tmp.inf.upgs.has("7;4")) exp = exp.times(INF_UPGS.effects["7;4"]());
			let pow = {
				knowledge: player.tr.cubes.plus(1).slog(10).plus(1).log10().times(exp),
				cubes: player.inf.knowledge.plus(1).slog(2).plus(1).log10().times(exp)
			};
			return {
				knowledge: player.tr.cubes.plus(1).log10().plus(1).log10().plus(1).pow(pow.knowledge),
				cubes: player.inf.knowledge.plus(1).pow(pow.cubes)
			};
		},
		"2;7": function () {
			let ret = ExpantaNum.pow(player.inf.stadium.completions.length+(player.extremeStad?player.extremeStad.length:0), 0.8).div(modeActive("extreme")?10:4);
			if (ret.gte(0.9)) ret = new ExpantaNum(0.9);
			return ret;
		},
		"2;8": function () {
			let v = [player.inf.pantheon.heavenlyChips, player.inf.pantheon.demonicSouls];
			let ret = v[0].plus(1).times(v[1].plus(1)).log10().plus(1);
			return ret;
		},
		"3;2": function () {
			let exp = new ExpantaNum(1);
			if (tmp.inf) if (tmp.inf.upgs.has("7;4")) exp = exp.times(INF_UPGS.effects["7;4"]());
			let pow = {
				knowledge: player.collapse.cadavers.plus(1).slog(2).plus(1).log10().times(exp),
				cadavers: player.inf.knowledge.plus(1).slog(10).plus(1).log10().times(exp)
			};
			return {
				knowledge: player.collapse.cadavers.plus(1).log10().plus(1).log10().plus(1).pow(pow.knowledge),
				cadavers: player.inf.knowledge.plus(1).pow(pow.cadavers)
			};
		},
		"3;7": function () {
			let enl = player.inf.ascension.enlightenments.reduce((x, y) => ExpantaNum.add(x, y));
			let ret = ExpantaNum.pow(1.5, enl.sqrt());
			return ret;
		},
		"3;9": function () {
			let ret = ExpantaNum.pow(1.01, player.rf);
			return ret;
		},
		"3;10": function() {
			if (!tmp.auto) return new ExpantaNum(1)
			let f1 = tmp.auto.rankbot.interval.pow(-1).plus(1).min(Number.MAX_VALUE).cbrt()
			let f2 = tmp.auto.tierbot.interval.pow(-1).plus(1).min(Number.MAX_VALUE).cbrt()
			let f3 = tmp.auto.fuelbot.interval.pow(-1).plus(1).min(Number.MAX_VALUE).sqrt()
			return f1.times(f2).times(f3).cbrt()
		},
		"4;7": function () {
			let speed = tmp.timeSpeed;
			let exp = 0.3
			if (player.modes.includes("extreme")) exp = 0.125
			let ret = speed.pow(exp);
			if (ret.gte("1e1000")) ret = ret.min(ret.log10().pow(1000 / 3));
			return ret;
		},
		"4;10": function() {
			let times = new ExpantaNum(player.elementary.times)
			if (times.gte(50)) times = times.sqrt().times(Math.sqrt(50))
			let exp = new ExpantaNum(5)
			if (player.elementary.theory.tree.unl) exp = exp.plus(TREE_UPGS[3].effect(player.elementary.theory.tree.upgrades[3]||0))
			let ret = times.plus(1).times(2).log10().plus(1).pow(exp)
			return ret
		},
		"5;4": function () {
			let ret = player.collapse.cadavers.plus(1).log10().plus(1).sqrt();
			return ret;
		},
		"5;5": function () {
			let base = player.inf.knowledge.plus(1).log10().plus(1).log10().plus(1);
			let exp = player.inf.endorsements.sqrt();
			if (modeActive("extreme")) exp = exp.times(1.5)
			let ret = base.pow(exp);
			return ret;
		},
		"5;6": function () {
			let base = player.inf.knowledge.div(1e9).plus(1).slog(10).plus(1);
			let exp = player.inf.knowledge.plus(1).log10().plus(1).logBase(13).plus(1);
			let ret = base.pow(exp);
			if (ret.lt(9)) ret = ret.sqrt()
			else ret = ret.div(3)
			return ret;
		},
		"5;7": function () {
			let mv = tmp.maxVel ? tmp.maxVel : new ExpantaNum(0);
			let ret = mv.plus(1).slog(10);
			if (ret.gte(4)) ret = ret.sqrt().times(2);
			return ret;
		},
		"5;10": function() {
			let ret = player.elementary.bosons.scalar.higgs.amount.plus(1).pow(2)
			let ret2 = player.pathogens.amount.plus(1).log10().plus(1)
			return {pth: ret, hb: ret2}
		},
		"6;5": function () {
			let ret = player.inf.knowledge.plus(1).log10().plus(1).logBase(14).pow(3).plus(1);
			return ret;
		},
		"6;6": function () {
			let ret = tmp.maxVel.plus(1).pow(0.075);
			if (modeActive("extreme")) ret = ret.pow(0.1)
			if (modeActive("hikers_dream")) ret = ret.pow(2)
			if (ret.gte("1e1000")) ret = ret.log10().pow(1000 / 3);
			return ret;
		},
		"7;1": function () {
			let base = new ExpantaNum(0.2)
			if (modeActive("extreme")) base = new ExpantaNum(0.08)
			let ret = ExpantaNum.mul(base, player.inf.stadium.completions.length+(player.extremeStad?player.extremeStad.length:0)).add(1);
			return ret;
		},
		"7;2": function () {
			let pow = player.inf.ascension.power;
			let flow = tmp.dc ? tmp.dc.flow : new ExpantaNum(1);
			return {
				power: flow.plus(1).log10().sqrt().plus(1),
				flow: pow.plus(1).log10().sqrt().plus(1)
			};
		},
		"7;4": function () {
			let exp = player.pathogens.amount.plus(1).slog(10);
			let base = player.pathogens.amount.plus(1).log10().plus(1).log10().plus(1);
			let ret = base.pow(exp);
			if (modeActive("extreme")) {
				if (ret.gte(4)) ret = ret.logBase(4).times(4).min(ret);
			} else if (ret.gte(7.5)) ret = ret.logBase(7.5).times(7.5).min(ret);
			return ret;
		},
		"7;5": function () {
			let ret = player.pathogens.upgrades[5].plus(1).sqrt();
			if (modeActive("extreme")) ret = player.pathogens.upgrades[5].plus(1).cbrt();
			return ret;
		},
		"7;6": function () {
			return ExpantaNum.pow(1.2, player.dc.cores);
		},
		"7;7": function () {
			let ret = {
				ae: ExpantaNum.pow(1.025, player.rank.plus(player.tier.pow(2))),
				ve: (tmp.accEn ? tmp.accEn : new ExpantaNum(0)).plus(1).pow(tmp.inf.upgs.has("10;2")?1200:240),
				ts: (tmp.maxVel ? tmp.maxVel : new ExpantaNum(0)).plus(1).pow(0.06)
			};
			if (ret.ve.gte("1e10000")) ret.ve = ret.ve.log10().pow(2500).min(ret.ve);
			if (modeActive("extreme")) {
				ret.ae = ret.ae.sqrt();
				ret.ve = ret.ve.cbrt();
				ret.ts = ret.ts.pow(0.1);
			}
			return ret;
		},
		"7;8": function () {
			let amt = new ExpantaNum(0);
			if (tmp.inf) amt = tmp.inf.pantheon.totalGems;
			let base = 1e25
			if (modeActive("extreme")) base = 1e35
			let ret = ExpantaNum.pow(base, amt.sqrt());
			return ret;
		},
		"8;2": function () {
			let e = tmp.accEn ? tmp.accEn : new Expantanum(0);
			let ret = {
				energy: player.inf.pantheon.purge.power.plus(1).pow(10),
				power: e.plus(2).slog(2)
			};
			return ret;
		},
		"8;3": function () {
			let ret = player.inf.endorsements.plus(1).pow(0.45);
			return ret;
		},
		"8;6": function () {
			let ret = player.inf.endorsements.div(100);
			if (ret.gte(0.5)) ret = ret.pow(2).times(2);
			if (ret.gte(0.9)) ret = new ExpantaNum(0.9);
			return ret;
		},
		"8;8": function () {
			let power = player.inf.pantheon.purge.power
			if (modeActive("extreme")) power = power.pow(2)
			let ret = power.plus(1).times(10).slog(10);
			if (ret.gte(1.1)) ret = ret.sqrt().times(Math.sqrt(1.1));
			if (ret.gte(1.5)) ret = ret.sqrt().times(Math.sqrt(1.5));
			return ret;
		},
		"9;1": function () {
			let jerk = player.inf.derivatives.amts.jerk ? player.inf.derivatives.amts.jerk : new ExpantaNum(0);
			let ret = jerk.plus(1).pow(modeActive("extreme")?0.00001:0.0001);
			if (ret.gte(1e100)) ret = ret.log10().pow(50);
			return ret;
		},
		"9;2": function () {
			let u = player.inf.derivatives.unlocks;
			let ret = u.sqrt().div(2);
			if (ret.gte(10)) ret = ret.log10().times(10).min(ret);
			return ret.times(10);
		},
		"9;3": function () {
			let a = player.inf.pantheon.angels;
			let d = player.inf.pantheon.demons;
			let ret = {
				angels: d.plus(1).logBase(1.5).pow(3).plus(1),
				demons: a.plus(1).logBase(1.5).pow(3).plus(1)
			};
			return ret;
		},
		"9;4": function () {
			let boosts = player.inf.derivatives.unlocks.sub(tmp.inf.derv.maxShifts).max(0);
			let ret = ExpantaNum.pow(tmp.inf.derv.boostMult, boosts);
			return ret;
		},
		"9;6": function () {
			let d = player.inf.pantheon.demonicSouls;
			let ret = d.plus(1).times(10).slog(10).div(10);
			if (ret.gte(0.5)) ret = ret.div(10).plus(0.45);
			if (ret.gte(0.75)) ret = ret.pow(2).div(0.75);
			if (ret.gte(0.9)) ret = ExpantaNum.sub(1, ExpantaNum.div(1, ret.times(10).plus(1)));
			return ret;
		},
		"9;7": function () {
			let power = new ExpantaNum(1);
			if (tmp.inf) if (tmp.inf.upgs.has("1;9")) power = power.times(INF_UPGS.effects["1;9"]());
			let rank = player.rank;
			if (rank.gte(308)) rank = rank.sqrt().times(Math.sqrt(308));
			if (rank.gte(400)) rank = ExpantaNum.pow(10, rank.log10().sqrt()).times(9.75);
			let ret = ExpantaNum.pow(ExpantaNum.add(1, ExpantaNum.mul(0.02, power)), rank.pow(2));
			return ret;
		},
		"9;10": function() {
			let amt = player.elementary.bosons.scalar.amount
			let ret = amt.plus(1).log10().pow(2/9).plus(1)
			if (ret.gte(4)) ret = ret.logBase(2).times(2)
			return ret
		},
		"10;1": function(type) {
			if (type=="pth") {
				let ret = player.inf.ascension.power.plus(1).times(10).slog(10).pow(0.15).div(10)
				if (ret.gte(0.9)) ret = new ExpantaNum(0.9)
				return ret;
			} else if (type=="snp") {
				if (hasMltMilestone(16)) return ExpantaNum.pow(10, player.distance.log10().root(1.15)).max(player.distance.plus(1).log10().plus(1).pow(10))
				else return player.distance.plus(1).log10().plus(1).pow(10)
			}
		},
		"10;2": function() {
			let base = tmp.maxVel.plus(1).log10().plus(1).log10().plus(1)
			let exp = tmp.maxVel.plus(1).times(10).slog(10)
			return base.pow(exp).pow(12)
		},
		"10;4": function() {
			if (!tmp.auto) return new ExpantaNum(1)
			let f1 = tmp.auto.rankbot.magnitude.plus(1).log10().plus(1).sqrt()
			let f2 = tmp.auto.tierbot.magnitude.plus(1).log10().plus(1).sqrt()
			let f3 = tmp.auto.fuelbot.magnitude.plus(1).log10().plus(1).pow(0.75)
			let ret = f1.times(f2).times(f3).cbrt()
			if (tmp.elm) if (tmp.elm.bos.hasHiggs("5;0;0")) ret = ret.pow(1.8)
			return ret
		},
		"10;5": function() {
			let ret = player.elementary.fermions.quarks.amount.plus(1).pow(2.7)
			return ret
		},
		"10;6": function() {
			let ret = player.elementary.fermions.leptons.amount.plus(1).pow(0.05)
			return ret
		},
		"10;10": function() {
			let base1 = new ExpantaNum(1.9)
			let ranks = player.rank.max(1).sub(1)
			let base2 = new ExpantaNum(8.5)
			let tiers = player.tier.max(1).sub(1)
			if (tmp.elm) if (tmp.elm.bos.hasHiggs("5;0;5")) {
				base1 = base1.plus(ranks.plus(1).log10().div(10))
				base2 = base2.plus(tiers.plus(1).log10().div(4))
				if (modeActive("hikers_dream")) {
					base2 = base2.log10().plus(1)
					tiers = tiers.times(tiers)
				}
			}
			if (modeActive("hikers_dream") && tmp.ach) if (tmp.ach[145].has) {
				base1 = base1.log10().plus(1)
				ranks = ranks.times(ranks.div(200).plus(1))
			}
			let ret = ExpantaNum.pow(base1, ranks).times(ExpantaNum.pow(base2, tiers))
			return ret
		},
		"11;1": function() {
			let ret = {}
			ret.rank = ExpantaNum.pow(1.05,player.tier.div(10).floor())
			ret.tier = ExpantaNum.pow(1.1,player.rank.div(500).floor())
			return ret
		},
		"2;11": function() {
			if (!tmp.inf.pantheon) return new ExpantaNum(0)
			let ret = tmp.inf.pantheon.phantoms.pow(2)
			return ret
		},
		"3;11": function() {
			if (!tmp.elm.entropy) return new ExpantaNum(0)
			let ret = tmp.elm.entropy.omega.add(1).pow(0.1)
			return ret
		},
		"4;11": function() {
			let ret = player.mlt.totalEnergy.add(1).pow(2)
			return ret
		},
		"11;3": function() {
			if (!tmp.timeSpeed) return new ExpantaNum(1)
			let ret = tmp.timeSpeed.add(1).log10().add(1).log10().add(1).pow(2)
			return ret
		},
		"7;11": function() {
			if (!tmp.mlt) return new ExpantaNum(1)
			let ret = ExpantaNum.pow(3,tmp.mlt.compressors)
			return ret
		},
	}
};
const INF_TABS = {
	infinity: function () {
		return true;
	},
	ascension: function () {
		return player.inf.endorsements.gte(10) && !(mltActive(3) && player.mlt.mlt3selected.length>=1 && !player.mlt.mlt3selected.includes("ascension"));
	},
	stadium: function () {
		return player.inf.endorsements.gte(15) && !(mltActive(3) && player.mlt.mlt3selected.length>=1 && !player.mlt.mlt3selected.includes("stadium"));
	},
	pantheon: function () {
		return player.inf.endorsements.gte(21) && !(mltActive(3) && player.mlt.mlt3selected.length>=1 && !player.mlt.mlt3selected.includes("pantheon"));
	},
	derivatives: function () {
		return player.inf.derivatives.unl && !(mltActive(3) && player.mlt.mlt3selected.length>=1 && !player.mlt.mlt3selected.includes("derivatives"));
	}
};

// Ascension
const BASE_PERK_TIME = new ExpantaNum(12);
const PERK_NAMES = ["godhood", "holy", "sainthood", "glory"];

// The Stadium
const STADIUM_DESCS = {
	spaceon: [
		"无法获得火箭",
		"时间速度变为原来的0.1次方",
		"无法获得生命精华",
		"无限1;1失效",
		"级别的基础花费增加很多",
		"阶层的基础花费增加很多"
	],
	solaris: [
		"无法获得残骸",
		"折算的火箭燃料立刻出现",
		"折算的级别立刻出现",
		"折算的级别花费提升速度增加500%",
		"阶层的基础花费增加很多",
		"级别的基础花费增加很多"
	],
	infinity: [
		"无法提升级别和阶层",
		"最大速度变为原来的0.1次方",
		"火箭燃料失效",
		"折算的病原体升级花费提升速度增加500%",
		"病原体升级的效果减少90%",
		"无法获得时间方盒"
	],
	eternity: [
		"时间速度失效",
		"黑暗流永远为0倍",
		"病原体升级的效果减少90%",
		"折算的阶层花费提升速度增加500%",
		"无法获得时间方盒",
		"病原体升级失效"
	],
	reality: [
		"无限之前的所有资源获取量变为原来的0.1次方",
		"时间速度失效",
		"最大速度变为原来的0.1次方",
		"加速度变为原来的0.1次方",
		"无法购买黑暗核心",
		"病原体升级失效"
	],
	drigganiz: [
		"病原体升级失效，时间速度变为原来的0.1次方",
		"折算的级别立刻出现",
		"折算的阶层立刻出现",
		"折算的级别和阶层花费提升速度增加500%",
		"无法获得火箭和残骸",
		"无法购买黑暗核心"
	]
};
const STADIUM_REWARDS = {
	spaceon: "根据火箭数值，使无限1;1升级的效果变得更好。",
	solaris: "根据残骸数值，使超级折算的级别延迟出现。",
	infinity: "火箭燃料的效果变为两倍。",
	eternity: "根据认可和飞升能量数值，使级别可以加快时间速度。",
	reality: "时间方盒的效果变为三倍。",
	drigganiz: "每获得一个成就，病原体升级的效果就增加0.75%。",
	effects: {
		spaceon: function () {
			if (mltRewardActive(1)) return MLT_1_STADIUM_REWARDS.effects.spaceon();
			let mult = tmp.inf.pantheon.chipBoost;
			let ret = player.rockets.plus(1).log10().plus(1).log().pow(2.25).plus(1);
			if (ret.gte(30)) ret = ret.logBase(30).times(30).min(ret);
			ret = ret.times(mult);
			if (player.modes.includes("extreme")) ret = ret.plus(1).log10().plus(1).log10().div(10).plus(1)
			return ret;
		},
		solaris: function () {
			if (mltRewardActive(1)) return MLT_1_STADIUM_REWARDS.effects.solaris();
			let mult = tmp.inf.pantheon.chipBoost;
			let ret = player.collapse.cadavers.plus(1).slog(10).pow(3.25);
			if (ret.gte(15)) ret = ret.logBase(15).times(15).min(ret);
			ret = ret.times(mult);
			return ret;
		},
		eternity: function () {
			if (mltRewardActive(1)) return MLT_1_STADIUM_REWARDS.effects.eternity();
			let mult = tmp.inf.pantheon.chipBoost;
			let base = player.inf.endorsements.plus(1).times(player.inf.ascension.power.plus(1).slog(10).plus(1));
			let exp = player.inf.endorsements.div(15).plus(1).logBase(2).plus(1).pow(7);
			let totalExp = base.pow(exp);
			if (totalExp.gte(Number.MAX_VALUE))
				totalExp = totalExp.log10().times(Number.MAX_VALUE / Math.log10(Number.MAX_VALUE));
			let ret = player.rank.pow(totalExp.log10().div(2));
			ret = ret.pow(mult);
			return ret.max(1);
		},
		drigganiz: function () {
			if (mltRewardActive(1)) return MLT_1_STADIUM_REWARDS.effects.drigganiz();
			let ret = ExpantaNum.mul(0.0075, player.achievements.length);
			return ret;
		}
	},
	disp: {
		spaceon: function () {
			return "^" + showNum(STADIUM_REWARDS.effects.spaceon());
		},
		solaris: function () {
			return "+" + showNum(STADIUM_REWARDS.effects.solaris());
		},
		eternity: function () {
			return "x" + showNum(STADIUM_REWARDS.effects.eternity());
		},
		drigganiz: function () {
			return "+" + showNum(STADIUM_REWARDS.effects.drigganiz().times(100)) + "%";
		}
	}
};
const STADIUM_GOALS = {
	spaceon: [
		new ExpantaNum("1e800").times(DISTANCES.uni),
		new ExpantaNum(1e100).times(DISTANCES.uni),
		new ExpantaNum(1e96).times(DISTANCES.uni),
		new ExpantaNum(1e128).times(DISTANCES.uni),
		new ExpantaNum(1e240).times(DISTANCES.uni),
		new ExpantaNum("1e300").times(DISTANCES.uni)
	],
	solaris: [
		new ExpantaNum(1e20).times(DISTANCES.uni),
		new ExpantaNum("1e365").times(DISTANCES.uni),
		new ExpantaNum("1e450").times(DISTANCES.uni),
		new ExpantaNum("1e500").times(DISTANCES.uni),
		new ExpantaNum(1.11e111).times(DISTANCES.uni),
		new ExpantaNum(1e180).times(DISTANCES.uni)
	],
	infinity: [
		new ExpantaNum("1e1500").times(DISTANCES.uni),
		new ExpantaNum("1e125").times(DISTANCES.uni),
		new ExpantaNum("1e480").times(DISTANCES.uni),
		new ExpantaNum("1e640").times(DISTANCES.uni),
		new ExpantaNum("1e1000").times(DISTANCES.uni),
		new ExpantaNum("1e1200").times(DISTANCES.uni)
	],
	eternity: [
		new ExpantaNum("1e260").times(DISTANCES.uni),
		new ExpantaNum("1e250").times(DISTANCES.uni),
		new ExpantaNum("1e295").times(DISTANCES.uni),
		new ExpantaNum(Number.MAX_VALUE).times(DISTANCES.uni),
		new ExpantaNum("1e350").times(DISTANCES.uni),
		new ExpantaNum("1e375").times(DISTANCES.uni)
	],
	reality: [
		new ExpantaNum(10).times(DISTANCES.uni),
		new ExpantaNum(100).times(DISTANCES.pc),
		new ExpantaNum(3).times(DISTANCES.ly),
		new ExpantaNum(800).times(DISTANCES.Gm),
		new ExpantaNum(250),
		new ExpantaNum(150)
	],
	drigganiz: [
		new ExpantaNum(1e16).times(DISTANCES.uni),
		new ExpantaNum(1e10).times(DISTANCES.uni),
		new ExpantaNum(1e25).times(DISTANCES.uni),
		new ExpantaNum(1e40).times(DISTANCES.uni),
		new ExpantaNum(1e150).times(DISTANCES.uni),
		new ExpantaNum(1e200).times(DISTANCES.uni)
	]
};

const EXTREME_STADIUM_DATA = {
	flamis: {
		descs: [
			"级别降价器和熔炉挑战的奖励失效",
			"时间反演升级 30失效",
			"病原体升级的效果减半",
			"熔炉升级 4失效",
			"煤的获取量变为原来的0.2次方",
			"强制以设定的难度等级进行天奥竞技场挑战。",
		],
		reward: "超级折算的级别降价器花费提升速度减少90%。",
		goals: [
			new ExpantaNum("1e1600").times(DISTANCES.uni),
			new ExpantaNum("1e1750").times(DISTANCES.uni),
			new ExpantaNum("1e1950").times(DISTANCES.uni),
			new ExpantaNum("1e2000").times(DISTANCES.uni),
			new ExpantaNum("1e2500").times(DISTANCES.uni),
			new ExpantaNum("1e2600").times(DISTANCES.uni),
		],
	},
	cranius: {
		descs: [
			"你同时被困在所有熔炉挑战中",
			"额外级别降价器的数量减少90%",
			"时间反演升级无效",
			"根据阶层数值，使病原体升级的效果变得更弱",
			"级别降价器使级别花费更多",
			"强制以设定的难度等级进行索拉里斯竞技场挑战。",
		],
		reward: "根据第二行竞技场挑战的完成数量，增加知识的获取量。",
		goals: [
			new ExpantaNum("1e1390").times(DISTANCES.uni),
			new ExpantaNum("1e1500").times(DISTANCES.uni),
			new ExpantaNum("1e1600").times(DISTANCES.uni),
			new ExpantaNum("1e1750").times(DISTANCES.uni),
			new ExpantaNum("1e2000").times(DISTANCES.uni),
			new ExpantaNum("1e2050").times(DISTANCES.uni),
		],
		effect: function() { 
			let x = (player.extremeStad||[]).length
			if (x>=2) x = x*2-2
			let ret = ExpantaNum.pow(4.8, x);
			return ret;
		},
		disp: function() { return showNum(EXTREME_STADIUM_DATA.cranius.effect())+"x" },
	},
	spectra: {
		descs: [
			"极限模式对无限之前资源获取的减成效果翻倍",
			"煤失效",
			"所有竞技场挑战的奖励失效",
			"黑暗流体失效",
			"无限1;1失效",
			"强制以设定的难度等级进行无限竞技场挑战。",
		],
		reward: "级别降价器基于自身的数量，花费公式变得更缓和。",
		goals: [
			new ExpantaNum("1e3200").times(DISTANCES.uni),
			new ExpantaNum("1e3750").times(DISTANCES.uni),
			new ExpantaNum("1e4000").times(DISTANCES.uni),
			new ExpantaNum("1e4125").times(DISTANCES.uni),
			new ExpantaNum("1e4500").times(DISTANCES.uni),
			new ExpantaNum("1e4650").times(DISTANCES.uni),
		],
		effect: function() { return player.rankCheap.times(tmp.rankCheap.manPow).times(tmp.rankCheap.pow).pow(0.4).plus(1) },
		disp: function() { return showNum(EXTREME_STADIUM_DATA.spectra.effect())+"x倍更弱" },
	},
	aqualon: {
		descs: [
			"无限之前的所有资源获取量除以9e15",
			"无法购买火箭燃料",
			"根据级别数值，使病原体升级的效果变得更弱",
			"无法提升阶层",
			"时间速度变为原来的0.1次方",
			"强制以设定的难度等级进行永恒竞技场挑战。",
		],
		reward: "无限之前的所有资源获取量变为3倍。",
		goals: [
			new ExpantaNum("1e1500").times(DISTANCES.uni),
			new ExpantaNum("1e1625").times(DISTANCES.uni),
			new ExpantaNum("1e1700").times(DISTANCES.uni),
			new ExpantaNum("1e1800").times(DISTANCES.uni),
			new ExpantaNum("1e2000").times(DISTANCES.uni),
			new ExpantaNum("1e2050").times(DISTANCES.uni),
		],
	},
	nullum: {
		descs: [
			"你的加速度指数有 60% 被抵消（难度等级每高于 1 一级，再增加 5%）",
			"你的最大速度指数有 10% 被抵消（难度等级每高于 2 一级，再增加 2%）",
			"病原体升级效果20%的指数被无效",
			"你的火箭指数有 25% 被抵消",
			"熔炉升级 4失效",
			"强制以设定的难度等级进行现实竞技场挑战。",
		],
		reward: "所有特权的效果增加25%。",
		goals: [
			new ExpantaNum("1e2000").times(DISTANCES.uni),
			new ExpantaNum("1e2250").times(DISTANCES.uni),
			new ExpantaNum("1e2325").times(DISTANCES.uni),
			new ExpantaNum("1e2500").times(DISTANCES.uni),
			new ExpantaNum("1e2645").times(DISTANCES.uni),
			new ExpantaNum("1e2650").times(DISTANCES.uni),
		],
	},
	quantron: {
		descs: [
			"病原体升级的效果略微减少",
			"蓝色火焰的效果略微减少",
			"熔炉升级 4失效",
			"熔炉升级 1效果减少",
			"黑暗流的效果略微减少",
			"强制以设定的难度等级进行德里格尼兹竞技场挑战。",
		],
		reward: "根据煤数值，使病原体升级的效果变得更好。",
		goals: [
			new ExpantaNum("1e3000").times(DISTANCES.uni),
			new ExpantaNum("1e3100").times(DISTANCES.uni),
			new ExpantaNum("1e2900").times(DISTANCES.uni),
			new ExpantaNum("1e3200").times(DISTANCES.uni),
			new ExpantaNum("1e2800").times(DISTANCES.uni),
			new ExpantaNum("1e720").times(DISTANCES.uni),
		],
		effect: function() { 
			let ret = player.furnace.coal.plus(1).log10().plus(1).log10().div(6.09);
			if (ret.gte(0.75)) ret = ret.div(3).plus(0.75*2/3)
			if (ret.gte(1)) ret = ret.log10().plus(1).min(ret);
			return ret;
		},
		disp: function() { return "+"+showNum(EXTREME_STADIUM_DATA.quantron.effect().times(100))+"%" },
	},
}

// Derivatives

const DERV = ["distance", "velocity", "acceleration", "jerk", "snap"];
const DERV_INCR = ["acceleration", "jerk", "snap"];
const DERV_MLT_2 = ["distance", "velocity", "acceleration", "jerk", "snap", "crackle", "pop", "lock", "drop", "shot", "put"];
const DERV_INCR_MLT_2 = ["acceleration", "jerk", "snap", "crackle", "pop", "lock", "drop", "shot", "put"];

// More Extreme Stuff

const EXTREME_INF_UPG_COST_MODS = {
	"1;8": new ExpantaNum(2e4),
	"2;8": new ExpantaNum(2.1e4),
	"3;8": new ExpantaNum(2.2e4),
	"4;8": new ExpantaNum(2.3e4),
	"5;8": new ExpantaNum(2.4e4),
	"6;8": new ExpantaNum(2.5e4),
	"7;8": new ExpantaNum(2.6e4),
	"8;1": new ExpantaNum(2e4),
	"8;2": new ExpantaNum(2.1e4),
	"8;3": new ExpantaNum(2.2e4),
	"8;4": new ExpantaNum(2.3e4),
	"8;5": new ExpantaNum(2.4e4),
	"8;6": new ExpantaNum(1e4),
	"8;7": new ExpantaNum(1e4),
	"8;8": new ExpantaNum(1e4),
	"9;1": new ExpantaNum(3e4),
	"9;2": new ExpantaNum(3e4),
	"9;3": new ExpantaNum(3e4),
	"9;4": new ExpantaNum(3e4),
	"9;5": new ExpantaNum(3e4),
	"9;6": new ExpantaNum(2.4e4),
	"9;7": new ExpantaNum(1e4),
	"9;8": new ExpantaNum(1e4),
	"1;9": new ExpantaNum(3e3),
	"2;9": new ExpantaNum(3e3),
	"1;10": new ExpantaNum(1e-15),
	"2;10": new ExpantaNum(2e-14),
	"3;10": new ExpantaNum(3e-13),
	"4;10": new ExpantaNum(4e-12),
	"5;10": new ExpantaNum(5e-11),
	"6;10": new ExpantaNum(6e-10),
	"7;10": new ExpantaNum(7e-9),
	"8;10": new ExpantaNum(8e-8),
	"9;10": new ExpantaNum(9e-7),
	"10;1": new ExpantaNum(1e-15),
	"10;2": new ExpantaNum(2e-14),
	"10;3": new ExpantaNum(3e-13),
	"10;4": new ExpantaNum(4e-12),
	"10;5": new ExpantaNum(5e-11),
	"10;6": new ExpantaNum(6e-10),
	"10;7": new ExpantaNum(7e-9),
	"10;8": new ExpantaNum(8e-8),
	"10;9": new ExpantaNum(9e-7),
	"10;10": new ExpantaNum(1e-5),
}