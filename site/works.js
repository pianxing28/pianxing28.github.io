const works = [
  {
    slug:'blade', title:['借刀','Borrowed Blade'], genre:['跨媒介武侠','Transmedia wuxia'],
    role:['导演、小说作者、展览设计','Director, novelist, exhibition designer'],
    lead:['借刀者，竟终为刀俎。','The one who borrows the blade ends up at its mercy.'],
    description:['北宋末年，镖师魏诃丘想在腊月回家。镖局的旧事、官场的纷争和他自己的心魔，却把归途越拖越长。二十五年后，这段往事又在另一个人身上有了回声。','In the last years of the Northern Song, Wei Heqiu wants to be home for the New Year. Old debts at the escort agency, court politics and his own doubts keep him on the road. Twenty-five years later, someone else inherits the consequences.'],
    note:['拍完真人定格影像，我试过把静帧和台词排成一本书。翻起来很像时尚杂志，人物心里在想什么，还是没能写出来。朋友问我，为什么不干脆写一部小说？一个月后，《借刀》有了初稿。','I tried setting the stills and dialogue from our live-action stop-motion shoot into a book. It read like a fashion magazine. The characters’ thoughts were still missing. A friend asked why I didn’t just write a novel. A month later I had a first draft.'],
    extra:['毕业展上，我把六万字的小说、预告片和通缉令摆到一面江湖告示板前。有人驻足看片，有人带走明信片，也有人在告示上贴下自己的留言。','For my graduation show, I brought the 60,000-character novel, trailer and wanted posters together at a public noticeboard. Visitors could leave a note on the board or take a postcard home.'],
    cover:652, video:['预告片','Trailer'], duration:'02:18',
    gallery:[], sections:[]
  },
  {
    slug:'qing',title:['卿','Qing'],genre:['古装短片','Period short'],
    role:['导演、美术指导、剪辑','Director, production designer, editor'],
    lead:['他唤她一声“卿”，她听见的却是君臣之分。','He calls her Qing. She hears a sovereign addressing his subject.'],
    description:['奈何桥上，孟婆拦下了正要饮汤的女将军。她想起春日庭院里的纸鸢，和那个与她一同放风筝的青年。那时她还不知道，他将成为皇帝。','At the bridge to the next life, Meng Po stops a general before she drinks the broth of forgetting. She remembers a kite in a spring courtyard, and the young man who flew it with her. She did not yet know he would be emperor.'],
    note:['“卿”是恋人间的昵称，也是君王对臣子的称呼。他引荐她入军，自以为给了她最大的信任。她却从此很难再像从前那样，与他平等地说一句话。','Qing is a term of endearment and a word an emperor uses for his subjects. He thought recommending her for military service was an act of trust. For her, it meant they could no longer speak as equals.'],
    extra:['从春日庭院到雪夜诀别，我给她留了一根风筝线。直到战场上的最后一刻，她手里仍握着它。','I let a kite string run from the courtyard in spring to the lovers’ farewell in the snow. She still holds it in her last moments on the battlefield.'],
    cover:189,video:['正片节选','Film excerpt'],duration:'01:05',
    gallery:[187,188],sections:[[0,'影片静帧','Film stills']]
  },
  {
    slug:'hills',title:['远山淡影','Where the Hills Fade'],genre:['第一人称纪录片','Personal documentary'],
    role:['导演、剪辑　／　2026　／　18 分钟','Director, editor　/　2026　/　18 min'],
    lead:['老家在永修，家乡在九江。','My family is from Yongxiu. My hometown is Jiujiang.'],
    description:['一次和朋友骑车闲聊，我发现我们对“老家”和“家乡”的理解很不一样。我在九江长大，在深圳生活多年，逢年过节才回母亲长大的永修。等我带着摄影机回到修水边，记忆里的那条河已经认不出来了。','On a scooter ride with friends I realised we meant different things by “home.” I grew up in Jiujiang, spent years in Shenzhen and visited my mother’s village in Yongxiu on holidays. When I returned with a camera, I barely recognised the river.'],
    note:['村里许多人没见过我，却知道我是谁家的孩子。亲人们一说起永修话，我又常常插不上话。剪辑时，我用不同的字幕区分普通话和永修话，也让几段方言没有翻译。','Villagers who had never met me knew whose child I was. Yet when my relatives spoke the Yongxiu dialect I could barely follow them. In the edit I distinguished the two languages through typography and left some exchanges untranslated.'],
    extra:['有人说，一斤稻谷换不来一瓶水。我把农药柜上的矿泉水和长势正好的稻子剪在一起。原本是回来找一条河的，镜头却慢慢转向了留在这里的人。','Someone told me that a jin of rice would not buy a bottle of water. I cut from a bottle on a pesticide cabinet to a field of thriving rice. I had come back to find a river. The film turned towards the people who stayed.'],
    cover:212,video:['正片节选','Film excerpt'],duration:'01:10',
    gallery:[229,234,219,241,249,225],sections:[[0,'江西永修','Yongxiu, Jiangxi']]
  },
  {
    slug:'hamlet',title:['哈姆雷特复仇指南','Hamlet’s Guide to Revenge'],genre:['互动视觉小说','Interactive visual novel'],
    role:['制作人、游戏策划、编剧　／　开发中','Producer, game designer, writer　/　In development'],
    lead:['重来一次，谁来决定他的命运？','On the next playthrough, who gets to decide his fate?'],
    description:['上海的一家民营剧团正在排演《哈姆雷特》。恩师意外坠台后，饰演王子的年轻演员遇见了一个自称哈姆雷特的鬼魂。鬼魂向他许诺三次复仇的机会，条件是签下一份契约。','A theatre company in Shanghai is rehearsing Hamlet. After his mentor falls from the stage, the young actor playing the prince meets a ghost who calls himself Hamlet. The ghost offers three chances at revenge in exchange for a signature.'],
    note:['我把故事写成四个周目。起初，玩家只能看到主角眼前发生的事。重来时，后台的谈话和其他人的过往才逐渐显露。同一句台词，下一次听，可能就有了另一层意思。','I wrote the story in four cycles. At first, players know only what the actor sees. With each return, backstage conversations and other characters’ histories surface. The same line can sound very different the second time.'],
    extra:['到了第三次，主角开始察觉有人在替他做决定。他会做出玩家没有选择的动作。这个分歧，才是我最想让玩家经历的时刻。','In the third cycle the actor begins to sense someone making decisions for him. He can act against the player’s wishes. That moment of disagreement is what I most want players to experience.'],
    cover:271,gallery:Array.from({length:10},(_,i)=>'ham-art-'+i),
    artNames:[['天台','Rooftop'],['后台更衣区','Backstage dressing room'],['出租屋','Rented room'],['公寓楼梯','Apartment stairwell'],['哈姆雷特','Hamlet'],['李雷','Li Lei'],['韩菲菲','Han Feifei'],['雷欧','Lei Ou'],['丁克','Ding Ke'],['闫华','Yan Hua']],sections:[[0,'场景原画','Environment art'],[4,'角色设定','Character designs']]
  },
  {
    slug:'enough',title:['别无所求','Enough'],genre:['实验影像','Experimental film'],
    role:['导演、美术指导、联合剪辑','Director, production designer, co-editor'],
    lead:['毕业多年，他又坐回了那间教室。','Years after graduating, he finds himself back in the classroom.'],
    description:['一名事业有成的毕业生重返母校。一个学弟追着他发问，让他渐渐难以呼吸。眼前的教室变成了白棚、海滩和废墟，他也终于认出那个提问的人。','A successful graduate returns to his old school. As a younger student presses him with questions, he struggles to breathe. The classroom gives way to a white studio, a beach and ruins. At last he recognises his questioner.'],
    note:['我让耳鸣先于画面的变化出现。观众还看着熟悉的校园，声音已经开始偏离现实。那些说不出口的记忆，随后从呼吸、皮肤和动作里一点点浮现。','I let the ringing in his ears arrive before the image changes. The audience is still looking at an ordinary school when the sound begins to slip. Memories he cannot articulate emerge in his breathing, skin and gestures.'],
    extra:['一张飞蛾面具遮住双眼，另一具身体被红线缠绕。镜面把两个人隔开，也把过去和现在留在同一个画面里。','A moth mask covers one pair of eyes. Red thread binds another body. A mirror separates the two figures while holding past and present in the same frame.'],
    cover:700,video:['视觉先导预告','Visual teaser'],duration:'02:36',
    gallery:[702,703,704,705,706,701],sections:[[0,'预告片静帧','Teaser stills']]
  },
  {slug:'faces',title:['天生多面','SHE of Thousand Faces'],genre:['观念摄影','Conceptual photography'],cover:53,gallery:[],
    description:['维纳斯、忒弥斯、塞壬和雅典娜，是同一个人身上可以并存的四种面貌。从蓝光里的水面到红幕前的天平，妆容、道具与光线一起改变她看向镜头的方式。','Venus, Themis, Siren and Athena inhabit a single subject. From water lit in blue to scales against a red curtain, makeup, objects and light change the way she looks into the lens.']},
  {slug:'mix',title:['融妆','Mix Up & Make Up'],genre:['参与式策展','Participatory exhibition'],cover:134,gallery:[137,142,143,151],role:['活动负责人　／　爱秀剧社　／　2024','Project lead　/　UIC Drama Club　/　2024'],
    description:['化妆部的成员各自搭起一处布景，观众走进去，成为画面里的人。在接力化妆区，每个人可以分别选择眼妆、眉妆、修容和唇妆，让几位创作者的风格落在同一张脸上。','Each makeup artist built a set for visitors to step into. At the relay stations, visitors chose their eyes, brows, contour and lips separately, bringing several artists’ styles together on a single face.']},
  {slug:'wedding',title:['死后的婚礼','Wedding of the Departed'],genre:['互动剧定妆照','Theatre portraits'],cover:160,gallery:[158,159]},
  {slug:'rock',title:['剪刀石头布','Rock – Paper – Bullet'],genre:['互动剧海报','Theatre posters'],cover:156,gallery:[153,154,155]},
  {slug:'uncle',title:['救舅大状师','Just-Us for Uncle'],genre:['海报','Poster'],cover:'uncle',gallery:[]}
];
