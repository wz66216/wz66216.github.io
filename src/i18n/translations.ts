export const languages = {
  zh: '中文',
  en: 'English',
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'zh';

export const translations = {
  zh: {
    // Nav (No top-left brand; "写作" -> "最近")
    'nav.home': '首页',
    'nav.blog': '最近',
    'nav.about': '关于',

    // Chess Clock
    'clock.white': '切换为复古旧本',
    'clock.black': '切换为粉笔黑板',
    'clock.aria': '拍击极简棋钟切换复古旧本与粉笔黑板',

    // Hero Dossier Card
    'hero.dossier.name.k': '姓名',
    'hero.dossier.name.v': '王翟 · Wang Zhai',
    'hero.dossier.school.k': '院校',
    'hero.dossier.school.v': '清华大学 · 物理系',
    'hero.dossier.research.k': '研究方向',
    'hero.dossier.research.v': '神经网络量子纠错 · 量子信息 · 神经网络标度率',
    'hero.dossier.base.k': '坐标',
    'hero.dossier.base.v': '杭州 · 30.27°N',
    'hero.cta.primary': '查看全部最近 →',
    'hero.cta.secondary': '关于',

    // Four Pillars (物理 / 量化 / 音乐 / 随笔)
    'pillars.title': '专栏',
    'pillars.en': 'COLUMNS',
    'pillars.unit': '篇',
    'pillars.physics.title': '物理',
    'pillars.physics.desc': '量子力学、路径积分与拓扑纠错，把公式还原成几何直觉。',
    'pillars.quant.title': '量化',
    'pillars.quant.desc': '时间序列结构、统计学习与可复现建模方法备忘。',
    'pillars.music.title': '音乐',
    'pillars.music.desc': '深夜自习循环的钢琴唱片、现场听感与私藏歌单。',
    'pillars.essay.title': '随笔',
    'pillars.essay.desc': '清华园的四季散步、阅读摘记与放慢速度的日常草稿。',

    // Blog / Recent
    'blog.section.title': '最近',
    'blog.section.en': 'RECENT · SCORESHEET',
    'blog.view.all': '全部记录 →',
    'blog.page.title': '最近',
    'blog.page.subtitle': '按物理、量化、音乐与随笔整理的笔记本目录，可直接筛选或检索关键词。',
    'blog.filter.all': '全部',
    'blog.category.physics': '物理',
    'blog.category.quant': '量化',
    'blog.category.music': '音乐',
    'blog.category.essay': '随笔',
    'blog.back': '← 返回最近',
    'blog.toc': '目录',
    'blog.backToTop': '↑ 回到页首',
    'blog.prev': '← 上一篇',
    'blog.next': '下一篇 →',
    'blog.eval.start': '0%',
    'blog.eval.done': '读完 ✓',

    // Pure-Ink Chess Annotation Maturity Notes
    'stage.seedling': '!? 草稿',
    'stage.budding': '∞ 推演中',
    'stage.evergreen': '!! 定稿',

    // Search & Cmd+K
    'search.placeholder': '检索标题、摘要或正文...',
    'search.no.results': '没有找到匹配的记录',
    'search.no.results.hint': '试试换一个关键词或切换专栏。',
    'cmdk.placeholder': '输入标题、专栏或指令（黑板 / 旧本 / EN）...',
    'cmdk.section.nav': '页面与专栏',
    'cmdk.section.posts': '最近记录',
    'cmdk.section.actions': '快捷操作',
    'cmdk.action.theme': '拍棋钟切换复古旧本 / 粉笔黑板',
    'cmdk.action.lang': '切换为 English 版本',
    'cmdk.action.sound': '开关木质拍钟轻敲声',
    'cmdk.action.buddy': '纸上小人：回角落安静看书 / 自由探索',
    'cmdk.empty': '未找到匹配命令',

    // Comments
    'comments.title': '页末留言',

    // About
    'about.page.title': '关于 · 王翟',
    'about.intro':
      '清华大学物理系在读，曾获国际象棋国家二级运动员。这个网站像一本摊开的极密方格草稿本，记录我的物理思考、量化建模笔记、常听的唱片与日常随笔。',
    'about.physics.title': '物理 · Physics',
    'about.physics.desc':
      '在量子力学、量子纠错与计算物理之间打转。习惯把抽象的公式拆解成几何直觉与可复现的小程序，让每一次推导都经得起回头复查。',
    'about.quant.title': '量化 · Quant',
    'about.quant.desc':
      '关注时间序列数据质量、统计学习与风险建模方法。对公开方法论与受控历史回测抱有浓厚兴趣（本站仅分享公开研究思路，不含任何投资建议）。',
    'about.music.title': '音乐 · Music',
    'about.music.desc':
      '深夜推导与写代码的最佳伴侣。常听坂本龙一、Bill Evans、久石让与独立民谣，偶尔也会把循环无数遍的唱片写成短记。',
    'about.essay.title': '随笔 · Essays',
    'about.essay.desc':
      '偏爱纸张、蓝黑钢笔与安静克制的版式；只把国际象棋的棋钟与记谱编号藏在极细微的角落里，希望这里经得起慢慢读。',
    'about.contact.title': '联系与明信片',
    'about.contact.desc':
      '如果你也喜欢物理、量化建模、某张冷门专辑，或只是想打个招呼，欢迎在 GitHub 上找到我。',
    'about.contact.github': 'github.com/wz66216 →',

    // Footer
    'footer.copyright': '© 2026 Wang Zhai',
    'footer.city': '杭州',
    'footer.cmdkHint': '按 ⌘K 检索',
  },
  en: {
    // Nav
    'nav.home': 'Home',
    'nav.blog': 'Recent',
    'nav.about': 'About',

    // Chess Clock
    'clock.white': 'Switch to Vintage Paper',
    'clock.black': 'Switch to Dark Chalkboard',
    'clock.aria': 'Toggle Vintage Paper and Dark Chalkboard via chess clock',

    // Hero Dossier Card
    'hero.dossier.name.k': 'NAME',
    'hero.dossier.name.v': 'Wang Zhai · 王翟',
    'hero.dossier.school.k': 'SCHOOL',
    'hero.dossier.school.v': 'Tsinghua University · Physics',
    'hero.dossier.research.k': 'RESEARCH',
    'hero.dossier.research.v': 'Neural QEC · Quantum Info · Neural Scaling Laws',
    'hero.dossier.base.k': 'BASE',
    'hero.dossier.base.v': 'Hangzhou · 30.27°N',
    'hero.cta.primary': 'Browse recent →',
    'hero.cta.secondary': 'About',

    // Four Pillars
    'pillars.title': 'Columns',
    'pillars.en': 'INDEX',
    'pillars.unit': 'notes',
    'pillars.physics.title': 'Physics',
    'pillars.physics.desc': 'Quantum mechanics, path integrals, and QEC worked out visually.',
    'pillars.quant.title': 'Quant',
    'pillars.quant.desc': 'Time-series structure, statistical learning, and reproducible methods.',
    'pillars.music.title': 'Music',
    'pillars.music.desc': 'Late-night piano records, live recordings, and quiet liner notes.',
    'pillars.essay.title': 'Essays',
    'pillars.essay.desc': 'Seasons around Tsinghua, reading excerpts, and margin thoughts.',

    // Blog / Recent
    'blog.section.title': 'Recent',
    'blog.section.en': 'SCORESHEET',
    'blog.view.all': 'All notes →',
    'blog.page.title': 'Recent',
    'blog.page.subtitle': 'Notebook index across physics, quant, music, and essays with instant filtering.',
    'blog.filter.all': 'All',
    'blog.category.physics': 'Physics',
    'blog.category.quant': 'Quant',
    'blog.category.music': 'Music',
    'blog.category.essay': 'Essays',
    'blog.back': '← Back to recent',
    'blog.toc': 'Contents',
    'blog.backToTop': '↑ Back to top',
    'blog.prev': '← Previous',
    'blog.next': 'Next →',
    'blog.eval.start': '0%',
    'blog.eval.done': 'Done ✓',

    // Pure-Ink Chess Annotation Maturity Notes
    'stage.seedling': '!? Draft',
    'stage.budding': '∞ Growing',
    'stage.evergreen': '!! Polished',

    // Search & Cmd+K
    'search.placeholder': 'Filter by title, excerpt, or text...',
    'search.no.results': 'No matching notes found',
    'search.no.results.hint': 'Try another keyword or quarter.',
    'cmdk.placeholder': 'Type a note, quarter, or command (Chalkboard / 中文)...',
    'cmdk.section.nav': 'Pages & Quarters',
    'cmdk.section.posts': 'Recent Notes',
    'cmdk.section.actions': 'Actions',
    'cmdk.action.theme': 'Press Chess Clock (Vintage Paper / Chalkboard)',
    'cmdk.action.lang': 'Switch to Chinese (中文)',
    'cmdk.action.sound': 'Toggle Wood-Click Sound',
    'cmdk.action.buddy': 'Paper Buddy: Quiet Corner / Free Roam',
    'cmdk.empty': 'No matching command',

    // Comments
    'comments.title': 'Margin Replies',

    // About
    'about.page.title': 'About · Wang Zhai',
    'about.intro':
      'A physics student at Tsinghua University (and a former National Level 2 chess player). This site is an open dense-grid notebook for physics derivations, quantitative modeling notes, records, and essays.',
    'about.physics.title': 'Physics',
    'about.physics.desc':
      'Exploring quantum mechanics, quantum error correction, and computational physics — translating dense equations into geometric intuition and reproducible experiments.',
    'about.quant.title': 'Quant',
    'about.quant.desc':
      'Interested in time-series data quality, statistical learning, and reproducible risk modeling (strictly educational & methodological — never financial advice).',
    'about.music.title': 'Music',
    'about.music.desc':
      'Essential fuel for late-night derivations. Frequently spinning Ryuichi Sakamoto, Bill Evans, Joe Hisaishi, and indie folk.',
    'about.essay.title': 'Essays',
    'about.essay.desc':
      'Fond of vintage graph paper, blue-black ink, and quiet typography — keeping only the faintest nod to chess clocks and scoresheet numbers.',
    'about.contact.title': 'Say Hello',
    'about.contact.desc':
      'If you enjoy physics, quant modeling, a favorite album, or quiet web craft, feel free to say hello on GitHub.',
    'about.contact.github': 'github.com/wz66216 →',

    // Footer
    'footer.copyright': '© 2026 Wang Zhai',
    'footer.city': 'Hangzhou',
    'footer.cmdkHint': '⌘K to search',
  },
} as const;

export type TranslationKey = keyof typeof translations.zh;
