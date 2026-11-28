var eheheTimes = 0;
var eheheResetAmt = 0;
var eheheResetReq = 1000;
var ehehe = function() { 
	eheheTimes+=eheheResetAmt+1;
	if (eheheTimes>=eheheResetReq) return '啊哈哈 '+eheheTimes+'：将冒号后的所有内容复制到控制台并回车可以进行啊哈哈转生：console.log(ehehePrestige())'
	else return '啊哈哈 '+eheheTimes+'：将冒号后的所有内容复制到控制台并回车：console.log(ehehe())' 
}
var ehehePrestige = function() {
	if (eheheTimes<eheheResetReq) return "EHEHE 不够，你需要 "+eheheResetReq;
	else {
		eheheTimes = 0
		eheheResetReq = Math.round(eheheResetReq*1.2);
		eheheResetAmt++;
		return "啊哈哈转生点数："+eheheResetAmt+"，可使啊哈哈获取量变为 "+(eheheResetAmt+1)+" 倍(将冒号后的所有内容复制到控制台并回车：console.log(ehehe()))"
	}
}
const NEWS_DATA = {
	// No Conditions
	m1: ["欢迎来到最真实的旅行。"],
	m2: ["新闻滚动条委员会全体向你问好。"],
	m3: ["从这里一路加速，直到宇宙尽头。"],
	m4: ["最大速度是多宇宙的灾祸。"],
	m5: ["癌症记数法暂时被挡在门外了……"],
	m6: ["试试不用成就通关"],
	m7: ["走到现在，你大概至少碾过 1 只蜗牛了"],
	m8: ["想找罪受的话，试试工程记数法"],
	m9: ["这里没有真正的无限"],
	m10: ["来尝一口二进制记数法！"],
	m11: ["只有弱鸡才用五级运算"],
	m12: ["如果你能看到这条，你已经被官方认证为加拿大人了"],
	m13: ["距更新还有 5 光时"],
	m14: ["你该试试荒谬模式，说不定会挺好玩"],
	m15: ["永不让你降落，永不让你升天 —— 阿克·里斯特利"],
	m16: ["本台报道：一名身手极快的男子正以火影跑冲向 51 区，可惜晚了 5 个月"],
	m17: ["本游戏灵感来自 Hevipelle 的《反物质维度》（以及它的各种 模组，尤其是 NG+++）"],
	m18: ["这里的离线进度很弱，但那只是因为不想让你走 :("],
	m19: ["有人说这游戏不平衡，其实只是别的游戏都太平衡了。"],
	m20: ["神秘的 Corvid Twenty 病毒已被处理（至少目前如此）"],
	m21: ["既然能退回原点，为什么还要前进？"],
	m22: ["高高在上的神明正俯视着你（也许是仰视，看来你比我想的走得更远）"],
	m23: ["如果我没弄错的话，目前的日期是"+new Date().toISOString().substring(0, 10)+"."],
	m24: ["下一项机制是蛋"],
	m25: ["这游戏一点都不卡，只是你的瞳孔放得太大。"],
	m26: ["求你别关掉新闻，这是我唯一能让人听见我声音的途径……"],
	m27: ["既然我们用上了 OmegaNum，我们也就成了序数。"],
	m28: ["前面有堵时间墙，我能感觉到。"],
	m29: ["测试稀烂"],
	m30: ["Click <a href='https://www.youtube.com/watch?v=lXMskKTw3Bc' style='color: grey;'>这里</a>解锁些特别的东西……"],
	m31: ['「能把这个做成新闻滚动条吗？」——《树游戏》的作者'],
	m32: ['「你喜欢爵士吗？」—— BBB'],
	m33: ["记得经常导出！"],
	m34: ["真好奇你是用什么跑到这么远的"],
	m35: ["突发新闻：佛罗里达男子出门跑个步，结果跑成了全能宇宙的至高神"],
	m36: ["这个功能绝对没有抄任何东西……"],
	m37: ["这条不是第 69 条新闻滚动条"],
	m38: ["如果你见过那个加载界面，我知道，它真的很有创意。"],
	m39: ["如果你能看到这条，回去接着玩游戏"],
	m40: ["据说有条新闻滚动条试图对玩家来一发 Rick Roll。目前已知的受害者只有 1 名。"],
	m41: ["你想上天堂，结果上帝说 <span class='sc'>(已软上限)</span>"],
	m42: ["《软上限》：游戏版"],
	m43: ['「把这游戏玩上 5 遍挺好玩的」—— 卡了bug的 Ink'],
	m44: ['「打游戏。」—— 丹尼·德维托'],
	m45: ['「我要涨薪」——Ink，在把一辈子浪费在真正享受的事情上之后'],
	m46: ["得奖的是——莱昂纳多·迪卡普里奥"],
	m47: ['「但这只是个学说，一个游戏学说！」——Matpat'],
	m48: ['「但这只是个学说，一个电影学说！」——Matpat'],
	m49: ['「但这只是个学说，一个食品学说！」——Patmat'],
	m50: ['「Nont」——Jacorb，5小时之后'],
	m51: ["《距离增量》最新的功能绝对不是抄的，至少你在法庭上证明不了"],
	m52: ["我该给《反物质维度》做个模组，抢在 Hevipelle 之前把「现实」版本先放出来……"],
	m53: ["说不定你其实就是 Slabdrill，只是自己还没发现"],
	m54: ["Kirb 还是比你快"],
	m55: ["快捷键是最新的时尚潮流"],
	m56: ["妈，快看！我上新闻了！"],
	m57: ["我们干这个有钱拿吗？"],
	m58: ['「你要是盯着滚动条看太久，滚动条也会盯着你看」——某个玩过《反物质维度》的人'],
	m59: ["你是货真价实的 Slim Shady 吗？如果是，那就赶紧从椅子上起来吧——只要你还起得来。"],
	m60: ["Click <a href='https://www.youtube.com/watch?v=xfr64zoBTAQ' style='color: grey;'>这里</a>多走 1 微米，管它是什么意思……"],
	m61: ['「等等……全都被软上限了？」   「一直都是。」   *被 (软上限) 一枪崩了*'],
	m62: ["Click <a href='#' onclick='return false;'>这里</a>什么也不会发生"],
	m63: ["由于近期新闻来稿暴增，我们决定把新闻滚动条<span class='sc'>(软上限)</span>"],
	m64: ['「我在想我的设定什么时候才能追上最新版本」——CRG'],
	m65: ["本消息已被 (软上限)，所以你没机会再—"],
	m66: ["要不现实里也去跑点距离？只是个建议……"],
	m67: ['「工程师们已经入侵《距离增量》，还发明了他们自己的记数法！趁还跑得掉，快跑！」——一位科学家'],
	m68: ['「听说荒诞模式挺好玩，改天试试」——某个刚通关普通模式的新人'],
	m69: ['「不错。」——写下第69条新闻滚动条的人'],
	m70: ["被软上限的人就是你！"],
	m71: ['「荒诞模式就是蠢。」——某位 Reddit 用户'],
	m72: ['我本想找点通胀，却突然听见一个细微又可怕的声音：「软上限」'],
	m73: ["1星差评：蛋不是下一个机制"],
	m74: ["Crackle 会在5分钟后的蛋更新里登场"],
	m75: ["泡沫梗到底存在吗？"],
	m76: ["新闻里至少藏了2个瑞克摇……你能全部收齐吗？？？"],
	m77: ["&quot;是 Siivagunner，不是 Silvagunner&quot;——某个曾经告诉我他要放弃我的人"],
	m78: ["突发新闻：佛罗里达男子在另一条滚动条宣布他「正式成为加拿大人」之后，开始说法语"],
	m79: ["我打算再加几条新闻滚动条，所以急需灵感"],
	m80: ["现在大家都喜欢 Jacorb 式平衡，但10年后，增量游戏都能在3分钟内通关。"],
	m81: ["也许这是个元笑话。也许只是个闲得发慌、滚动条创意见底的开发者。谁知道呢！"],
	m82: ["本游戏由 Jacorb 呈现——一个完全不知道自己在干什么的增量游戏开发者"],
	m83: ["在另一个平行宇宙里，所有 (软上限) 都换成了 (遮蔽)，折算没有名字，而《距离增量》的时间墙长达一周。"],
	m84: ["不知道你能不能逃出多宇宙……"],
	m85: ['「可恶，我又得重写设定了，因为我们现在连多宇宙之后的内容都还没到！」——CRG'],
	m86: ['「加拿大并不存在……」——他'],
	m87: ["Jacorb 做《徒步者之梦》只是因为他懒得运动。"],
	m88: ["你可能已经注意到有个捐赠按钮了。如果没注意到——那现在总该注意到了吧！"],
	m89: ["给所有说你「是加拿大人」的滚动条一句话：不管是不是加拿大人，你都在享受这款游戏。"],
	m90: ["到了2073年，我们会更新到 v193.6，拥有超过200层声望，而游戏将卖到 $20.00 以上"],
	m91: ["嗯，是的，但其实是是的，但其实是是的，但其实是是的，但其实是是的，但其实是是的，但其实是是的，但其实是是的，但其实是是的，但其实是是的，但其实是是的，但其实是是的，但其实是—【无限循环】"],
	m92: ["按 <a href='#' onclick='console.log(ehehe()); return false;'>这里</a> 后查看控制台。.."],
	m93: ["你好啊，渺小的凡人。我穿越回来是想告诉你，这游戏两天后就凉了……又或者，我穿得太远了？"],
	m94: ['「如果我编辑一条消息加上@，真的会提醒到那个人吗？」——某位 Discord 新用户'],
	m95: ['「海胆、麦芽？下一步是不是该奶油派了？」——一个吃货'],
	m96: ["Jacorb 至今想不通，《距离增量》竟然早在2020年5月1日就公开发布了。你最好记住这个日期，说不定哪天 Kahoot! 里就会考到！"],
	m97: ["滚动播报：滚动播报：滚动播报：滚动播报：滚动播报：滚动播报：滚动播报：滚- 请去 #spam 频道 :)"],
	m98: ["悖论101：这句话是假的。"],
	m99: ["悖论201：下面这句话是假的。上面这句话是真的。"],
	m100: ["悖论301：下面这句话是假的。下面这句话是假的。第一句话是假的。"],
	m101: ["Jacorb 的精神不稳定度正在飞快攀升。一旦达到 100%，多宇宙就会内爆。"],
	m102: ["这个游戏的作者会弃坑吗？"+((Math.random()>0.5)?"显然是的。":"绝对不会。")],
	m103: ['“鸡蛋更新什么时候出？”——全能宝珠谈论自己做的游戏'],
	m104: ["幸好我们的宇宙从来没被感染过，不过我敢说某个平行多宇宙里，这正闹得欢呢……"],
	m105: ["有人说每个多宇宙都各自拥有高等神。这种人在这儿通常活不太久。"],
	m106: ["也有人说高等神只有一套。这种人在这儿通常活不太久。"],

	// Distance-based Conditions
	d1: [
		"您比我今天走得更远",
		function () {
			return player.distance.gte(500);
		}
	],
	d2: [
		"世界磅礴走泥丸",
		function () {
			return player.distance.gte(DISTANCES.ly);
		}
	],
	d3: [
		"我看宇宙是有很多个了",
		function () {
			return player.distance.gte(DISTANCES.uni);
		}
	],
	d4: [
		"飞向宇宙，浩瀚无限！",
		function () {
			return player.distance.gte(ExpantaNum.mul(DISTANCES.uni, Number.MAX_VALUE));
		}
	],
	d5: [
		"您真的是个一心一意的着迷者",
		function () {
			return player.distance.gte(ExpantaNum.mul(DISTANCES.uni, "1e100000"));
		}
	],
	d6: [
		"别再刷了，不然不出5个小时您就要抓狂了！",
		function () {
			return player.distance.gte(ExpantaNum.mul(DISTANCES.uni, "1e2000000"));
		}
	],
	d7: [
		"宇宙听起来有点像某种转生货币",
		function () {
			return player.distance.gte(ExpantaNum.mul(DISTANCES.uni, 5));
		}
	],
	d8: [
		"欢迎来到泡沫俱乐部……",
		function() {
			return player.distance.gte(ExpantaNum.mul(DISTANCES.uni, "1e42000000"));
		}
	],
	d9: [
		"嘿呀。您最近很忙啊，嗯？所以，我有一个问题要问你。你是否觉得即使是最糟糕的人也能够改变？所有人都可以成为好人，只要他们肯去尝试？嘿嘿嘿嘿……好吧。那么，我有个更好的问题。你想经历一段糟糕的时光吗？不要再向前迈进半步了……否则接下来会发生的事，你可绝对不会喜欢。好吧，抱歉了，老女士。这就是我从不作承诺的原因。",
		function() {
			return player.distance.gte(ExpantaNum.mul(DISTANCES.uni, "1e108000000"));
		}
	],
	d10: [
		"多宇宙都满足不了你了，对吗？",
		function() { return player.distance.gte(DISTANCES.mlt) },
	],

	// Mode-based Conditions
	mod1: [
		"您怎么会这么对自己的？？",
		function () {
			return player.modes.includes("hard");
		}
	],
	mod2: [
		"兄弟，你的刷成就生涯到此为止了",
		function () {
			return player.modes.includes("aau");
		}
	],
	mod3: [
		"这模式无聊到爆了……",
		function () {
			return player.modes.includes("na");
		}
	],
	mod4: [
		"这不合法！您怎敢这样对游戏！",
		function () {
			return player.modes.includes("easy");
		}
	],
	mod5: [
		"任你翱翔任你翱翔任你翱翔任你翱翔任你翱翔",
		function () {
			return player.modes.includes("extreme");
		}
	],
	mod6: [
		"您怎么可能读到这段话的？",
		function () {
			return player.modes.includes("absurd");
		}
	],
	mod7: [
		"如果您真的是旅人，那么就开始旅行吧。",
		function () {
			return player.modes.includes("hikers_dream")
		}
	],
	mod8: [
		"旅人之梦制作者为~reda~(如果这模式中任何东西让您抓狂了，请找他算帐)",
		function () {
			return player.modes.includes("hikers_dream")
		}
	],

	// Chance-based Conditions
	c1: [
		"这是一条稀有新闻播报！你赢得了微不足道的一点点小满足感！",
		function () {
			return Math.random() < 0.25;
		}
	],
	c2: [
		"这条滚动新闻非常稀有！您的运气真的很好……",
		function () {
			return Math.random() < 0.1;
		}
	],
	c3: [
		"这条滚动新闻极其稀有！您的运气真的好到爆啦！",
		function () {
			return Math.random() < 0.0025;
		}
	],
	c4: [
		"任你千算万算,不及我豪运一半",
		function () {
			return Math.random() < 1e-9;
		}
	],
	c5: [
		"您的运气已经可以毁灭宇宙了",
		function () {
			return Math.random() < 1e-15;
		}
	],
	c6: [
		"您的运气已经毁灭了多宇宙以及其中的所有一切",
		function() {
			return Math.random() < 1e-30;
		}
	],
	c7: [
		"即使您每个普朗克时间看1条滚动新闻，经过宇宙年龄的时间，都看不到这条新闻",
		function() {
			return Math.random() < 1e-80;
		}
	],

	// Achievement-based Conditions
	a1: [
		"您是这个假光世界的超级明星",
		function () {
			return player.achievements.length >= 5;
		}
	],
	a2: [
		"哇哦，您有点投入啊",
		function () {
			return player.achievements.length >= 10;
		}
	],
	a3: [
		"前往火箭以外的世界",
		function () {
			return player.achievements.length >= 20;
		}
	],
	a4: [
		"补充燃料，弹指间就是一辈子",
		function () {
			return player.achievements.length >= 30;
		}
	],
	a5: [
		"从2116年开始时间反演",
		function () {
			return player.achievements.length >= 40;
		}
	],
	a6: [
		"死亡即是新生",
		function () {
			return player.achievements.length >= 50;
		}
	],
	a7: [
		"很好",
		function () {
			return player.achievements.length == 69;
		}
	],
	a8: [
		"选项中没有Discord频道。请别找了……",
		function () {
			return player.achievements.length >= 80;
		}
	],
	a9: [
		"有能耐你就在荒诞模式玩到这啊",
		function () {
			return player.achievements.length >= 96 && !player.modes.includes("absurd");
		}
	],

	// Special Conditions
	s1: [
		"Patcail认为是Jacorb拿走了他的坍缩点子。但如果真这么做了，那Patcail恐怕就得把他的游戏名字改成序数维度了。 —— NiceManKSP",
		function () {
			return player.collapse.unl;
		}
	],
	s2: [
		"病原体更像是旧亚病毒",
		function () {
			return player.pathogens.unl;
		}
	],
	s3: [
		"宇宙很安静，但不久病原体国就打过来了。",
		function () {
			return player.elementary.times.gt(0);
		}
	],
	s4: [
		"轻子听着像是什么软饮料的名字 —— Mark's Rival's Rival",
		function () {
			return player.elementary.times.gt(0);
		}
	],
	s5: [
		"玻色子会让你的眼珠子都惊掉",
		function () {
			return player.elementary.times.gt(0);
		}
	],
	s6: [
		"滚动新闻委员会注意到您开始行动了。他们目前完全不虚。",
		function () {
			return player.inf.endorsements.gt(0);
		}
	],
	s7: [
		"我们比Aarex先弄出了希格斯升级！耶！",
		function () {
			return player.elementary.times.gt(0);
		}
	],
	s8: [
		"我们不是早就在用这些了吗？",
		function () {
			return player.rockets.gt(0);
		}
	],
	s9: [
		"该刷点基本重置次数了！",
		function () {
			return player.elementary.times.gte(3);
		}
	],
	s10: [
		"NASA已经负担不起您的花费了。",
		function () {
			return player.tr.cubes.gt(0);
		}
	],
	s11: [
		'“游戏评分1/5 没有机器人机器人” —— 某个解锁了自动机器人的家伙',
		function () {
			return player.automators["robots"]
		}
	],
	s12: [
		'“前往基本，永不停息！” —— 到达e600k宇宙的Buzz',
		function () {
			return player.distance.gte("1e600027")
		}
	],
	s13: [
		'“我想要万神殿提升” —— 某个打通了游戏却还没看到万神殿提升的人',
		function () {
			return player.inf.pantheon.unl
		}
	],
	s14: [
		"万一 crackle 其实是 Slabdrill 的小号呢？",
		function () {
			return player.inf.derivatives.unl
		},
	],
	s15: [
		"加速子是你最大的致命伤",
		function () {
			return player.elementary.theory.accelerons.unl
		},
	],
	s16: [
		"本来这个游戏的评级是pg-3的，但由于有了残骸的存在，只好变成18+了",
		function () {
			return player.collapse.cadavers.gt(0)
		},
	],
	s17: [
		"您真的达到了光速！",
		function () {
			return player.bestV.gte(299792458)
		},
	],
	s18: [
		"物理学已经阻止不了您了！",
		function () {
			return player.bestV.gte(299792458*1.1)
		},
	],
	s19: [
		'“复制品哪去了？” —— 解锁了前子的NG+++爱好者',
		function () {
			return player.elementary.theory.preons.unl
		}
	],
	s20: [
		"对抗现实是重罪。",
		function () {
			return player.inf.pantheon.purge.active && !player.inf.stadium.current=="reality"
		}
	],
	s21: [
		'“救命啊” —— 明白残骸实际上是指什么东西的人们',
		function () {
			return player.collapse.cadavers.gt(0)
		}
	],
	s22: [
		"等等，已经有叫序数维度的游戏了？",
		function () {
			return player.collapse.unl;
		}
	],
	s23: [
		"泡沫是存在的！",
		function() { return player.elementary.foam.unl },
	],
	s24: [
		"是时候重构太初泡沫了。",
		function() { return player.elementary.foam.maxDepth.gte(5) },
	],
	s25: [
		"熵是时间之矢，引领您前往未来(希望它不会将您带到太未来的地方)",
		function() { return player.elementary.entropy.unl },
	],
	s26: [
		"我看，是时候将费米子转换为斯格明子了！",
		function() { return player.elementary.sky.unl },
	],
	s27: [
		"这游戏跟Aarex无关，没有基本粒子的滚动新闻……",
		function() { return player.elementary.particles.gt(0) },
	],
	s28: [
		"信不信随您，本游戏唯一随机的地方就是滚动新闻。",
		function() { return player.distance.gte(1e86)&&player.distance.lte("1e10000") },
	],
	s29: [
		"当您刚好达到多宇宙的终点时这条消息就出现了！",
		function() { return !player.ended&&player.distance.gte(DISTANCES.mlt) },
	],
	s30: [
		"哇哦您到达了学说宇宙深度20，到这个时候已经没有任何意义了。您感觉如何？",
		function() { return player.elementary.theory.depth.gt(20) },
	],
	s31: [
		"是时候将自己转换为斯格明子了！",
		function() { return player.elementary.sky.unl },
	],
	s32: [
		"佛罗里达一男子尝试到达多宇宙的终点，却被分解成了3个量子场。",
		function() { return player.elementary.foam.unl },
	],
	s33: [
		'“基本粒子很棒，它强子挑战了我编造学说，并给光子光追加了一个新梗：泡沫，我得走了，斯格明子需要我。” —— 一个真的一语双关的家伙',
		function() { return player.elementary.sky.unl },
	],
	s34: [
		"等等，别，别毁灭多宇宙，没了它我就死定了！",
		function() { return player.distance.gte(DISTANCES.mlt)&&player.mlt.times.eq(0) },
	],
	s35: [
		"如果说这个世界遍地黄金，那么多宇宙则是金之海。是的，您现在拥有它了。",
		function() { return player.mlt.times.gt(0) },
	],
	s36: [
		'“可那些 pentogens 去哪儿了？”——刚解锁多宇宙的《Incremental Mass》粉丝',
		function () {
			return player.mlt.times.gt(0)
		}
	],
	s37: [
		"裂了，我裂开了！？！？！？！！",
		function() { return player.inf.derivatives.amts.crackle!==undefined },
	],
	s38: [
		'“下一个导数什么时候才解锁？” —— 某个导数狂魔',
		function() { return player.mlt.highestCompleted>=2 },
	],
	s39: [
		"即使至高神也有不完美之处。虽然他们很想时时巡视多宇宙，但有一些威胁实在……太大了。",
		function() { return player.elementary.times.gte(555) && player.elementary.times.lt(777777) },
	],
	s40: [
		"那里还有更多的多宇宙……我也不知道那里会有什么样的混乱了。",
		function() { return player.mlt.highestCompleted>=5 },
	],
	s41: [
		"这不是模拟，这不是假的，多宇宙就要炸了。这不是假新闻，你才是假新闻。多宇宙将在 3、2、1…… 爆炸！！！！假新闻！！！！你才是假的！！！认清现实吧哈哈哈哈哈哈哈哈。",
		function() { return player.mlt.times.gt(0) },
	],
};