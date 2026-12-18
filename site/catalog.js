const games = [
 ['outrun','OUTRUN','OUTRUN','3D 潜行解谜','3D stealth puzzle','切换监控机位，拼出一条撤离路线。','Switch cameras to piece together an escape route.','outrun-scene','outrun-map'],
 ['canary','CANARY','CANARY','西部潜行动作','Western stealth action','利用视线死角接近目标。暴露后，潜行转入一场短促的对决。','Use blind spots to approach a target. Detection turns the encounter into a brief duel.','canary-stealth','canary-duel'],
 ['twins','光暗双生','Light × Dark','本地双人合作','Local co-op','光与暗各有攻防。两人之间的距离、能量和复活时机决定战斗的节奏。','Light and dark have different strengths. Distance, energy and revivals set the rhythm of a shared battle.','twins-combat','twins-barrage','light-dark-twins-win.zip'],
 ['limitless','界','Limitless','物理解谜','Physics puzzle','在有限与无限之间切换，改变自己与重力、碰撞和关卡边界的关系。','Switch between two states to change how gravity, collisions and boundaries affect you.','limitless-level','limitless-laser','limitless-win.zip'],
 ['nightshift','夜班','Night Shift','叙事解谜','Narrative puzzle','在办公室和博物馆展开调查。每条线索都会改变后续的对话和可探索的地点。','Investigate an office and a museum. Each clue changes the conversations and locations that follow.','nightshift-office','nightshift-museum','nightshift-demo-win.zip'],
 ['wok','冒泡的锅','Bubbling Wok','卡牌桌游','Tabletop game','每次加料，都是一次糊锅的试探。读牌、转移风险，也要知道何时收手。','Each ingredient raises the stakes. Read the table, pass on the risk and know when to stop.','wok-cover','wok-cards'],
 ['vr','VR 博物馆','VR Museum','虚拟现实导览','VR exhibition','走进虚拟展厅，向 AI 数字导览员提问。导览员会根据对话介绍展品，引导你继续探索。','Ask the AI guide about the exhibits and let the conversation shape your route through the virtual museum.','vr-entry','vr-guide']
].map(([slug,cn,eng,kind,type,zh,english,cover,second,download])=>({
 slug,title:[cn,eng],genre:[kind,type],description:[zh,english],cover,
 gallery:slug==='vr'?[second,'vr-museum-scene']:[second],download
}))
works.push(...games)
const fullGameDescriptions={
 outrun:[
  '万圣节之夜，一名中学生闯入废弃的街机厅，意外揭开了一场隐藏在当地的阴谋。玩家身处监控室，通过遍布建筑的固定摄像头观察同伴的行动、辨认空间结构、寻找逃生路线，并协助同伴躲避未知的威胁。游戏将角色行动与玩家视角分离，以有限的视觉信息构建空间迷宫，融合潜行、追逐、密室逃脱与多结局叙事。',
  "On Halloween night, a middle school student ventures into an abandoned arcade and inadvertently uncovers a local conspiracy. From a surveillance room, the player must navigate a network of fixed security cameras, piece together the building's layout, and guide their companion away from lurking threats. By separating the player's perspective from the character's movement, OUTRUN turns restricted visibility into a spatial puzzle, combining stealth, pursuit and escape-room mechanics with a branching narrative."
 ],
 canary:[
  'CANARY 是一款以美国西部文化为背景的潜行射击游戏。木屋、酒馆、通缉令与漫天沙尘构成了游戏的西部世界。玩家需要在不同场景中观察敌人的行动，利用环境寻找接近目标的路线，并在隐秘行动与快枪交锋之间作出选择。游戏结合敌人感知、警戒机制、潜行暗杀与快速射击，在谨慎布局和瞬间决断之间建立鲜明的节奏反差。',
  'Set against the rugged backdrop of the American West, CANARY is a stealth-action game that captures the tension between calculated silence and sudden gunfire. Across environments shaped by frontier architecture, wanted posters and dusty landscapes, players observe enemy patrols, identify opportunities for infiltration and decide when to draw their weapons. Enemy awareness, stealth takedowns and quick-draw combat bring together two contrasting rhythms of play: patience and decisive action.'
 ],
 twins:[
  '《光暗双生》是一款围绕光与暗两种力量展开的双人合作动作 Roguelike 游戏。两名玩家分别操控拥有不同能量属性的角色，在不断涌现的敌群与密集弹幕中并肩作战。通过能量管理、弹幕吸收与反射、相互复活以及局内升级，玩家不仅需要应对战场上的威胁，也必须时刻关注同伴的状态。光与暗既是两种相异的力量，也是彼此生存的条件。',
  "LIGHT × DARK is a local co-op action roguelike built around two opposing yet interdependent forces. Controlling characters associated with light and darkness, two players battle waves of enemies through energy management, projectile absorption and reflection, mutual revival and upgrades acquired throughout each run. Survival depends not only on individual combat skills but also on positioning, timing and awareness of one's partner. Light and darkness are distinct powers, yet neither can stand alone."
 ],
 limitless:[
  '《界》是一款以宇宙引力与物理法则为核心的二维关卡解谜游戏。玩家能够在“有限”与“无限”两种形态之间切换：有限形态受到重力、墙体与激光的约束，而无限形态则能够穿越障碍、摆脱引力。通过行星、陨石带、弹板与传送带构成的复杂空间，玩家必须在遵循规则与打破规则之间寻找通往终点的路径。游戏于 Global Game Jam 2024 期间开发。',
  'Developed during Global Game Jam 2024, LIMITLESS is a 2D physics-based puzzle platformer in which players alternate between two states of existence: Limited and Unlimited. While the Limited state is subject to gravity, solid barriers and lethal lasers, the Unlimited state can pass through obstacles and escape gravitational forces. Navigating planets, asteroid belts, trampolines and conveyor belts requires players to reconsider the physical laws that govern their movement. Progress depends on knowing when to obey the rules and when to transcend them.'
 ],
 nightshift:[
  '《夜班》是一款结合文字叙事与场景探索的解谜冒险游戏。玩家在办公室、恐龙展厅等空间中展开调查，通过观察环境、收集道具、角色对话与骰子检定逐步获取信息。游戏将传统点击式解谜与角色扮演游戏中的检定机制相结合，使调查进程同时受到玩家的推理、选择与概率影响。故事并非仅由文字讲述，而是在一次次探索与交互中逐渐显露。',
  "NIGHT SHIFT is a narrative-driven puzzle adventure that combines environmental exploration with text-based storytelling. Players investigate spaces ranging from an office to a dinosaur exhibition hall, uncovering information through dialogue choices, interactive objects, inventory items and dice checks. By introducing tabletop-inspired probability mechanics into point-and-click gameplay, NIGHT SHIFT allows deduction, decision-making and chance to shape the course of an investigation. The story gradually emerges through the player's interactions with the world."
 ],
 wok:[
  '一口锅，几张泡泡牌，一群各怀心思的厨师。\n\n《冒泡的锅》是一款以烹饪为主题的多人策略卡牌桌游，创作于 Global Game Jam 2025。玩家轮流向锅中投入泡泡牌，结合角色技能与不同锅具的特性推进菜品制作。然而，恰到好处的火候能够带来收益，过量的泡泡却可能使整道菜糊掉。隐藏信息、特殊卡牌与相互干扰的机制，让一场看似简单的烹饪比赛变成关于判断、时机、欺骗与风险控制的博弈。',
  'One wok, a handful of bubble cards, and a kitchen full of ulterior motives.\n\nCreated during Global Game Jam 2025, BUBBLING WOK is a competitive tabletop card game themed around the chaos of cooking. Players take turns adding bubble cards to a shared wok, using character abilities and cookware effects to complete dishes and earn points. The right amount of bubbles produces a successful dish; too many can ruin it entirely. Hidden information, special cards and opportunities for sabotage turn an ordinary cooking competition into a playful contest of bluffing, timing and calculated risk.'
 ],
 vr:[
  'VR 博物馆是一项融合虚拟现实、文化展陈与人工智能导览的沉浸式交互项目。参观者可以进入虚拟展厅，自由探索青花瓷、壁画及其他文化器物，并通过展柜中的交互节点获取相关信息。AI 数字人讲解员作为参观者与展品之间的交互媒介，将传统博物馆的单向信息展示转化为更加自主、具有互动性的参观体验。项目基于 Unreal Engine 5.5 开发，目前仍处于开发阶段。',
  'VR MUSEUM is an immersive exhibition project that brings together virtual reality, cultural heritage and AI-assisted interpretation. Visitors can freely explore virtual galleries featuring blue-and-white porcelain, murals and other cultural artefacts, accessing information through interactive exhibition displays. An AI-powered virtual guide acts as an intermediary between visitors and the collection, transforming conventional museum interpretation into a more exploratory and interactive experience. Developed in Unreal Engine 5.5, the project is currently in development.'
 ]
}
for(const game of games)game.description=fullGameDescriptions[game.slug]||game.description
const categories = [
 {id:'films',name:['影视作品','Films'],items:['blade','qing','hills','enough']},
 {id:'games',name:['游戏设计','Games'],items:['hamlet',...games.map(w=>w.slug)]},
 {id:'archive',name:['拾遗','Archive'],items:['faces','mix','wedding','rock','uncle']}
]
const categoryFor = w=>categories.find(group=>group.items.includes(w.slug))
const findWork = slug=>works.find(w=>w.slug===slug)
const catalog=categories.flatMap(group=>group.items.map(findWork))
const publications={
 blade:[['blade',19,'影像与人物设计','Visual development']],
 qing:[['qing',12,'人物与场景','Characters and sets']],
 hills:[['hills',8,'纪录片创作阐释','Documentary essay']],
 enough:[['enough',8,'视觉概念与分镜','Concept and storyboard',[1,2,3,4,5,7,8,9]]],
 faces:[['faces',13,'摄影与妆造','Photography and styling']],
 outrun:[['outrun',7,'游戏设计与开发','Game design and production']],
 nightshift:[['nightshift',5,'游戏美术','Game art']],
 limitless:[['limitless',8,'美术与机制','Art and mechanics']],
 wok:[['wok',5,'卡牌美术','Card art'],['wok-rules',1,'桌游规则','Rulebook']]
}
const films={
 blade:[['blade','预告片','Trailer','02:18'],['blade-voice','台词先导','Dialogue teaser','01:59']],
 enough:[['enough-full','正片','Full film','10:13'],['enough','视觉先导','Visual teaser','02:36']],
 hills:[['hills-full','正片','Full film','18:09']],
 qing:[['qing-full','正片','Full film','06:55']],
 outrun:[['outrun','实机演示','Gameplay','01:08']],
 canary:[['canary','实机演示','Gameplay','03:01']]
}
// Keys match the local filenames in films. Missing entries keep local playback.
const youtubeVideos=Object.freeze({
 blade:'https://youtu.be/Mt4NtD6YkCQ',
 'blade-voice':'https://youtu.be/oSwuKdcDIKk',
 'qing-full':'https://youtu.be/rtib-W1zpxs',
 'hills-full':'https://youtu.be/hYZj8zwMfmU',
 'enough-full':'https://youtu.be/7THZoknafH8',
 enough:'https://youtu.be/B0wNVxU3Lxo'
})
const filmUrl=(slug,index=0)=>youtubeVideos[films[slug]?.[index]?.[0]]
for(const w of works){
 const film=films[w.slug]?.[0]
 if(film){ w.video=film.slice(1,3);w.duration=film[3] }
}
