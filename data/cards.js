window.OPTICS_CARDS = [
  {
    "id": "c1",
    "ch": 1,
    "title": "折射、波长与颜色",
    "formula": "$n=\\frac{c}{v},\\quad \\lambda_n=\\frac{\\lambda_0}{n}$",
    "use": "先问“波长变了吗、频率变了吗”。进入介质：波长变短、频率不变；颜色看频率。",
    "pitfall": "2023 Q1 的 700nm 红光入水后波长为 526nm，但仍是红色，不是绿色。",
    "hot": 1
  },
  {
    "id": "c2",
    "ch": 1,
    "title": "Snell、全反射、Brewster",
    "formula": "$n_1\\sin\\theta_1=n_2\\sin\\theta_2,\\quad \\sin\\theta_c=\\frac{n_2}{n_1},\\quad \\tan i_B=\\frac{n_2}{n_1}$",
    "use": "求折射/全反射/布儒斯特角；反射光为线偏振时，入射角 = Brewster 角。",
    "pitfall": "全反射只在光从光密到光疏时；$n_1>n_2$。",
    "hot": 1
  },
  {
    "id": "c3",
    "ch": 1,
    "title": "薄透镜、厚透镜与放大率",
    "formula": "$\\frac1f=(n-1)(\\frac1{R_1}-\\frac1{R_2}),\\quad \\frac1s+\\frac1{s'}=\\frac1f,\\quad m=-\\frac{s'}{s}$",
    "use": "水球/透镜组：逐面或逐透镜成像；先定物距符号，再算像距；介质中焦距会变。",
    "pitfall": "物距、像距正负号；水球里 $n=1.33$ 不能当空气；双透镜要接力。",
    "hot": 1
  },
  {
    "id": "c4",
    "ch": 2,
    "title": "双光束干涉、可见度、相干长度",
    "formula": "$I=I_1+I_2+2\\sqrt{I_1I_2}\\cos\\delta,\\quad V=\\frac{2\\sqrt{I_1I_2}}{I_1+I_2},\\quad L_c\\approx\\frac{\\lambda^2}{\\Delta\\lambda}$",
    "use": "先写光程差 $Delta$ 和相位 $delta=2πΔ/λ$；可见度看振幅比和相干性；时间相干看 $Deltaλ$。",
    "pitfall": "可见度为 0 不等于“没有光”；可能是偏振正交/相干性差/振幅不匹配。",
    "hot": 1
  },
  {
    "id": "c5",
    "ch": 3,
    "title": "薄膜、等厚、半波损失",
    "formula": "$\\Delta=2nd\\cos r$",
    "use": "先数“反射了几次、有没有半波损失”，再写极大/极小；等厚条纹同一条 = 相同膜厚。",
    "pitfall": "半波损失最容易漏：反射从光疏到光密（n 增大）有 $λ/2$ 额外相位；要先判断。",
    "hot": 1
  },
  {
    "id": "c6",
    "ch": 3,
    "title": "迈克尔逊干涉仪",
    "formula": "$2d\\cos i=m\\lambda,\\quad \\Delta m=\\frac{2\\Delta d}{\\lambda}$",
    "use": "移动镜 $\\Delta d$ 看条纹吞吐：$\\Delta d=λ/2$ 对应一条；等倾条纹是同心圆环；测波长/相干长度。",
    "pitfall": "镜移 $d$ 对应光程变 $2d$；圆环“中心冒出/吞入”方向别搞反。",
    "hot": 1
  },
  {
    "id": "c7",
    "ch": 3,
    "title": "牛顿环",
    "formula": "$r_k^2=kR\\lambda\\ (\\text{暗环}),\\quad r_k^2=(k-\\tfrac12)R\\lambda\\ (\\text{亮环})$",
    "use": "空气膜等厚干涉；中心暗；用半径平方差求 $R$ 或 $λ$。",
    "pitfall": "暗环公式从中心 k=0 起；亮环是“半整数”；别把透射/反射条件混。",
    "hot": 0
  },
  {
    "id": "c8",
    "ch": 3,
    "title": "法布里-珀罗",
    "formula": "$2nh\\cos i=m\\lambda$",
    "use": "多光束高反射；分辨本领 $R=mN$；自由光谱范围/细度看题目；注意腔内介质 $h$。",
    "pitfall": "$N$ 是参与干涉的光束数/反射次数；$R$ 与反射率率符号易混。",
    "hot": 0
  },
  {
    "id": "c9",
    "ch": 4,
    "title": "单缝衍射",
    "formula": "$a\\sin\\theta=m\\lambda\\ (m=\\pm1,\\pm2,\\cdots),\\quad I=I_0\\left(\\frac{\\sin\\alpha}{\\alpha}\\right)^2,\\ \\alpha=\\frac{\\pi a\\sin\\theta}{\\lambda}$",
    "use": "暗纹条件；中央亮纹宽度 $2λ/a$；缝平移不改变条纹位置（透镜焦面）。",
    "pitfall": "单缝是极小 $a\\sinθ=mλ$；双缝是极大 $d\\sinθ=mλ$；不要混。",
    "hot": 1
  },
  {
    "id": "c10",
    "ch": 4,
    "title": "光栅、分辨本领",
    "formula": "$d(\\sin\\theta\\pm\\sin\\theta_0)=m\\lambda,\\quad R=\\frac{\\lambda}{\\Delta\\lambda}=mN,\\quad \\theta_R=1.22\\frac{\\lambda}{D}$",
    "use": "先算 $d=1/N_0$（刻线密度）；缺级看 $d/a$；分辨看 $R=mN$ 或圆孔 $1.22λ/D$。",
    "pitfall": "刻线密度是 “线/mm”，$d$ 要换算成 mm/线；分辨本领 $mN$ 不是 $mN$ 条缝的“线数”。",
    "hot": 1
  },
  {
    "id": "c11",
    "ch": 4,
    "title": "菲涅尔波带片/半波带",
    "formula": "$r_k^2=k\\lambda f,\\quad N=\\frac{\\rho^2}{\\lambda L}$",
    "use": "轴上半波带数 $N$ 为奇/偶决定轴上明暗；圆孔/圆屏/波带片都用“半波带数”看。",
    "pitfall": "“$N$ 个带”不是“$N$ 个波”；奇偶、透明/遮挡、轴心/轴外要分清。",
    "hot": 1
  },
  {
    "id": "c12",
    "ch": 5,
    "title": "起偏/检偏、马吕斯",
    "formula": "$I=\\frac{I_0}{2}\\ (\\text{自然光过起偏器}),\\quad I=I_0\\cos^2\\theta$",
    "use": "自然光先过起偏器变线偏振，强度减半；再过检偏器用 $\\cos^2θ$；偏振片组合逐级乘。",
    "pitfall": "自然光不是 $I_0$ 直接进 $\\cos^2$；每过一个偏振片都要重新算。",
    "hot": 1
  },
  {
    "id": "c13",
    "ch": 5,
    "title": "波片、半波/四分之一波",
    "formula": "$\\delta=\\frac{2\\pi(n_e-n_o)d}{\\lambda}$",
    "use": "$δ=π/2$ 四分之一波：线偏振（45°）→ 圆；$δ=π$ 半波：线偏振转过 $2θ$，左/右旋互换。",
    "pitfall": "波片是相位延迟，不是偏振片；左旋/右旋看相位差符号与传播方向。",
    "hot": 1
  },
  {
    "id": "c14",
    "ch": 5,
    "title": "双折射与偏振干涉",
    "formula": "$\\Delta n=|n_e-n_o|,\\quad \\Delta\\phi=\\frac{2\\pi\\Delta n\\,d}{\\lambda}$",
    "use": "晶体中 o/e 光；主截面/光轴；e 光遵守/不遵守 Snell 视晶体正负；检偏后看 $\\Deltaφ$ 定明暗。",
    "pitfall": "正/负晶体、e 光方向、光轴与偏振方向；2023 Q3 的 e 光判断要画图。",
    "hot": 0
  },
  {
    "id": "c15",
    "ch": 6,
    "title": "散射：瑞利 vs 米氏",
    "formula": "$I_{\\text{Rayleigh}}\\propto\\frac1{\\lambda^4}$",
    "use": "小颗粒（空气分子）→ 瑞利：蓝光散射强，天空蓝、夕阳红；大颗粒（云/雾/水滴）→ 米氏：各波长近似均匀，白。",
    "pitfall": "白云/白雾是米氏；青烟/天空/夕阳是瑞利；不要把“白”也归到 $1/λ^4$。",
    "hot": 1
  },
  {
    "id": "c16",
    "ch": 7,
    "title": "黑体辐射：Wien + Stefan",
    "formula": "$\\lambda_m T=b,\\quad M=\\sigma T^4$",
    "use": "峰值波长→温度；总辐射本领正比 $T^4$；两条一除，$b$、$σ$ 都消掉。",
    "pitfall": "温度要用 K，不是 ℃；峰值波长与总功率是不同公式。",
    "hot": 1
  },
  {
    "id": "c17",
    "ch": 7,
    "title": "光电效应、光子",
    "formula": "$h\\nu=W+eV_s,\\quad p=\\frac{h}{\\lambda},\\quad E=\\frac{hc}{\\lambda}$",
    "use": "先算光子能量 $hc/λ$；$W$ 是逸出功；截止电压；用两种波长/两个动能列方程。",
    "pitfall": "波长变 2 倍，能量变一半，不是 2 倍；$hν$ 看频率。",
    "hot": 1
  },
  {
    "id": "c18",
    "ch": 7,
    "title": "吸收、激光、旋光",
    "formula": "$I=I_0e^{-\\alpha d},\\quad \\alpha=\\rho d$",
    "use": "吸收：厚度 $d$→$4d$，强度按指数变为 $(1/2)^4$；激光三要素：泵浦源/激活介质/谐振腔；粒子数反转。",
    "pitfall": "“衰减一半”不是线性减半；旋光角 $α$ 与浓度/厚度；激光不能靠二能级实现粒子数反转。",
    "hot": 0
  }
];
