const MODEBALANCES = {
	hard: { // 1
		balancing: "已平衡至游戏终点",
		balanceCheck: false,
	},
	aau: { // 2
		balancing: "已平衡至游戏终点",
		balanceCheck: false,
	},
	aau_hard: { // 3
		balancing: "已平衡至游戏终点",
		balanceCheck: false,
	},
	na: { // 4
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	na_hard: { // 5
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	aau_na: { // 6
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	aau_na_hard: { // 7
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	absurd: { // 8
		balancing: "已平衡至游戏终点",
		balanceCheck: false,
	},
	absurd_hard: { // 9
		balancing: "已平衡至游戏终点",
		balanceCheck: false,
	},
	absurd_aau: { // 10
		balancing: "已平衡至游戏终点",
		balanceCheck: false,
	},
	absurd_aau_hard: { // 11
		balancing: "已平衡至游戏终点",
		balanceCheck: false,
	},
	absurd_na: { // 12
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	absurd_na_hard: { // 13
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	absurd_aau_na: { // 14
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	absurd_aau_na_hard: { // 15
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	easy: { // 16
		balancing: "已平衡至游戏终点",
		balanceCheck: false
	},
	easy_hard: { // 17
		balancing: "已平衡至游戏终点",
		balanceCheck: false
	},
	aau_easy: { // 18
		balancing: "已平衡至游戏终点",
		balanceCheck: false
	},
	aau_easy_hard: { // 19
		balancing: "已平衡至游戏终点",
		balanceCheck: false
	},
	na_easy: { // 20
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	na_easy_hard: { // 21
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	aau_na_easy: { // 22
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	aau_na_easy_hard: { // 23
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	absurd_easy: { // 24
		balancing: "已平衡至游戏终点",
		balanceCheck: false,
	},
	absurd_easy_hard: { // 25
		balancing: "已平衡至游戏终点",
		balanceCheck: false,
	},
	absurd_aau_easy: { // 26
		balancing: "已平衡至游戏终点",
		balanceCheck: false,
	},
	absurd_aau_easy_hard: { // 27
		balancing: "已平衡至游戏终点",
		balanceCheck: false
	},
	absurd_na_easy: { // 28
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	absurd_na_easy_hard: { // 29
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	absurd_aau_na_easy: { // 30
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	absurd_aau_na_easy_hard: { // 31
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	extreme: { // 32
		balancing: "已平衡至游戏终点",
		balanceCheck: false
	},
	aau_extreme: { // 33
		balancing: "已平衡至游戏终点",
		balanceCheck: false
	},
	na_extreme: { // 34
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	aau_na_extreme: { // 35
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	absurd_extreme: { // 36
		balancing: "已平衡至游戏终点",
		balanceCheck: false
	},
	absurd_aau_extreme: { // 37
		balancing: "已平衡至游戏终点",
		balanceCheck: false
	},
	absurd_na_extreme: { // 38
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	absurd_aau_na_extreme: { // 39
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	easy_extreme: { // 40
		balancing: "已平衡至游戏终点",
		balanceCheck: false
	},
	aau_easy_extreme: { // 41
		balancing: "已平衡至游戏终点",
		balanceCheck: false
	},
	na_easy_extreme: { // 42
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	aau_na_easy_extreme: { // 43
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	absurd_easy_extreme: { // 44
		balancing: "已平衡至游戏终点",
		balanceCheck: false
	},
	absurd_aau_easy_extreme: { // 45
		balancing: "已平衡至游戏终点",
		balanceCheck: false
	},
	absurd_na_easy_extreme: { // 46
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	absurd_aau_na_easy_extreme: { // 47
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	hikers_dream: { // 48
		balancing: "已平衡至游戏终点",
		balanceCheck: false,
	},
	hard_hikers_dream: { // 49
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	aau_hikers_dream: { // 50
		balancing: "已平衡至游戏终点",
		balanceCheck: false,
	},
	aau_hard_hikers_dream: { // 51
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	na_hikers_dream: { // 52
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	na_hard_hikers_dream: { // 53
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	aau_na_hikers_dream: { // 54
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	aau_na_hard_hikers_dream: { // 55
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	absurd_hikers_dream: { // 56
		balancing: "已平衡至游戏终点",
		balanceCheck: false,
	},
	absurd_hard_hikers_dream: { // 57
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	absurd_aau_hikers_dream: { // 58
		balancing: "已平衡至游戏终点",
		balanceCheck: false,
	},
	absurd_aau_hard_hikers_dream: { // 59
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	absurd_na_hikers_dream: { // 60
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	absurd_na_hard_hikers_dream: { // 61
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	absurd_aau_na_hikers_dream: { // 62
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	absurd_aau_na_hard_hikers_dream: { // 63
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	easy_hikers_dream: { // 64
		balancing: "已平衡至游戏终点",
		balanceCheck: false
	},
	easy_hard_hikers_dream: { // 65
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	aau_easy_hikers_dream: { // 66
		balancing: "已平衡至游戏终点",
		balanceCheck: false
	},
	na_easy_hikers_dream: { // 67
		balancing: "已平衡至游戏终点",
		balanceCheck: false
	},
	na_easy_hard_hikers_dream: { // 68
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	aau_easy_hard_hikers_dream: { // 69
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true
	},
	aau_na_easy_hikers_dream: { // 70
		balancing: "已平衡至游戏终点",
		balanceCheck: false
	},
	aau_na_easy_hard_hikers_dream: { // 71
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true
	},
	absurd_easy_hikers_dream: { // 72
		balancing: "已平衡至游戏终点",
		balanceCheck: false,
	},
	absurd_easy_hard_hikers_dream: { // 73
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	absurd_aau_easy_hikers_dream: { // 74
		balancing: "已平衡至游戏终点",
		balanceCheck: false,
	},
	absurd_aau_easy_hard_hikers_dream: { // 75
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true
	},
	absurd_na_easy_hikers_dream: { // 76
		balancing: "已平衡至游戏终点",
		balanceCheck: false
	},
	absurd_na_easy_hard_hikers_dream: { // 77
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	absurd_aau_na_easy_hikers_dream: { // 78
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true
	},
	absurd_aau_na_easy_hard_hikers_dream: { // 79
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true
	},
	extreme_hikers_dream: { // 80
		balancing: "已平衡至游戏终点",
		balanceCheck: false
	},
	aau_extreme_hikers_dream: { // 81
		balancing: "已平衡至游戏终点",
		balanceCheck: false
	},
	na_extreme_hikers_dream: { // 82
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	aau_na_extreme_hikers_dream: { // 83
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true
	},
	absurd_extreme_hikers_dream: { // 84
		balancing: "已平衡至游戏终点",
		balanceCheck: false
	},
	absurd_aau_extreme_hikers_dream: { // 85
		balancing: "已平衡至游戏终点",
		balanceCheck: false
	},
	absurd_na_extreme_hikers_dream: { // 86
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true,
	},
	absurd_aau_na_extreme_hikers_dream: { // 87
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true
	},
	easy_extreme_hikers_dream: { // 88
		balancing: "已平衡至游戏终点",
		balanceCheck: false
	},
	aau_easy_extreme_hikers_dream: { // 89
		balancing: "已平衡至游戏终点",
		balanceCheck: false
	},
	na_easy_extreme_hikers_dream: { // 90
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true
	},
	aau_na_easy_extreme_hikers_dream: { // 91
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true
	},
	absurd_easy_extreme_hikers_dream: { // 92
		balancing: "已平衡至游戏终点",
		balanceCheck: false
	},
	absurd_aau_easy_extreme_hikers_dream: { // 93
		balancing: "已平衡至游戏终点",
		balanceCheck: false
	},
	absurd_na_easy_extreme_hikers_dream: { // 94
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true
	},
	absurd_aau_na_easy_extreme_hikers_dream: { // 95
		balancing: "已平衡至第一个多宇宙",
		balanceCheck: true
	},
	"": { // 96
		balancing: "已平衡至游戏终点",
		balanceCheck: false,
	}
};

const MODES = {
	hard: {
		desc: "游戏更难更慢，但有一些微弱的补偿，您需要一路缓慢刷到游戏终点。",
		dis: ["extreme"]
	},
	aau: {
		desc: "以解锁全成就的状态开始游戏。",
	},
	na: {
		desc: "并不是没有成就，而是非必须的成就全部消失。",
	},
	absurd: {
		desc: "啊哈哈……你懂的……(译者注：可以通过刷新游戏来退出此模式)",
	},
	easy: {
		desc: "游戏更简单更快，您可以更快到达游戏终点。",
	},
	extreme: {
		desc: "该模式是硬核模式的延伸，难度更高，但新增了熔炉（一项新功能）作为补偿。",
		ext: ["hard"]
	},
	hikers_dream: {
		desc: "您就像在攀爬一座越来越陡峭的山峰一样(进度会随时间越来越慢)，但您同时也可以获得新的升级和效果作为补偿。",
	},
};

const MODE_TABLE_DATA = {
	top: [[[""],"普通"], [["hikers_dream"],"旅人之梦"], [["extreme","hard"],"极限"], [["hikers_dream","extreme","hard"],"极限之梦"], [["hard"],"困难"], [["hard","hikers_dream"],"困难之梦"], [["absurd"],"荒诞"], [["absurd","hikers_dream"],"荒诞之梦"], [["absurd","extreme","hard"],"荒诞极限"], [["absurd","hikers_dream","extreme","hard"],"荒诞极限之梦"], [["absurd","hard"],"荒诞困难"], [["absurd","hard","hikers_dream"],"荒诞困难之梦"]],
	left: [[[""],"普通"], [["easy"],"容易"], [["aau"],"全成就"], [["easy","aau"],"简单 全成就"], [["na"], "无成就"], [["easy","na"],"简单 无成就"], [["aau","na"],"全成就+无成就"], [["easy","na","aau"],"简单 全成就+无成就"]],
}

const MODE_VARS = {
	extreme: {
		rankCheap: new ExpantaNum(0),
		furnace: {
			coal: new ExpantaNum(0),
			upgrades: [new ExpantaNum(0), new ExpantaNum(0), new ExpantaNum(0), new ExpantaNum(0), new ExpantaNum(0)],
			blueFlame: new ExpantaNum(0),
			enhancedCoal: new ExpantaNum(0),
			enhancedUpgrades: [new ExpantaNum(0), new ExpantaNum(0), new ExpantaNum(0), new ExpantaNum(0), new ExpantaNum(0), new ExpantaNum(0)],
		},
		activeFC: 0,
		furnChalls: [],
		extremeStad: [],
		magma: {
			done: false,
			amount: new ExpantaNum(0),
			ref: new ExpantaNum(0),
		},
		plasma: {
			amount: new ExpantaNum(0),
			whiteFlame: new ExpantaNum(0),
			boosts: new ExpantaNum(0),
		},
	},
	hikers_dream: {
		energy: new ExpantaNum(100),
		spentMotive: new ExpantaNum(0),
		canRefill: true,
		energyUpgs: [],
		geners: new ExpantaNum(1),
		genLvl: new ExpantaNum(0),
		spentMotiveGens: new ExpantaNum(0),
		bestMotive: new ExpantaNum(0),
	},
};

const MODE_EX = {
	extreme: function (source) {
		source.rankCheap = new ExpantaNum(source.rankCheap);
		source.furnace.coal = new ExpantaNum(source.furnace.coal);
		let fu = source.furnace.upgrades;
		source.furnace.upgrades = [
			new ExpantaNum(fu[0]),
			new ExpantaNum(fu[1]),
			new ExpantaNum(fu[2]),
			new ExpantaNum(fu[3]||0),
			new ExpantaNum(fu[4]||0),
		];
		source.furnace.enhancedCoal = new ExpantaNum(source.furnace.enhancedCoal||0);
		let eu = (source.furnace.enhancedUpgrades||[0,0,0,0,0,0,0,0,0,0,0,0,0])
		source.furnace.enhancedUpgrades = [
			new ExpantaNum(eu[0]),
			new ExpantaNum(eu[1]),
			new ExpantaNum(eu[2]),
			new ExpantaNum(eu[3]||0),
			new ExpantaNum(eu[4]||0),
			new ExpantaNum(eu[5]||0),
			new ExpantaNum(eu[6]||0),
			new ExpantaNum(eu[7]||0),
			new ExpantaNum(eu[8]||0),
			new ExpantaNum(eu[9]||0),
			new ExpantaNum(eu[10]||0),
			new ExpantaNum(eu[11]||0),
			new ExpantaNum(eu[12]||0),
		];
		source.furnace.blueFlame = new ExpantaNum(source.furnace.blueFlame);
		if (!source.extremeStad) source.extremeStad = []
		
		let mag = source.magma||{}
		source.magma = {
			done: mag.done||false,
			amount: new ExpantaNum(mag.amount||0),
			ref: new ExpantaNum(mag.ref||0),
		}
		
		let pl = source.plasma||{}
		source.plasma = {
			amount: new ExpantaNum(pl.amount||0),
			whiteFlame: new ExpantaNum(pl.whiteFlame||0),
			boosts: new ExpantaNum(pl.boosts||0),
		}
		
		return source;
	},
	hikers_dream: function(source) {
		source.energy = new ExpantaNum(source.energy)
		if (source.canRefill===undefined) source.canRefill = true;
		source.spentMotive = new ExpantaNum(source.spentMotive||0)
		source.geners = new ExpantaNum(source.geners||1)
		source.genLvl = new ExpantaNum(source.genLvl||0)
		source.spentMotiveGens = new ExpantaNum(source.spentMotiveGens||0)
		source.bestMotive = new ExpantaNum(source.bestMotive||0)
		return source;
	},
};
