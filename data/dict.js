window.DICT_KINDS = {"concept":"概念","formula":"公式","model":"模型","condition":"条件","quantity":"物理量","math":"数学","method":"方法","pitfall":"易错","figure":"图解","experiment":"实验","exam":"真题","derivation":"推导"};
window.DICT_CHAPTERS = [{"id":0,"name":"通用/数学"},{"id":1,"name":"几何光学"},{"id":2,"name":"波动光学基础"},{"id":3,"name":"干涉"},{"id":4,"name":"衍射"},{"id":5,"name":"偏振"},{"id":6,"name":"散射"},{"id":7,"name":"量子性"},{"id":8,"name":"傅里叶/4f"}];
window.DICT = [
  {
    "id": "g_fermat",
    "ch": 1,
    "kind": "concept",
    "title": "费马原理",
    "plain": "光在两点间实际走的光程取极值；反射/折射定律都从它来。",
    "hot": 3,
    "en": "Fermat principle",
    "aliases": "费马原理,Fermat,光程极值",
    "formula": "$\\delta\\int_A^B n\\,ds=0$",
    "why": "把光程写成路径的函数，对路径变分为零；在平面界面上就得到 Snell。",
    "pitfall": "“极值”不是“最短”那么简单：可能是极大/极小/驻值；全反射时没有实数折射解。",
    "related": [
      "g_snell",
      "der_fermat"
    ],
    "tags": [
      "几何",
      "光程"
    ],
    "source": "教材/复习指导"
  },
  {
    "id": "g_snell",
    "ch": 1,
    "kind": "formula",
    "title": "Snell 折射定律",
    "plain": "入射角和折射角满足 n1 sinθ1 = n2 sinθ2；界面两侧频率不变、波长改变。",
    "hot": 4,
    "en": "Snell law",
    "aliases": "折射定律,斯涅尔,Snell",
    "formula": "$n_1\\sin\\theta_1=n_2\\sin\\theta_2$",
    "conditions": "两种各向同性介质、界面为平面；入射角从法线量起。",
    "why": "费马原理的驻值条件；也可由波前连续/相位匹配得到。",
    "example": "2023 Q1：700nm 红光入水 n=1.33 → 水中 526nm，但颜色仍是红（看频率）。",
    "pitfall": "不要把角度写成与界面夹角；介质中波长 λn=λ0/n，不是频率变。",
    "years": [
      "2023"
    ],
    "related": [
      "g_fermat",
      "g_tir"
    ],
    "fig": "figs/fig3-prism.png",
    "tags": [
      "折射",
      "几何"
    ]
  },
  {
    "id": "g_tir",
    "ch": 1,
    "kind": "formula",
    "title": "全反射与临界角",
    "plain": "光从光密到光疏，入射角大于临界角时没有折射光。",
    "hot": 3,
    "formula": "$\\sin\\theta_c=\\frac{n_2}{n_1}\\quad(n_1>n_2)$",
    "conditions": "n1>n2，光从光密射向光疏；θ1>θc。",
    "why": "Snell 给出 sinθ2>1；没有实数 θ2，能量全反射；界面外有倏逝波。",
    "example": "2021 Q7：布儒斯特角求 n 后，再用临界角。",
    "pitfall": "只有光密→光疏才可能；临界角从法线量。",
    "years": [
      "2021"
    ],
    "related": [
      "g_snell",
      "p_brewster"
    ],
    "tags": [
      "全反射",
      "几何"
    ]
  },
  {
    "id": "g_lens",
    "ch": 1,
    "kind": "formula",
    "title": "薄透镜成像（高斯公式）",
    "plain": "薄透镜把物距/像距按 1/s+1/s’=1/f 联系；m=-s’/s。",
    "hot": 5,
    "formula": "$\\frac1s+\\frac1{s'}=\\frac1f,\\qquad m=-\\frac{s'}{s}$",
    "conditions": "傍轴、薄透镜、物/像在同侧介质相同或按同一符号约定。",
    "why": "球面折射逐面相加；薄透镜把两次折射合并成一次“焦距”。",
    "example": "2025 Q7 凸面镜：f=-0.70m；s=15m → s’=-0.669m，镜后虚像。",
    "pitfall": "物距/像距正负号、实像/虚像、倒立/正立要先文字判断；f 在介质中会变。",
    "years": [
      "2021",
      "2022",
      "2023",
      "2024",
      "2025"
    ],
    "related": [
      "g_medium",
      "g_group",
      "g_sign"
    ],
    "fig": "figs/fig13-imaging.png",
    "tags": [
      "成像",
      "高斯"
    ],
    "lab": "lens"
  },
  {
    "id": "g_medium",
    "ch": 1,
    "kind": "formula",
    "title": "介质中的透镜焦距",
    "plain": "透镜放入水中焦距改变；用制镜者公式按两侧介质算。",
    "hot": 4,
    "formula": "$\\frac{n'}{f}=\\frac{n_L-n}{R_1}+\\frac{n'-n_L}{R_2}$",
    "conditions": "薄透镜、傍轴；n、n’ 是物方/像方介质，nL 是透镜材料。",
    "why": "两个球面折射率差都变了；空气中 n=n’=1 才退化为 (nL-1)(1/R1-1/R2)。",
    "example": "2023 Q13：焦距 5cm 的透镜放入水中，先算水中焦距再逐面成像。",
    "pitfall": "空气焦距不能直接搬到水里；不要只改 λ。",
    "years": [
      "2023"
    ],
    "related": [
      "g_lens",
      "g_group"
    ],
    "tags": [
      "介质",
      "焦距"
    ],
    "lab": "lens"
  },
  {
    "id": "g_group",
    "ch": 1,
    "kind": "model",
    "title": "水球/双凹透镜级联",
    "plain": "2021 Q11：两个 f≈-30cm 的凹透镜；s1=15→s1’=-10；s2=20→s2’=-12；m=0.4；正立虚像。",
    "hot": 5,
    "conditions": "薄透镜近似；空气泡半径/水球半径按题；考虑间隔 2r。",
    "why": "水球外表面/空气泡内表面都在改变波前；每个界面相当于一个薄透镜。",
    "example": "2021 Q11 / 2022 Q11 / 2025 Q14。",
    "pitfall": "两个凹透镜的 f 不要直接当正；第二透镜物距要按间隔算；m 的负号。",
    "years": [
      "2021",
      "2022",
      "2023",
      "2024",
      "2025"
    ],
    "related": [
      "g_lens",
      "g_medium"
    ],
    "fig": "figs/fig13-imaging.png",
    "tags": [
      "水球",
      "双透镜"
    ],
    "lab": "lens"
  },
  {
    "id": "g_mirror",
    "ch": 1,
    "kind": "formula",
    "title": "球面镜成像",
    "plain": "1/s+1/s’=2/R；凹镜 f=R/2>0，凸镜 f=-R/2<0。",
    "hot": 4,
    "formula": "$\\frac1s+\\frac1{s'}=\\frac2R$",
    "conditions": "傍轴；R 的符号按约定（凹正、凸负）。",
    "why": "反射遵循反射定律；球面镜是反射成像，不是折射。",
    "example": "2025 Q7：凸面镜 R=1.40m，f=-0.70m；s=15m → 像在镜后 0.67m。",
    "pitfall": "凸面镜的 f 是负的；像距为负表示镜后虚像。",
    "years": [
      "2025"
    ],
    "related": [
      "g_lens"
    ],
    "tags": [
      "球面镜",
      "反射"
    ]
  },
  {
    "id": "g_prism",
    "ch": 1,
    "kind": "model",
    "title": "楔形棱镜/薄棱镜偏向",
    "plain": "薄棱镜把光偏向 δ=(n-1)α，方向朝薄端；斜入射时只是整体转一个基准角。",
    "hot": 3,
    "formula": "$\\delta=(n-1)\\alpha$",
    "conditions": "傍轴、薄棱镜；α 为楔角，n 为相对空气折射率。",
    "why": "厚度 d(x)=d0+αx 产生线性相位；偏向角与入射角无关（傍轴）。",
    "example": "作业第 5 组：薄透镜相位、楔形棱镜、斜入射横向放大率。",
    "pitfall": "大角度需用严格折射公式；方向朝薄端，不是厚端。",
    "related": [
      "g_lens",
      "f_lens"
    ],
    "fig": "figs/fig3-prism.png",
    "tags": [
      "棱镜",
      "相位"
    ]
  },
  {
    "id": "g_sign",
    "ch": 1,
    "kind": "condition",
    "title": "符号约定与虚实判断",
    "plain": "先写“物在左、像在右/左”，再按同一符号约定；最后判断实/虚、正/倒。",
    "hot": 4,
    "conditions": "题目通常给“实正虚负”或“物距/像距同号”；不同教材可能符号不同。",
    "why": "符号约定不同，但物理结果一致；混用会差一个负号。",
    "pitfall": "凸透镜成虚像、凹面镜成虚像、双透镜接力是三个高频错点。",
    "related": [
      "g_lens",
      "g_mirror",
      "g_method"
    ],
    "tags": [
      "符号",
      "几何"
    ]
  },
  {
    "id": "g_method",
    "ch": 1,
    "kind": "method",
    "title": "几何成像解题步骤",
    "plain": "看到“水球/透镜组/镜子”：画光轴→标物/像→逐个成像→判断虚实正倒。",
    "hot": 4,
    "conditions": "薄透镜/傍轴；忽略厚度或按题目给间隔。",
    "why": "成像系统是串联的：前一个像 = 后一个物。",
    "pitfall": "第二透镜物距不是第一透镜物距；m总=m1m2；别漏间隔。",
    "related": [
      "g_lens",
      "g_group",
      "me_steps"
    ],
    "tags": [
      "方法",
      "几何"
    ]
  },
  {
    "id": "w_complex",
    "ch": 2,
    "kind": "concept",
    "title": "复振幅与光强",
    "plain": "用复数 ~E 表示振幅和相位；光强 I ∝ |~E|²；相干叠加先加复振幅。",
    "hot": 4,
    "en": "complex amplitude",
    "aliases": "复振幅,complex amplitude,相量",
    "formula": "$E=E_0e^{i(kz-\\omega t)},\\quad I\\propto|\\tilde E|^2$",
    "why": "相位差决定干涉项；取模平方得到 I=I1+I2+2√I1I2 cosδ。",
    "example": "2023 Q7 可见度：振幅比 1:2 → Vmax=0.8；强度比 1:2 → 0.943。",
    "pitfall": "相干光不能先加强度；相位差用光程差 × 2π/λ。",
    "related": [
      "w_phase",
      "w_vis"
    ],
    "tags": [
      "复振幅",
      "相干"
    ]
  },
  {
    "id": "w_phase",
    "ch": 2,
    "kind": "formula",
    "title": "相位差与光程差",
    "plain": "相位差 δ=2πΔ/λ；走过介质 n 的光程是 nr。",
    "hot": 4,
    "formula": "$\\delta=\\frac{2\\pi}{\\lambda}\\Delta$",
    "conditions": "同一波长、同一频率；Δ 是光程差。",
    "why": "波前每走 λ 相位变 2π；介质中 λn=λ0/n，光程 n r 已把介质效应算进去。",
    "example": "薄膜/双缝/迈克尔逊都先写 Δ 再乘 2π/λ。",
    "pitfall": "不要把几何路程当光程；介质中不要再用真空 λ 算相位。",
    "related": [
      "w_complex",
      "i_half"
    ],
    "tags": [
      "相位",
      "光程"
    ]
  },
  {
    "id": "w_vis",
    "ch": 2,
    "kind": "formula",
    "title": "干涉可见度",
    "plain": "V=(Imax-Imin)/(Imax+Imin)=2√(I1I2)/(I1+I2)；振幅比 1:2 时 V=0.8。",
    "hot": 4,
    "formula": "$V=\\frac{I_{\\max}-I_{\\min}}{I_{\\max}+I_{\\min}}=\\frac{2\\sqrt{I_1I_2}}{I_1+I_2}$",
    "conditions": "两束相干光、稳定相位差；若偏振正交则 V=0。",
    "why": "Imax/Imin 对应 cosδ=±1；所以 V 只由振幅比和相干性决定。",
    "example": "2023 Q7：振幅比 1:2 → 0.8；2024 Q1 可见度为 0 要判偏振正交。",
    "pitfall": "题目给“振幅比”还是“强度比”要看清楚；振幅比 1:2 ≠ V=0.943。",
    "years": [
      "2023",
      "2024"
    ],
    "related": [
      "w_complex",
      "w_coh"
    ],
    "tags": [
      "可见度",
      "干涉"
    ]
  },
  {
    "id": "w_coh",
    "ch": 2,
    "kind": "concept",
    "title": "相干条件与相干长度",
    "plain": "相干是“能看出干涉”的条件；时间相干看光谱宽度，空间相干看光源大小/单色性。",
    "hot": 4,
    "formula": "$L_c\\approx\\frac{\\lambda^2}{\\Delta\\lambda}$",
    "conditions": "准单色、相位差不是随机跳变；两束光偏振不垂直。",
    "why": "Δλ 越大，波长成分越杂，相干长度越短；相位差不能保持。",
    "example": "2025 Q16：λ=600nm, Δλ=3nm → Lc=120μm；2022 Q3 相干长度。",
    "pitfall": "相干长度不是几何长度；是光程差上限。",
    "years": [
      "2022",
      "2025"
    ],
    "related": [
      "w_vis",
      "i_fp"
    ],
    "tags": [
      "相干",
      "相干长度"
    ]
  },
  {
    "id": "w_coh2",
    "ch": 2,
    "kind": "concept",
    "title": "相干叠加 vs 非相干叠加",
    "plain": "两束频率相同、相位差稳定的光：相干；自然光不同原子发光、不同偏振/频率：非相干。",
    "hot": 4,
    "why": "交叉项 2√I1I2 cosδ 在时间平均下为零，就只剩和；否则保留。",
    "example": "2022 Q1 三偏振片逐级乘强度；2023 Q7 振幅比 → V。",
    "pitfall": "不要把所有光都写成 I1+I2+2√...；只有相干才保留交叉项。",
    "related": [
      "w_complex",
      "p_natural"
    ],
    "tags": [
      "相干",
      "叠加"
    ]
  },
  {
    "id": "w_phasor",
    "ch": 2,
    "kind": "math",
    "title": "相量图（旋转矢量）",
    "plain": "同频叠加：画 A1、A2 的相量，首尾相加；长度是振幅，夹角是相位差。",
    "hot": 4,
    "conditions": "同频率、固定相位差；不同频不能用固定相量。",
    "why": "复振幅的几何表示；I∝|A|²；相干叠加就是相量相加。",
    "example": "双缝/多缝干涉：N 个相量首尾相接；主极大同向。",
    "pitfall": "相量长度是振幅，不是强度；强度要平方。",
    "related": [
      "w_complex",
      "d_nslit"
    ],
    "tags": [
      "相量",
      "数学"
    ]
  },
  {
    "id": "i_half",
    "ch": 3,
    "kind": "condition",
    "title": "半波损失（反射相位）",
    "plain": "反射从光疏到光密（n 增大）时，通常有 π 相移，等效加 λ/2 光程。",
    "hot": 5,
    "conditions": "正入射/近正入射；两束反射光中恰有一次从低到高时加 λ/2。",
    "why": "Fresnel 反射系数在 n1<n2 时为负；相位差 π。",
    "example": "薄膜亮暗、牛顿环中心暗、迈克尔逊/增透膜都要判。",
    "pitfall": "两次反射都从低到高或都不从低到高，不加；不要背“反射一定半波”。",
    "years": [
      "2021",
      "2022",
      "2023",
      "2025"
    ],
    "related": [
      "i_thin",
      "i_newton"
    ],
    "tags": [
      "半波损失",
      "薄膜"
    ]
  },
  {
    "id": "i_thin",
    "ch": 3,
    "kind": "model",
    "title": "单层薄膜等厚/等倾干涉",
    "plain": "膜内往返光程差 2nd cos r；再判半波损失；等厚条纹同一条=相同膜厚。",
    "hot": 5,
    "formula": "$\\Delta=2nd\\cos r$",
    "conditions": "膜两侧介质 n1,n2；光在膜内角 r；膜厚均匀或楔形；薄膜近似。",
    "why": "膜内多走 2d/cos r，参考光走 2d tan r sin i；相减得 2nd cos r。",
    "example": "2025 Q15 薄膜滤光；2024 Q13 增透膜；2023 Q16 多层膜。",
    "pitfall": "半波损失漏；亮暗条件反；斜入射要用 cos r 不是 cos i。",
    "years": [
      "2021",
      "2022",
      "2023",
      "2024",
      "2025"
    ],
    "related": [
      "i_half",
      "i_newton"
    ],
    "fig": "figs/fig16-thin-film.png",
    "tags": [
      "薄膜",
      "等厚"
    ]
  },
  {
    "id": "i_newton",
    "ch": 3,
    "kind": "model",
    "title": "牛顿环",
    "plain": "平凸透镜+平板空气膜；中心暗；暗环 r_k²=kRλ，亮环 (k-1/2)Rλ。",
    "hot": 4,
    "formula": "$r_k^2=kR\\lambda\\ (\\text{暗}),\\quad r_k^2=(k-\\tfrac12)R\\lambda\\ (\\text{亮})$",
    "conditions": "空气膜、反射光、平凸透镜半径 R；k=0,1,...；中心暗。",
    "why": "膜厚 e≈r²/(2R)；2e+λ/2=mλ → r²=(m-1/2)Rλ 或暗环 r²=kRλ。",
    "example": "2022 Q8、2025 Q11：测 R 或 λ。",
    "pitfall": "中心是暗不是亮；亮环半整数；透射/反射图样互补。",
    "years": [
      "2022",
      "2025"
    ],
    "related": [
      "i_thin",
      "i_half"
    ],
    "fig": "figs/newton.png",
    "tags": [
      "牛顿环",
      "等厚"
    ],
    "labLink": "sprint",
    "lab": "newton"
  },
  {
    "id": "i_michelson",
    "ch": 3,
    "kind": "model",
    "title": "迈克尔逊干涉仪",
    "plain": "等倾圆环 2d cos i=mλ；镜动 d 光程变 2d；λ/2 移动一条。",
    "hot": 5,
    "formula": "$2d\\cos i=m\\lambda,\\quad \\Delta m=\\frac{2\\Delta d}{\\lambda}$",
    "conditions": "分束板 45°、两臂近似垂直；等倾/等厚看扩展光源还是点源。",
    "why": "两臂光程差 2d cos i；动镜改变 d，光程差变 2d。",
    "example": "2025 Q16：λ=600nm, Δλ=3nm → Lc=120μm；2024 Q16 偏振分束/类迈克尔逊。",
    "pitfall": "镜动 d 不是 d/2；圆环中心冒出/吞入方向与 Δd 符号有关。",
    "years": [
      "2021",
      "2022",
      "2024",
      "2025"
    ],
    "related": [
      "i_fp",
      "i_star"
    ],
    "fig": "figs/michelson.png",
    "tags": [
      "迈克尔逊",
      "干涉仪"
    ],
    "labLink": "sprint",
    "lab": "michelson"
  },
  {
    "id": "i_star",
    "ch": 3,
    "kind": "model",
    "title": "测星干涉仪/空间相干",
    "plain": "2021 Q12：双孔间距 d、星角间距 θ；两星光强叠加；可见度随 dθ 变化。",
    "hot": 3,
    "formula": "$V=\\left|\\cos\\frac{\\pi d\\theta}{\\lambda}\\right|$",
    "conditions": "远星、准单色、两星等强；小角度；双孔干涉。",
    "why": "两星各自在屏上形成条纹，强度相加；两个条纹的相对位移由 dθ 决定。",
    "pitfall": "不要拿单星可见度公式；V=0 是“条纹消失”，不是“光强为 0”。",
    "years": [
      "2021"
    ],
    "related": [
      "i_michelson",
      "w_coh"
    ],
    "tags": [
      "迈克尔逊",
      "空间相干"
    ]
  },
  {
    "id": "i_fp",
    "ch": 3,
    "kind": "model",
    "title": "法布里-珀罗干涉仪",
    "plain": "多光束：2nh cos i=mλ；N 条光束干涉；R=mN；高反射产生细锐条纹。",
    "hot": 5,
    "formula": "$2nh\\cos i=m\\lambda,\\quad R=mN$",
    "conditions": "两高反射平行平面；腔内介质 n；有效光束数 N；小吸收。",
    "why": "相邻透射光程差 2nh cos i；N 束叠加，主极大极窄。",
    "example": "2021 Q13、2022 Q12、2023 Q16、2024 Q13、2025 Q15。",
    "pitfall": "腔内 n 不是 1 要换；N 不是“反射次数”的简单计数；R 与反射率率符号别混。",
    "years": [
      "2021",
      "2022",
      "2023",
      "2024",
      "2025"
    ],
    "related": [
      "i_fsr",
      "i_thin"
    ],
    "fig": "figs/fp.png",
    "tags": [
      "FP",
      "多光束"
    ]
  },
  {
    "id": "i_fsr",
    "ch": 3,
    "kind": "formula",
    "title": "FP 自由光谱范围 / 细度",
    "plain": "相邻级次波长间隔 Δλ_FSR≈λ²/(2nh)；反射率越高条纹越锐。",
    "hot": 4,
    "formula": "$\\Delta\\lambda_{\\rm FSR}\\approx\\frac{\\lambda^2}{2nh},\\quad \\mathcal F\\approx\\frac{\\pi\\sqrt{R}}{1-R}$",
    "conditions": "近轴、高反射、窄带；F 为细度。",
    "why": "相邻 m 差 1 对应 λ²/(2nh)；细度由反射率决定。",
    "example": "2023 Q16：滤光片线宽/漂移；2024 Q13：多层膜。",
    "pitfall": "R 是强度反射率；不要与分辨本领 R=mN 混淆。",
    "related": [
      "i_fp"
    ],
    "tags": [
      "FP",
      "FSR"
    ]
  },
  {
    "id": "i_der_thin",
    "ch": 3,
    "kind": "derivation",
    "title": "薄膜光程差 2nd cos r 的推导",
    "plain": "膜内光走 2d/cos r；参考光在真空中走 2d tan r sin i；相减并用 Snell。",
    "hot": 4,
    "formula": "$\\Delta=n\\frac{2d}{\\cos r}-2d\\tan r\\sin i=2nd\\cos r$",
    "conditions": "单层膜、近轴/斜入射、膜内角 r；半波损失另加。",
    "why": "这是“薄膜干涉”的几何基础。",
    "pitfall": "r 是膜内角，不是入射角。",
    "related": [
      "i_thin"
    ],
    "tags": [
      "推导",
      "薄膜"
    ]
  },
  {
    "id": "i_der_michelson",
    "ch": 3,
    "kind": "derivation",
    "title": "迈克尔逊 2d cos i 的推导",
    "plain": "光线在两臂往返；AB 臂多走 2d；等倾角 i 让其中一段投影为 cos i。",
    "hot": 4,
    "formula": "$\\Delta=2d\\cos i$",
    "conditions": "两臂垂直、分束板 45°、近轴/小角。",
    "why": "两臂的几何差就是 2d cos i。",
    "pitfall": "镜动 d 对应 2d；不要写成 d。",
    "related": [
      "i_michelson"
    ],
    "tags": [
      "推导",
      "迈克尔逊"
    ]
  },
  {
    "id": "d_single",
    "ch": 4,
    "kind": "model",
    "title": "夫琅禾费单缝衍射",
    "plain": "缝宽 a；极小 a sinθ=mλ；强度 I=I0(sinα/α)²；中央亮纹宽 2λ/a。",
    "hot": 5,
    "formula": "$a\\sin\\theta=m\\lambda\\ (\\text{极小}),\\quad I=I_0\\left(\\frac{\\sin\\alpha}{\\alpha}\\right)^2,\\quad \\alpha=\\frac{\\pi a\\sin\\theta}{\\lambda}$",
    "conditions": "远场/透镜焦面、单缝、平面波正入射；m=±1,±2,...。",
    "why": "缝上各点发出的子波相位线性变化；积分得到 sinc。",
    "example": "2021 Q2、2023 Q9、2024 Q2。",
    "pitfall": "单缝是极小，不是极大；缝平移条纹不动；中央亮纹宽度 2λ/a。",
    "years": [
      "2021",
      "2023",
      "2024"
    ],
    "related": [
      "d_single_der",
      "d_double"
    ],
    "fig": "figs/fig10-slit-profile.png",
    "tags": [
      "单缝",
      "夫琅禾费"
    ],
    "lab": "slit"
  },
  {
    "id": "d_single_der",
    "ch": 4,
    "kind": "derivation",
    "title": "单缝 sinc 的推导",
    "plain": "缝上坐标 x 的相位差 2πx sinθ/λ；积分得 sinc。",
    "hot": 4,
    "formula": "$\\tilde E(\\theta)\\propto\\int_{-a/2}^{a/2}e^{-i(2\\pi/\\lambda)x\\sin\\theta}dx=a\\frac{\\sin\\alpha}{\\alpha}$",
    "conditions": "远场/夫琅禾费；平面波；单缝。",
    "why": "矩形孔径的傅里叶变换是 sinc；强度是 sinc²。",
    "pitfall": "中央是主极大；极小在 α=mπ；不要漏平方。",
    "related": [
      "d_single"
    ],
    "tags": [
      "推导",
      "单缝"
    ]
  },
  {
    "id": "d_double",
    "ch": 4,
    "kind": "model",
    "title": "双缝干涉/双孔干涉",
    "plain": "两缝/双孔：d sinθ=mλ（亮）；条纹间距 β=λL/d；单缝包络调制。",
    "hot": 5,
    "formula": "$d\\sin\\theta=m\\lambda,\\quad \\beta=\\frac{\\lambda L}{d}$",
    "conditions": "两缝等宽、相干、远场/透镜焦面；d≫a；小角。",
    "why": "两缝光程差 d sinθ；再加上单缝包络。",
    "example": "2021 Q8、2022 Q6、2025 Q18。",
    "pitfall": "双缝是极大；单缝是极小；介质中 β 缩小 n 倍。",
    "years": [
      "2021",
      "2022",
      "2025"
    ],
    "related": [
      "d_single",
      "d_nslit"
    ],
    "tags": [
      "双缝",
      "杨氏"
    ],
    "lab": "double"
  },
  {
    "id": "d_nslit",
    "ch": 4,
    "kind": "model",
    "title": "N 缝/光栅",
    "plain": "N 条缝等距；主极大 d sinθ=mλ；强度 = 单缝包络 × (sinNβ/sinβ)²；N 越大越锐。",
    "hot": 5,
    "formula": "$I\\propto\\left(\\frac{\\sin\\alpha}{\\alpha}\\right)^2\\left(\\frac{\\sin N\\beta}{\\sin\\beta}\\right)^2,\\quad \\beta=\\frac{\\pi d\\sin\\theta}{\\lambda}$",
    "conditions": "等宽等距 N 缝、相干、远场；d 是缝距。",
    "why": "N 个等幅相量求和；主极大时同相；N 越大主极大越窄。",
    "example": "2022 Q14、2023 Q17、2024 Q15、2025 Q17。",
    "pitfall": "d 是相邻缝距，不是缝宽 a；N 是缝数/刻线总数；缺级看 d/a。",
    "years": [
      "2021",
      "2022",
      "2023",
      "2024",
      "2025"
    ],
    "related": [
      "d_grating",
      "d_missing"
    ],
    "fig": "figs/fig11-nslit-factor.png",
    "tags": [
      "光栅",
      "N缝"
    ],
    "lab": "grating"
  },
  {
    "id": "d_grating",
    "ch": 4,
    "kind": "formula",
    "title": "光栅方程与缺级",
    "plain": "d(sinθ±sinθ0)=mλ；d/a 为整数时出现缺级；光栅常数 d=1/刻线密度。",
    "hot": 5,
    "formula": "$d(\\sin\\theta\\pm\\sin\\theta_0)=m\\lambda,\\quad m=\\frac{d}{a}k$",
    "conditions": "等距平行缝；斜入射时 θ0 取入射角；缺级由单缝包络决定。",
    "why": "N 缝主极大 + 单缝包络；d/a 整数时某些主极大落在单缝零点。",
    "example": "2023 Q17：d sin30=2×600nm；缺级 400nm；2024 Q15 闪耀光栅。",
    "pitfall": "d 是缝距/光栅常数；刻线密度是线/mm，要取倒数；斜入射符号 ± 别丢。",
    "years": [
      "2021",
      "2022",
      "2023",
      "2024",
      "2025"
    ],
    "related": [
      "d_nslit",
      "d_missing",
      "d_res"
    ],
    "fig": "figs/fig8-grating-orders.png",
    "tags": [
      "光栅",
      "缺级"
    ],
    "lab": "grating"
  },
  {
    "id": "d_missing",
    "ch": 4,
    "kind": "condition",
    "title": "缺级条件",
    "plain": "单缝包络零点与 N 缝主极大重合：d/a 为整数时，m=(d/a)k 缺级。",
    "hot": 4,
    "formula": "$m=\\frac{d}{a}k\\quad(k=1,2,\\dots)$",
    "conditions": "等宽等距缝；d/a 为整数；单缝包络零点 a sinθ=kλ。",
    "why": "主极大位置由 d 决定，包络零点由 a 决定；两者重合就被压掉。",
    "example": "2023 Q17 看不到 400nm 主极大；2021 Q5 光栅题。",
    "pitfall": "不是所有 m 都缺；只有 d/a 的整数倍；d/a 不是整数就没有严格缺级。",
    "years": [
      "2021",
      "2023"
    ],
    "related": [
      "d_grating",
      "d_nslit"
    ],
    "fig": "figs/fig15-missing-orders.png",
    "tags": [
      "缺级",
      "光栅"
    ],
    "lab": "grating"
  },
  {
    "id": "d_res",
    "ch": 4,
    "kind": "formula",
    "title": "分辨本领（光栅/圆孔）",
    "plain": "光栅 R=λ/Δλ=mN；圆孔最小分辨角 θR=1.22λ/D；望远镜/显微镜。",
    "hot": 4,
    "formula": "$R=\\frac{\\lambda}{\\Delta\\lambda}=mN,\\quad \\theta_R=\\frac{1.22\\lambda}{D}$",
    "conditions": "光栅：N 条缝、m 级；圆孔：D 孔径、远场。",
    "why": "N 缝主极大半宽 ∝1/(N cosθ)；圆孔 Airy 第一零 3.8317。",
    "example": "2023 Q8 瞳孔 5mm、550nm、200km → 26.8m。",
    "pitfall": "1.22 别丢；D 是通光孔径，不是半径；R=mN 不要与反射率 R 混。",
    "years": [
      "2023"
    ],
    "related": [
      "d_grating",
      "d_airy",
      "d_zone"
    ],
    "fig": "figs/fig6-airy-rule.png",
    "tags": [
      "分辨",
      "光栅"
    ]
  },
  {
    "id": "d_airy",
    "ch": 4,
    "kind": "model",
    "title": "圆孔 Airy 图样",
    "plain": "圆孔远场 [2J1(x)/x]²；第一暗环 1.22λ/D；中央亮斑/Airy 斑。",
    "hot": 4,
    "formula": "$\\theta_R=1.22\\frac{\\lambda}{D}$",
    "conditions": "圆孔、均匀照明、远场/透镜焦面；D 为直径。",
    "why": "圆孔傅里叶变换是 Bessel；J1 第一零 x=3.8317 → 1.22λ/D。",
    "example": "2023 Q8；2024 Q14 圆孔半波带（近场，不要混 Airy）。",
    "pitfall": "Airy 是圆孔远场；圆孔半波带是菲涅耳近场；1.22 只用于圆孔。",
    "years": [
      "2023"
    ],
    "related": [
      "d_res",
      "d_zone"
    ],
    "fig": "figs/fig6-airy-rule.png",
    "tags": [
      "Airy",
      "圆孔"
    ]
  },
  {
    "id": "d_zone",
    "ch": 4,
    "kind": "model",
    "title": "菲涅尔半波带/波带片",
    "plain": "圆孔/圆屏/波带片：按半波带数 N 看轴上振幅；奇偶、透明、相位决定亮暗。",
    "hot": 5,
    "formula": "$r_k^2=k\\lambda f,\\quad N=\\frac{\\rho^2}{\\lambda L}$",
    "conditions": "近场/菲涅耳；轴上点；平行光波带片 r_k²=kλf；圆孔/圆屏需用 1/R+1/b=kλ/ρ²。",
    "why": "相邻带相位差 π；振幅交替相消；奇数/偶数带数决定合振幅。",
    "example": "2021 Q14、2022 Q13、2023 Q14、2024 Q14、2025 Q17。",
    "pitfall": "N 不是“传光带数”；圆孔/圆屏/波带片不同；平行光与球面波公式不同。",
    "years": [
      "2021",
      "2022",
      "2023",
      "2024",
      "2025"
    ],
    "related": [
      "d_zone_cond",
      "der_zone"
    ],
    "fig": "figs/zones.png",
    "tags": [
      "波带片",
      "菲涅耳"
    ],
    "labLink": "fresnel",
    "lab": "zone"
  },
  {
    "id": "d_zone_cond",
    "ch": 4,
    "kind": "condition",
    "title": "半波带奇偶/透明/相位",
    "plain": "奇数个半波带透光 → 轴上亮；偶数 → 暗；波带片奇带透明可增强焦点。",
    "hot": 4,
    "conditions": "轴上点；相邻带相位差 π；带数按透光/遮挡/相位延迟分类。",
    "why": "奇数带相量首尾同向，偶数带相消；波带片把奇数带同相叠加。",
    "example": "2021 Q14 波带片；2024 Q14 圆孔 Half-wave plate/黑白波带片。",
    "pitfall": "“奇数带”不是“奇数个波”；透明/遮挡/相位波带片结果不同。",
    "years": [
      "2021",
      "2024"
    ],
    "related": [
      "d_zone",
      "der_zone"
    ],
    "tags": [
      "半波带",
      "奇偶"
    ],
    "lab": "zone",
    "labLink": "fresnel"
  },
  {
    "id": "d_fraun",
    "ch": 4,
    "kind": "condition",
    "title": "菲涅耳 vs 夫琅禾费",
    "plain": "圆孔半波带=菲涅耳近场；单缝/光栅/Airy=夫琅禾费远场。",
    "hot": 4,
    "conditions": "夫琅禾费：L≫D²/λ 或透镜焦面；菲涅耳：保留二次相位。",
    "why": "传播因子里二次相位是否可忽略。",
    "pitfall": "不要把圆孔半波带与 Airy 混；不要把菲涅耳近似用到远场。",
    "related": [
      "d_zone",
      "d_single",
      "d_airy"
    ],
    "tags": [
      "菲涅耳",
      "夫琅禾费"
    ]
  },
  {
    "id": "d_der_single",
    "ch": 4,
    "kind": "derivation",
    "title": "单缝 sinc 的推导",
    "plain": "缝上积分 → sinc；强度 sinc²。",
    "hot": 4,
    "formula": "$\\tilde E\\propto a\\frac{\\sin\\alpha}{\\alpha},\\quad \\alpha=\\frac{\\pi a\\sin\\theta}{\\lambda}$",
    "conditions": "远场、平面波、单缝。",
    "why": "矩形孔径的傅里叶变换。",
    "pitfall": "极小在 α=mπ；central max; 不要漏平方。",
    "related": [
      "d_single"
    ],
    "tags": [
      "推导",
      "单缝"
    ]
  },
  {
    "id": "d_der_n",
    "ch": 4,
    "kind": "derivation",
    "title": "N 缝/光栅公式推导",
    "plain": "N 个等幅相量求和：sinNβ/sinβ；主极大 β=mπ。",
    "hot": 4,
    "formula": "$\\tilde E\\propto\\frac{\\sin N\\beta}{\\sin\\beta},\\quad \\beta=\\frac{\\pi d\\sin\\theta}{\\lambda}$",
    "conditions": "等距等宽 N 缝、远场。",
    "why": "相邻缝相位差 β；主极大同相；N 越大主极大越锐。",
    "pitfall": "β 是相邻缝相位差；d 不是 a；缺级看 d/a。",
    "related": [
      "d_nslit",
      "d_grating"
    ],
    "tags": [
      "推导",
      "光栅"
    ]
  },
  {
    "id": "d_der_zone",
    "ch": 4,
    "kind": "derivation",
    "title": "菲涅尔半波带半径推导",
    "plain": "傍轴路径差 → 第 k 带边缘光程差 kλ/2。",
    "hot": 4,
    "formula": "$\\frac1R+\\frac1b=\\frac{k\\lambda}{\\rho^2}$",
    "conditions": "点源距 R、观察点距 b、圆孔半径 ρ；近轴。",
    "why": "路径差取 kλ/2；相邻带相位差 π。",
    "pitfall": "R,b 是距离不是曲率；平行光 R→∞ 得 ρ²=kλb。",
    "related": [
      "d_zone"
    ],
    "tags": [
      "推导",
      "波带"
    ]
  },
  {
    "id": "p_natural",
    "ch": 5,
    "kind": "concept",
    "title": "自然光/线偏振/圆偏振",
    "plain": "自然光各方向等概率、无固定相位；过理想起偏器 I=I0/2。",
    "hot": 4,
    "formula": "$I=\\frac{I_0}{2}$",
    "conditions": "理想起偏器；自然光；忽略吸收。",
    "why": "各方向投影平均；两个正交分量各占一半。",
    "example": "2022 Q1：自然光→0°→45°→90° 三片，I0/8。",
    "pitfall": "自然光不能直接写 I0cos²θ；先 1/2。",
    "years": [
      "2022"
    ],
    "related": [
      "p_malus",
      "w_coh2"
    ],
    "tags": [
      "自然光",
      "偏振"
    ]
  },
  {
    "id": "p_malus",
    "ch": 5,
    "kind": "formula",
    "title": "马吕斯定律",
    "plain": "线偏振过检偏器 I=I0cos²θ；多片逐级乘。",
    "hot": 5,
    "formula": "$I=I_0\\cos^2\\theta$",
    "conditions": "线偏振、理想偏振片；θ 为偏振方向与透振方向夹角。",
    "why": "只有投影 E0cosθ 通过；强度平方。",
    "example": "2022 Q1；2025 Q10；2025 Q18 双孔后加偏振片。",
    "pitfall": "θ 是夹角不是入射角；自然光先 1/2；多片要逐级。",
    "years": [
      "2022",
      "2025"
    ],
    "related": [
      "p_natural",
      "p_wave"
    ],
    "tags": [
      "马吕斯",
      "偏振片"
    ],
    "lab": "polar"
  },
  {
    "id": "p_brewster",
    "ch": 5,
    "kind": "formula",
    "title": "布儒斯特角",
    "plain": "tan iB=n2/n1；反射光为线偏振（垂直于入射面）。",
    "hot": 5,
    "formula": "$\\tan i_B=\\frac{n_2}{n_1}$",
    "conditions": "各向同性介质、平面界面；反射光/折射光垂直。",
    "why": "r_p=0；反射只剩 s 分量，故线偏振。",
    "example": "2021 Q7；2022 Q9；2023 Q6；2025 Q8。",
    "pitfall": "反射光是线偏振，折射光是部分偏振；iB 从法线量；不要算成 arcsin。",
    "years": [
      "2021",
      "2022",
      "2023",
      "2025"
    ],
    "related": [
      "g_tir",
      "g_snell"
    ],
    "tags": [
      "布儒斯特",
      "偏振"
    ]
  },
  {
    "id": "p_wave",
    "ch": 5,
    "kind": "model",
    "title": "波片（半波/四分之一波）",
    "plain": "波片只改相位：δ=2π(ne-no)d/λ；四分之一 δ=π/2，半波 δ=π。",
    "hot": 5,
    "formula": "$\\delta=\\frac{2\\pi(n_e-n_o)d}{\\lambda}$",
    "conditions": "双折射晶体、主轴与入射偏振成角；正入射；忽略吸收。",
    "why": "o/e 折射率不同；厚度 d 产生相位差；半波转 2θ，四分之一线→圆。",
    "example": "2021 Q6：左旋→右旋需半波；d=32.4μm。2023 Q2、2025 Q2。",
    "pitfall": "波片≠偏振片；半波转 2θ 不是 θ；四分之一波要求 45° 入射。",
    "years": [
      "2021",
      "2023",
      "2025"
    ],
    "related": [
      "p_quarter",
      "p_half",
      "p_der_wave"
    ],
    "fig": "figs/polarization.png",
    "tags": [
      "波片",
      "相位延迟"
    ]
  },
  {
    "id": "p_quarter",
    "ch": 5,
    "kind": "condition",
    "title": "四分之一波片",
    "plain": "δ=π/2（或 (2m+1)π/2）；线偏振（与主轴 45°）→圆；圆→线。",
    "hot": 4,
    "conditions": "d 满足 δ=π/2；入射偏振与主轴 45° 才得圆偏振。",
    "why": "x/y 分量相位差 π/2、振幅相等 → 圆。",
    "example": "2023 Q2：四分之一波片 + 线偏振；2025 Q2。",
    "pitfall": "不是所有线偏振都变圆；必须 45°；不是半波。",
    "years": [
      "2023",
      "2025"
    ],
    "related": [
      "p_wave",
      "p_half"
    ],
    "tags": [
      "波片",
      "圆偏振"
    ]
  },
  {
    "id": "p_half",
    "ch": 5,
    "kind": "condition",
    "title": "半波片",
    "plain": "δ=π（或 (2m+1)π）；线偏振方向转 2θ；左右旋圆互换。",
    "hot": 4,
    "conditions": "d 满足 δ=π；圆偏振经过后左右旋互换。",
    "why": "x/y 差一个负号；偏振矢量镜像。",
    "example": "2021 Q6 左旋→右旋；2024 Q1 半波片；2025 Q2。",
    "pitfall": "转角是 2θ，不是 θ；半波片不会把线偏振变圆。",
    "years": [
      "2021",
      "2024",
      "2025"
    ],
    "related": [
      "p_wave",
      "p_quarter"
    ],
    "tags": [
      "波片",
      "半波"
    ]
  },
  {
    "id": "p_biref",
    "ch": 5,
    "kind": "concept",
    "title": "双折射（o/e 光）",
    "plain": "2023 Q3：由 o/e 偏振方向、光轴方向判断哪条是 e 光、晶体正负。",
    "hot": 3,
    "conditions": "单轴晶体；光轴/主截面；o 光电场垂直主截面，e 光平行。",
    "why": "o/e 折射率不同；e 光波法线与光线方向可能不同。",
    "pitfall": "e 光不一定“快/慢”；正负晶体看 ne vs no；要画光轴。",
    "years": [
      "2023"
    ],
    "related": [
      "p_wave",
      "p_polarization"
    ],
    "tags": [
      "双折射",
      "晶体"
    ]
  },
  {
    "id": "p_optical",
    "ch": 5,
    "kind": "formula",
    "title": "旋光/光学活性",
    "plain": "α=ρd；偏振面旋转；可测浓度/厚度。",
    "hot": 3,
    "formula": "$\\alpha=\\rho d$",
    "conditions": "旋光介质、单色光、温度/浓度固定；ρ 为旋光率。",
    "why": "左/右旋圆偏振折射率不同；线偏振可分解为两圆，出射相位差导致旋转。",
    "example": "2025 Q9：旋光介质/偏振片；2024 Q16 磁致旋光。",
    "pitfall": "旋光不是双折射；旋转方向/旋光率符号；半波片不是旋光。",
    "years": [
      "2024",
      "2025"
    ],
    "related": [
      "p_wave",
      "p_polarization"
    ],
    "tags": [
      "旋光",
      "偏振"
    ]
  },
  {
    "id": "p_polarization",
    "ch": 5,
    "kind": "model",
    "title": "偏振干涉（双缝/尖劈）",
    "plain": "2021 Q15、2022 Q15、2023 Q15 石英尖劈、2025 Q18 双孔+偏振片。",
    "hot": 5,
    "conditions": "两束光相干、偏振有共同分量；检偏器后取投影。",
    "why": "干涉项 ∝ E1·E2；正交时点积为 0。",
    "pitfall": "不是“有偏振片就一定有干涉”；正交/45°/波片条件要看。",
    "years": [
      "2021",
      "2022",
      "2023",
      "2025"
    ],
    "related": [
      "p_malus",
      "p_wave"
    ],
    "tags": [
      "偏振干涉",
      "双缝"
    ]
  },
  {
    "id": "p_der_wave",
    "ch": 5,
    "kind": "derivation",
    "title": "波片相位差 δ 的推导",
    "plain": "o/e 分量在晶体中折射率不同；厚度 d → 相位差 δ=2π(ne-no)d/λ。",
    "hot": 4,
    "formula": "$\\delta=\\frac{2\\pi}{\\lambda}(n_e-n_o)d$",
    "conditions": "正入射、主轴方向、忽略吸收；d 为厚度。",
    "why": "相位 = k n d；两分量相减。",
    "pitfall": "d 是厚度；λ 是真空波长；正负/快慢轴别反。",
    "related": [
      "p_wave"
    ],
    "tags": [
      "推导",
      "波片"
    ]
  },
  {
    "id": "p_pitfall",
    "ch": 5,
    "kind": "pitfall",
    "title": "偏振四大坑",
    "plain": "见 p_natural, p_wave, p_half, p_polarization；这是选择/填空高频。",
    "hot": 4,
    "pitfall": "看到“偏振”先问：自然光还是线偏振？波片还是偏振片？正交吗？",
    "related": [
      "p_natural",
      "p_wave",
      "p_half",
      "p_polarization"
    ],
    "tags": [
      "易错",
      "偏振"
    ]
  },
  {
    "id": "s_ray",
    "ch": 6,
    "kind": "formula",
    "title": "瑞利散射",
    "plain": "小颗粒：I∝1/λ⁴；短波散射强；天空蓝、夕阳红。",
    "hot": 4,
    "formula": "$I\\propto\\frac1{\\lambda^4}$",
    "conditions": "颗粒尺寸 ≪ 波长；空气分子/小颗粒。",
    "why": "电偶极辐射功率 ∝ω⁴∝λ⁻⁴。",
    "example": "2025 Q1、2023 Q11。",
    "pitfall": "指数是 4 不是 2；白云不是瑞利。",
    "years": [
      "2023",
      "2025"
    ],
    "related": [
      "s_mie",
      "s_sky"
    ],
    "tags": [
      "瑞利",
      "散射"
    ]
  },
  {
    "id": "s_mie",
    "ch": 6,
    "kind": "concept",
    "title": "米氏散射",
    "plain": "颗粒越大，λ 依赖越弱；各色一起散 → 白。",
    "hot": 4,
    "conditions": "颗粒尺寸 ≳ 波长；水滴、云雾。",
    "why": "Mie 散射的 λ 依赖较弱；多色混合。",
    "example": "2025 Q1 水汽白雾；2024 Q4 白云；2023 Q11 白雾。",
    "pitfall": "不要把白云归到 1/λ⁴；烟/雾要看颗粒大小。",
    "years": [
      "2023",
      "2024",
      "2025"
    ],
    "related": [
      "s_ray",
      "s_cloud"
    ],
    "tags": [
      "米氏",
      "散射"
    ]
  },
  {
    "id": "s_sky",
    "ch": 6,
    "kind": "model",
    "title": "天空蓝/夕阳红",
    "plain": "不是“天空反射海”；是空气分子对短波的瑞利散射。",
    "hot": 4,
    "conditions": "小颗粒、瑞利；光路径长。",
    "why": "蓝光 λ 短，散射强；夕阳路径长，蓝光先被散掉。",
    "pitfall": "晚霞/旭日红不是米氏；与“白云”不同。",
    "related": [
      "s_ray"
    ],
    "tags": [
      "天空",
      "夕阳"
    ]
  },
  {
    "id": "s_cloud",
    "ch": 6,
    "kind": "model",
    "title": "白云/白雾",
    "plain": "云粒/雾滴比空气分子大得多，不是 λ⁻⁴ 瑞利。",
    "hot": 4,
    "conditions": "大颗粒；米氏。",
    "why": "各波长散射强度接近，混合成白。",
    "pitfall": "白雾/白云是米氏，不是瑞利。",
    "related": [
      "s_mie"
    ],
    "tags": [
      "白云",
      "白雾"
    ]
  },
  {
    "id": "q_black",
    "ch": 7,
    "kind": "model",
    "title": "黑体辐射",
    "plain": "黑体只由温度决定；M=σT⁴；峰值 λmT=b；温度和颜色/总功率。",
    "hot": 5,
    "formula": "$M=\\sigma T^4,\\quad \\lambda_mT=b$",
    "conditions": "黑体/近似黑体；热平衡；T 用 K。",
    "why": "Planck 谱积分 → T⁴；峰值由 Wien 位移。",
    "example": "2021 Q9、2023 Q12、2025 Q5。",
    "pitfall": "温度要 K；峰值/总功率是两个公式；不要用 ℃。",
    "years": [
      "2021",
      "2023",
      "2025"
    ],
    "related": [
      "q_wien",
      "q_stefan"
    ],
    "fig": "figs/blackbody.png",
    "tags": [
      "黑体",
      "热辐射"
    ],
    "lab": "blackbody"
  },
  {
    "id": "q_wien",
    "ch": 7,
    "kind": "formula",
    "title": "Wien 位移定律",
    "plain": "λmT=b≈2.898×10⁻³m·K；峰值波长与 T 成反比。",
    "hot": 4,
    "formula": "$\\lambda_mT=b$",
    "conditions": "黑体；绝对温度。",
    "why": "Planck 谱求导得峰值。",
    "example": "2021 Q9：6000K→480nm；人体 307K→9.38μm。",
    "pitfall": "T 用开尔文；λ 用米。",
    "years": [
      "2021"
    ],
    "related": [
      "q_black"
    ],
    "tags": [
      "Wien",
      "黑体"
    ],
    "lab": "blackbody"
  },
  {
    "id": "q_stefan",
    "ch": 7,
    "kind": "formula",
    "title": "Stefan-Boltzmann 定律",
    "plain": "总辐射本领 M=σT⁴；两条谱功率比 (T2/T1)⁴。",
    "hot": 4,
    "formula": "$M=\\sigma T^4$",
    "conditions": "黑体；总辐射（所有波长）；T 用 K。",
    "why": "Planck 谱积分。",
    "example": "2025 Q5：800→500nm，功率比 (800/500)⁴=6.55。",
    "pitfall": "不是峰值波长比；温度比要四次方。",
    "years": [
      "2025"
    ],
    "related": [
      "q_black",
      "q_wien"
    ],
    "tags": [
      "Stefan",
      "黑体"
    ],
    "lab": "blackbody"
  },
  {
    "id": "q_photo",
    "ch": 7,
    "kind": "formula",
    "title": "光电效应",
    "plain": "hν=W+eVs；W 逸出功；截止电压；红限。",
    "hot": 4,
    "formula": "$h\\nu=W+eV_s$",
    "conditions": "单光子吸收；表面逸出；W 为材料逸出功。",
    "why": "能量守恒；光子能量 hν，电子克服 W，余下动能 eVs。",
    "example": "2023 Q5：λ/2λ 两个动能 → 截止波长 4λ；2022 Q10。",
    "pitfall": "波长翻倍能量减半；频率要够高；不同材料 W 不同。",
    "years": [
      "2022",
      "2023"
    ],
    "related": [
      "q_photon"
    ],
    "fig": "figs/photoelectric.png",
    "tags": [
      "光电",
      "量子"
    ]
  },
  {
    "id": "q_photon",
    "ch": 7,
    "kind": "formula",
    "title": "光子能量/动量",
    "plain": "E=hν=hc/λ；p=h/λ；1eV=1.60×10⁻¹⁹J。",
    "hot": 4,
    "formula": "$E=h\\nu=\\frac{hc}{\\lambda},\\quad p=\\frac{h}{\\lambda}$",
    "conditions": "光量子；h=6.63×10⁻³⁴J·s。",
    "why": "Planck 量子假设 + 相对论/实验。",
    "example": "2025 Q13 光子总、2023 Q5。",
    "pitfall": "E∝1/λ；频率与波长反比；单位 eV 要换算。",
    "years": [
      "2023",
      "2025"
    ],
    "related": [
      "q_photo"
    ],
    "tags": [
      "光子",
      "量子"
    ]
  },
  {
    "id": "q_laser",
    "ch": 7,
    "kind": "concept",
    "title": "激光/粒子数反转",
    "plain": "2024 Q5：组成部分/亚稳态/二能级；2021 Q? 激光；2023 Q5 光电。",
    "hot": 3,
    "conditions": "泵浦源、增益介质、光学谐振腔；粒子数反转。",
    "why": "受激辐射需要 N2>N1；二能级最多相等。",
    "pitfall": "激光不是“二能级”；谐振腔也影响谱线宽度。",
    "years": [
      "2024"
    ],
    "related": [
      "q_photon",
      "q_photo"
    ],
    "tags": [
      "激光",
      "量子"
    ]
  },
  {
    "id": "q_abs",
    "ch": 7,
    "kind": "formula",
    "title": "吸收/衰减",
    "plain": "I=I0e^{-αd}；厚度 d 减半，4d 变为 (1/2)^4。",
    "hot": 4,
    "formula": "$I=I_0e^{-\\alpha d}$",
    "conditions": "Beer-Lambert；均匀介质；单色光。",
    "why": "强度按指数衰减；半值厚度恒定。",
    "example": "2021 Q10 往返 1km；2023 Q4 4d。",
    "pitfall": "不是线性减半；往返要算两次。",
    "years": [
      "2021",
      "2023"
    ],
    "related": [
      "q_photon"
    ],
    "tags": [
      "吸收",
      "衰减"
    ]
  },
  {
    "id": "q_compton",
    "ch": 7,
    "kind": "formula",
    "title": "Compton 散射",
    "plain": "Δλ=λc(1-cosθ)；λc=h/(mec)=2.43pm。",
    "hot": 2,
    "formula": "$\\Delta\\lambda=\\frac{h}{m_ec}(1-\\cos\\theta)$",
    "conditions": "X/γ 光子与自由电子；康普顿近似。",
    "why": "动量/能量守恒；光子把部分能量给电子。",
    "example": "教材/复习指导；5 套期末未作为主计算。",
    "pitfall": "Δλ 与入射 λ 无关；只与散射角有关。",
    "related": [
      "q_photon"
    ],
    "tags": [
      "Compton",
      "量子"
    ]
  },
  {
    "id": "f_spatial",
    "ch": 8,
    "kind": "concept",
    "title": "空间频率",
    "plain": "f=(cosα/λ,cosβ/λ,cosγ/λ)；|f|=1/λ；分量可正负。",
    "hot": 3,
    "formula": "$\\vec f=\\left(\\frac{\\cos\\alpha}{\\lambda},\\frac{\\cos\\beta}{\\lambda},\\frac{\\cos\\gamma}{\\lambda}\\right)$",
    "conditions": "平面波；笛卡尔坐标；方向余弦。",
    "why": "单位长度内的相位变化/条纹数；傅里叶变量是空间频率。",
    "example": "作业第 6 组：30°/75°/632.8nm 求 fx,fy,fz。",
    "pitfall": "空间频率是矢量；波数 1/λ 是标量模；单位 m⁻¹。",
    "related": [
      "f_ft",
      "m_abcd"
    ],
    "fig": "figs/fig12-k-vector.png",
    "tags": [
      "空间频率",
      "傅里叶"
    ]
  },
  {
    "id": "f_ft",
    "ch": 8,
    "kind": "math",
    "title": "傅里叶变换",
    "plain": "F(u)=∫f(x)e^{-i2πux}dx；远场/透镜焦面是孔径函数的 FT。",
    "hot": 4,
    "formula": "$\\mathcal F\\{f\\}(u)=\\int f(x)e^{-i2\\pi ux}dx$",
    "conditions": "绝对可积；分布意义下可用 δ/comb。",
    "why": "把空间分布分解为不同空间频率的平面波；衍射就是 FT。",
    "example": "单缝→sinc；圆孔→Airy；4f 系统。",
    "pitfall": "正负号/2π 约定；归一化不同；不要把‘强度’直接 FT（先 FT 场）。",
    "related": [
      "f_conv",
      "f_4f"
    ],
    "tags": [
      "傅里叶",
      "数学"
    ]
  },
  {
    "id": "f_conv",
    "ch": 8,
    "kind": "math",
    "title": "卷积定理",
    "plain": "F{f*g}=F{f}F{g}；成像=物函数与点扩散函数卷积；滤波=频域相乘。",
    "hot": 3,
    "formula": "$(f*g)(x)=\\int f(x')g(x-x')dx'$",
    "conditions": "线性移不变系统；傅里叶变换存在。",
    "why": "频域乘法对应空间域卷积。",
    "example": "4f 系统在频谱面放光阑 → 低通/高通滤波。",
    "pitfall": "卷积不是直接相乘；离散时要补零/归一化。",
    "related": [
      "f_ft",
      "f_4f"
    ],
    "tags": [
      "卷积",
      "傅里叶"
    ]
  },
  {
    "id": "f_lens",
    "ch": 8,
    "kind": "formula",
    "title": "透镜的二次相位",
    "plain": "薄透镜 t=exp[-ik(x²+y²)/(2f)]（空气）；透镜=二次相位因子。",
    "hot": 3,
    "formula": "$t(x,y)=e^{i\\varphi_0}\\exp\\left[-i\\frac{k}{2f}(x^2+y^2)\\right]$",
    "conditions": "薄透镜、傍轴、空气；两侧折射率不同用 k′=2πn′/λ0。",
    "why": "厚度随 r² 变化；光程差二次项；乘 k 得相位。",
    "example": "作业第 5 组；4f 系统。",
    "pitfall": "常数相位无用；f 的符号/介质；不要漏 i。",
    "related": [
      "f_4f",
      "g_lens"
    ],
    "tags": [
      "透镜",
      "相位"
    ]
  },
  {
    "id": "f_4f",
    "ch": 8,
    "kind": "model",
    "title": "4f 系统",
    "plain": "两次傅里叶变换 + 两次透镜；物/像倒立；频谱面 u=xf/(λf)。",
    "hot": 2,
    "conditions": "薄透镜、傍轴；透镜间距 f；物在 L1 前焦面。",
    "why": "传播二次相位 + 透镜二次相位配平；两个 FT 得倒像。",
    "example": "作业第 5/6 组；图 17。",
    "pitfall": "4f 是“4 个 f”不是“4 米”；空间频率坐标 u=xf/(λf)；不要漏 λ f。",
    "related": [
      "f_lens",
      "f_ft"
    ],
    "fig": "figs/fig17-4f-system.png",
    "tags": [
      "4f",
      "傅里叶"
    ]
  },
  {
    "id": "f_sine",
    "ch": 8,
    "kind": "model",
    "title": "正弦光栅",
    "plain": "t=t0+t1cos(2πf0x+φ0)：振幅谱 0,±f0；强度谱 0,±f0,±2f0。",
    "hot": 2,
    "formula": "$t=t_0+t_1\\cos(2\\pi f_0x+\\varphi_0)$",
    "conditions": "薄光栅、线性记录；强度正比振幅平方。",
    "why": "余弦分解成三根谱线；强度自乘出现差频/倍频。",
    "example": "作业第 6 组：两束 30° 对称制备 → d=λ/(2sin30)=λ；f0=1/λ。",
    "pitfall": "振幅谱 3 根，强度谱 5 根；平移只改初相位，不改频率。",
    "related": [
      "f_ft",
      "f_4f"
    ],
    "fig": "figs/fig4-sine-grating-spectrum.png",
    "tags": [
      "正弦光栅",
      "傅里叶"
    ]
  },
  {
    "id": "f_low",
    "ch": 8,
    "kind": "pitfall",
    "title": "傅里叶低频提醒",
    "plain": "不是不学，是“先低频”：没有它不会影响大部分计算题。",
    "hot": 2,
    "pitfall": "不要因为作业有 4f 就花两天；也不要以为它不考就完全不懂。",
    "related": [
      "f_4f",
      "me_60"
    ],
    "tags": [
      "傅里叶",
      "低频"
    ]
  },
  {
    "id": "q_n",
    "ch": 1,
    "kind": "quantity",
    "title": "折射率 n",
    "plain": "n=c/v；介质中波长 λn=λ0/n；n 越大越“光密”。",
    "hot": 4,
    "formula": "$n=\\frac{c}{v},\\quad \\lambda_n=\\frac{\\lambda_0}{n}$",
    "conditions": "各向同性介质；n≥1；频率不变。",
    "why": "光在介质中速度变慢；频率由光源决定。",
    "example": "2023 Q1 水/空气；2021 Q7 布儒斯特。",
    "pitfall": "n 是相对空气/真空；颜色看频率；不要拿 λn 当真空 λ。",
    "years": [
      "2021",
      "2023"
    ],
    "related": [
      "g_snell"
    ],
    "tags": [
      "折射率",
      "物理量"
    ]
  },
  {
    "id": "q_lambda",
    "ch": 2,
    "kind": "quantity",
    "title": "波长/频率/颜色",
    "plain": "λ=c/ν；介质 λn=λ0/n；颜色由频率决定。",
    "hot": 4,
    "formula": "$\\lambda=\\frac{c}{\\nu},\\quad \\lambda_n=\\frac{\\lambda_0}{n}$",
    "conditions": "真空/介质；单色光；频率不变。",
    "why": "光与物质相互作用看频率；颜色不是波长标签。",
    "example": "2023 Q1：700nm 红光入水 526nm，仍红。",
    "pitfall": "入水频率不变；波长变短；颜色看频率。",
    "years": [
      "2023"
    ],
    "related": [
      "q_n",
      "g_snell"
    ],
    "tags": [
      "波长",
      "颜色"
    ]
  },
  {
    "id": "q_I",
    "ch": 2,
    "kind": "quantity",
    "title": "光强 I",
    "plain": "I∝|E|²；相干叠加复振幅；非相干加强度；可见度由 Imax/Imin。",
    "hot": 4,
    "formula": "$I\\propto|\\tilde E|^2$",
    "conditions": "同频率/相干或非相干条件；平均时间；单位 S.I. W/m²。",
    "why": "能流密度 ∝E²；相干交叉项 2√I1I2 cosδ。",
    "example": "2022 Q1 三偏振片；2021 Q15 偏振干涉。",
    "pitfall": "相干前先加场；不要先加强度；自然光 1/2。",
    "related": [
      "w_complex",
      "w_vis"
    ],
    "tags": [
      "光强",
      "物理量"
    ]
  },
  {
    "id": "q_delta",
    "ch": 2,
    "kind": "quantity",
    "title": "光程差/相位差 Δ,δ",
    "plain": "光程 nr；Δ 是光程差；δ=2πΔ/λ；半波损失加 λ/2 或 π。",
    "hot": 4,
    "formula": "$\\delta=\\frac{2\\pi}{\\lambda}\\Delta$",
    "conditions": "同频率；相干光；Δ 用光程不是几何路程。",
    "why": "相位沿光程积累；每 λ 变 2π。",
    "example": "薄膜/迈克尔逊/双缝/牛顿都先写 Δ。",
    "pitfall": "光程≠几何；半波损失；介质 λ。",
    "related": [
      "w_phase",
      "i_half"
    ],
    "tags": [
      "相位",
      "光程"
    ]
  },
  {
    "id": "q_V",
    "ch": 2,
    "kind": "quantity",
    "title": "可见度 V",
    "plain": "V=(Imax-Imin)/(Imax+Imin)；0 无条纹，1 最清晰；振幅比 1:2→0.8。",
    "hot": 4,
    "formula": "$V=\\frac{I_{\\max}-I_{\\min}}{I_{\\max}+I_{\\min}}$",
    "conditions": "两束相干光；等强/不等强；偏振不垂直。",
    "why": "由 Imax/Imin 定义；I∝振幅平方。",
    "example": "2023 Q7；2024 Q1。",
    "pitfall": "振幅比/强度比；V=0 可能正交/相干性差；不是光强为 0。",
    "years": [
      "2023",
      "2024"
    ],
    "related": [
      "w_vis"
    ],
    "tags": [
      "可见度",
      "物理量"
    ]
  },
  {
    "id": "m_delta",
    "ch": 0,
    "kind": "math",
    "title": "δ 函数与梳状函数",
    "plain": "δ(x) 采样；comb 周期 a 的 FT 是周期 1/a 的 comb；光栅/周期结构离散谱。",
    "hot": 2,
    "formula": "$\\int f(x)\\delta(x-x_0)dx=f(x_0)$",
    "conditions": "分布意义下；采样/周期以 comb 描述。",
    "why": "周期结构在频域离散；光栅=缝函数×comb。",
    "example": "光栅/正弦光栅频谱；4f 频谱。",
    "pitfall": "δ 不是普通函数；先乘后积分；归一化。",
    "related": [
      "f_ft"
    ],
    "tags": [
      "δ函数",
      "数学"
    ]
  },
  {
    "id": "m_abcd",
    "ch": 0,
    "kind": "math",
    "title": "ABCD 矩阵（傍轴光线）",
    "plain": "自由空间、薄透镜矩阵；成像 B=0；放大率 A/AB；厚透镜逐面乘。",
    "hot": 3,
    "formula": "$M_d=\\begin{pmatrix}1&d\\\\0&1\\end{pmatrix},\\quad M_f=\\begin{pmatrix}1&0\\\\-1/f&1\\end{pmatrix}$",
    "conditions": "傍轴；薄透镜/均匀介质；逐面相乘。",
    "why": "线性化光线追迹；矩阵乘法串接系统。",
    "example": "2021/2022 水球；多透镜/厚透镜。",
    "pitfall": "矩阵顺序：从物到像；f 符号；成像条件 B=0。",
    "related": [
      "g_lens",
      "g_group"
    ],
    "tags": [
      "矩阵",
      "几何"
    ]
  },
  {
    "id": "m_jones",
    "ch": 0,
    "kind": "math",
    "title": "Jones/偏振矩阵",
    "plain": "线偏振矢量；偏振片投影；波片相位矩阵；多片逐级乘。",
    "hot": 3,
    "formula": "$\\begin{pmatrix}E_x\\\\E_y\\end{pmatrix}$",
    "conditions": "同频、相干、线偏振基；自然光不能写 Jones。",
    "why": "偏振是 2 维复矢量；器件是 2×2 矩阵。",
    "example": "2022 Q1 三偏振片；2025 Q18。",
    "pitfall": "自然光先 1/2；波片不是偏振片；正交投影为 0。",
    "related": [
      "p_malus",
      "p_wave"
    ],
    "tags": [
      "Jones",
      "偏振"
    ]
  },
  {
    "id": "m_bessel",
    "ch": 0,
    "kind": "math",
    "title": "Bessel/Airy",
    "plain": "圆孔远场含 J1(x)/x；第一零 3.8317 → 1.22λ/D。",
    "hot": 3,
    "formula": "$I\\propto\\left[\\frac{2J_1(x)}{x}\\right]^2,\\quad x=\\frac{\\pi D\\sin\\theta}{\\lambda}$",
    "conditions": "圆孔、均匀、远场；D 直径。",
    "why": "圆对称孔径的 FT 是 J1；第一零给 Airy。",
    "example": "2023 Q8 分辨。",
    "pitfall": "不是 J0；1.22 来自 J1；圆孔与矩形不同。",
    "related": [
      "d_airy",
      "d_res"
    ],
    "tags": [
      "Bessel",
      "Airy"
    ]
  },
  {
    "id": "m_paraxial",
    "ch": 0,
    "kind": "math",
    "title": "傍轴近似",
    "plain": "所有成像/透镜公式都在此近似；远场/菲涅耳看相位二次项。",
    "hot": 3,
    "conditions": "小角、薄透镜、远场。",
    "why": "泰勒展开/抛弃高阶项；让方程线性化/Fourier。",
    "example": "几何成像、单缝/光栅、4f 都先近轴。",
    "pitfall": "大角度不能用；圆孔半波带是近场；薄透镜不是厚透镜。",
    "related": [
      "g_lens",
      "d_fraun"
    ],
    "tags": [
      "近似",
      "数学"
    ]
  },
  {
    "id": "m_units",
    "ch": 0,
    "kind": "math",
    "title": "单位/有效数字",
    "plain": "先统一单位再算；角度弧度与度；有效数字按题。",
    "hot": 3,
    "conditions": "SI/常用单位；不要混。",
    "why": "量纲检查能抓很多错。",
    "example": "2021 Q10 1km；2023 Q8 200km=2e5m；2025 Q7 15m。",
    "pitfall": "nm 与 m 差 1e9；μm 差 1e6；cm 差 1e2。",
    "related": [
      "me_steps"
    ],
    "tags": [
      "单位",
      "数学"
    ]
  },
  {
    "id": "me_model",
    "ch": 0,
    "kind": "method",
    "title": "模型识别（题眼）",
    "plain": "做题第一步不是算，是命名模型；命名错后面全错。",
    "hot": 5,
    "why": "5 套卷的 5 道计算基本都落在这些模型。",
    "pitfall": "水球/厚透镜不要当普通薄透镜；圆孔半波带不要当 Airy；薄膜不要忘半波。",
    "related": [
      "me_steps",
      "me_60"
    ],
    "tags": [
      "方法",
      "题眼"
    ]
  },
  {
    "id": "me_steps",
    "ch": 0,
    "kind": "method",
    "title": "解题流程",
    "plain": "不会也要先写公式；步骤分。",
    "hot": 5,
    "why": "阅卷看公式/条件/单位；不是只看答案。",
    "pitfall": "跳步、不写符号、单位混、图像/文字判断缺失。",
    "related": [
      "me_model"
    ],
    "tags": [
      "方法",
      "步骤"
    ]
  },
  {
    "id": "me_err",
    "ch": 0,
    "kind": "method",
    "title": "错题本/间隔复习",
    "plain": "错误分：概念/公式/条件/符号/单位/读题；按类补。",
    "hot": 4,
    "why": "错误是“模型识别/条件判断”的信号；重复错误比新题重要。",
    "pitfall": "错题本不是抄题本；抄答案等于没做。",
    "related": [
      "me_steps"
    ],
    "tags": [
      "方法",
      "错题"
    ]
  },
  {
    "id": "me_60",
    "ch": 0,
    "kind": "method",
    "title": "60 分钟急救（旧站）",
    "plain": "只剩 1 小时：0–5 公式、5–30 主干、30–45 小测、45–60 错题；不要开新章节。",
    "hot": 5,
    "why": "只保最稳的分。",
    "pitfall": "不要用 60 分钟去补傅里叶/全部章节。",
    "related": [
      "me_model",
      "f_low"
    ],
    "tags": [
      "方法",
      "急救"
    ]
  },
  {
    "id": "me_papers",
    "ch": 0,
    "kind": "method",
    "title": "5 套卷的用法",
    "plain": "2021/2022 10 客观+5 计算；2023/2024/2025 5–6 选择+6–7 填空+5 计算。",
    "hot": 4,
    "why": "先按模型练，再按卷面练；不要一开始刷完整卷。",
    "pitfall": "不要背答案；不要把 5 套全留到最后。",
    "related": [
      "e2021",
      "e2025"
    ],
    "tags": [
      "方法",
      "真题"
    ]
  },
  {
    "id": "pi_half",
    "ch": 0,
    "kind": "pitfall",
    "title": "半波损失坑",
    "plain": "不是“反射一定半波”；透射/反射/两侧介质全看 n 顺序。",
    "hot": 5,
    "pitfall": "漏半波会把亮暗反；多膜层要逐层判。",
    "related": [
      "i_half",
      "i_thin"
    ],
    "tags": [
      "易错",
      "薄膜"
    ]
  },
  {
    "id": "pi_natural",
    "ch": 0,
    "kind": "pitfall",
    "title": "自然光坑",
    "plain": "看到“自然光”先写 1/2。",
    "hot": 4,
    "pitfall": "自然光/线偏振/圆偏振混；偏振片/波片混。",
    "related": [
      "p_natural",
      "p_malus"
    ],
    "tags": [
      "易错",
      "偏振"
    ]
  },
  {
    "id": "pi_michelson",
    "ch": 0,
    "kind": "pitfall",
    "title": "迈克尔逊坑",
    "plain": "不要写 d；不要忘分束板往返。",
    "hot": 4,
    "pitfall": "测星是空间相干；等倾圆环；Lc 限制。",
    "related": [
      "i_michelson",
      "i_star"
    ],
    "tags": [
      "易错",
      "干涉"
    ]
  },
  {
    "id": "pi_single",
    "ch": 0,
    "kind": "pitfall",
    "title": "单缝/双缝坑",
    "plain": "a/d 不混；中央亮纹 2λ/a。",
    "hot": 5,
    "pitfall": "单缝包络 vs 双缝干涉；缺级。",
    "related": [
      "d_single",
      "d_double"
    ],
    "tags": [
      "易错",
      "衍射"
    ]
  },
  {
    "id": "pi_zone",
    "ch": 0,
    "kind": "pitfall",
    "title": "波带片坑",
    "plain": "平行光 r_k²=kλf；点源用 1/R+1/b=kλ/ρ²。",
    "hot": 5,
    "pitfall": "不要拿圆孔轴外结果当轴上；不要忘 1.22 只用于 Airy。",
    "related": [
      "d_zone",
      "d_zone_cond"
    ],
    "tags": [
      "易错",
      "波带片"
    ]
  },
  {
    "id": "pi_units",
    "ch": 0,
    "kind": "pitfall",
    "title": "单位/数量级坑",
    "plain": "先统一，后计算；量纲检查。",
    "hot": 3,
    "pitfall": "nm→m 1e-9；μm→m 1e-6；mm→m 1e-3；cm→m 1e-2。",
    "related": [
      "m_units"
    ],
    "tags": [
      "易错",
      "单位"
    ]
  },
  {
    "id": "exp_newton",
    "ch": 3,
    "kind": "experiment",
    "title": "牛顿环实验",
    "plain": "反射光；空气膜；r_k²=kRλ。",
    "hot": 4,
    "conditions": "接触良好、空气膜、近轴；反射光。",
    "why": "等厚干涉 + 半波损失。",
    "example": "2022 Q8、2025 Q11。",
    "pitfall": "中心暗；亮环半整数；透射互补。",
    "years": [
      "2022",
      "2025"
    ],
    "related": [
      "i_newton"
    ],
    "fig": "figs/newton.png",
    "tags": [
      "实验",
      "牛顿环"
    ],
    "lab": "newton",
    "labLink": "sprint"
  },
  {
    "id": "exp_michelson",
    "ch": 3,
    "kind": "experiment",
    "title": "迈克尔逊干涉仪实验",
    "plain": "2d cos i=mλ；镜动 λ/2 移一条。",
    "hot": 4,
    "conditions": "准直/扩展光源；分束板 45°；两臂近似等光程。",
    "why": "两臂光程差；动镜改变 2d。",
    "example": "2021 Q12、2024 Q16、2025 Q16。",
    "pitfall": "镜动 d→2d；圆环方向；相干长度。",
    "years": [
      "2021",
      "2024",
      "2025"
    ],
    "related": [
      "i_michelson"
    ],
    "fig": "figs/michelson.png",
    "tags": [
      "实验",
      "迈克尔逊"
    ],
    "lab": "michelson"
  },
  {
    "id": "exp_young",
    "ch": 4,
    "kind": "experiment",
    "title": "杨氏双缝实验",
    "plain": "2021 Q8 水；2022 Q6；2025 Q18 偏振双孔。",
    "hot": 4,
    "conditions": "相干、等宽、远场；d≫a。",
    "why": "两缝光程差 d sinθ；单缝包络。",
    "pitfall": "介质中 λ 变；偏振/正交影响可见度。",
    "years": [
      "2021",
      "2022",
      "2025"
    ],
    "related": [
      "d_double"
    ],
    "tags": [
      "实验",
      "双缝"
    ]
  },
  {
    "id": "exp_zone",
    "ch": 4,
    "kind": "experiment",
    "title": "菲涅尔半波带实验",
    "plain": "N=奇数/偶数；奇/偶/透明/相位不同；泊松斑=圆屏。",
    "hot": 5,
    "conditions": "近场、轴上点；半波带近似。",
    "why": "相邻带相位差 π；奇偶相消。",
    "example": "2024 Q14 圆孔；2021 Q14 波带片；旧站 Fresnel 实验室。",
    "pitfall": "N 不是传光带数；圆屏泊松斑很亮。",
    "related": [
      "d_zone",
      "der_zone"
    ],
    "fig": "figs/zones.png",
    "tags": [
      "实验",
      "菲涅耳"
    ],
    "labLink": "fresnel",
    "lab": "zone"
  },
  {
    "id": "fig_lens",
    "ch": 1,
    "kind": "figure",
    "title": "连续成像图",
    "plain": "看图：物距、像距、f、正倒；图 1。",
    "hot": 4,
    "why": "视觉化“接力”；水球/双透镜/厚透镜都按这个图。",
    "fig": "figs/fig13-imaging.png",
    "related": [
      "g_lens",
      "g_group"
    ],
    "tags": [
      "图解",
      "几何"
    ]
  },
  {
    "id": "fig_newton",
    "ch": 3,
    "kind": "figure",
    "title": "牛顿环图",
    "plain": "图 6；注意亮暗环。",
    "hot": 4,
    "why": "等厚膜 + 半波损失。",
    "fig": "figs/newton.png",
    "related": [
      "i_newton"
    ],
    "tags": [
      "图解",
      "干涉"
    ]
  },
  {
    "id": "fig_grating",
    "ch": 4,
    "kind": "figure",
    "title": "光栅/缺级图",
    "plain": "图 10/11/15；看主极大与包络。",
    "hot": 4,
    "why": "N 缝干涉 + 单缝衍射。",
    "fig": "figs/fig15-missing-orders.png",
    "related": [
      "d_grating",
      "d_missing"
    ],
    "tags": [
      "图解",
      "衍射"
    ]
  },
  {
    "id": "fig_4f",
    "ch": 8,
    "kind": "figure",
    "title": "4f 系统图",
    "plain": "图 17；低频。",
    "hot": 2,
    "why": "两次 FT。",
    "fig": "figs/fig17-4f-system.png",
    "related": [
      "f_4f"
    ],
    "tags": [
      "图解",
      "傅里叶"
    ]
  },
  {
    "id": "e2021",
    "ch": 0,
    "kind": "exam",
    "title": "2021 秋 A 卷",
    "plain": "动态镜、星体、FP、波带片、偏振双缝；2021 Q6 波片；Q8 杨氏水；Q9 Wien；Q10 吸收。",
    "hot": 5,
    "why": "2021 是“标准模板”；答案可核对。",
    "pitfall": "不要只做 2021；2025 题型变化。",
    "years": [
      "2021"
    ],
    "related": [
      "e2022",
      "p_brewster"
    ],
    "tags": [
      "真题",
      "2021"
    ]
  },
  {
    "id": "e2022",
    "ch": 0,
    "kind": "exam",
    "title": "2022 秋 A 卷",
    "plain": "三偏振片；迈克尔逊；牛顿/薄膜；FP；波带片；光栅；偏振双缝。",
    "hot": 4,
    "why": "与 2021 结构相似，可作第一轮套卷。",
    "pitfall": "无答案；注意 OCR/题目。",
    "years": [
      "2022"
    ],
    "related": [
      "e2021"
    ],
    "tags": [
      "真题",
      "2022"
    ]
  },
  {
    "id": "e2023",
    "ch": 0,
    "kind": "exam",
    "title": "2023 秋 A 卷",
    "plain": "2023 偏“工程感”：波带片、多层膜、光栅分辨/色散；也考双折射/偏振。",
    "hot": 4,
    "why": "说明波带片/FP/偏振不是低频。",
    "pitfall": "不要只练几何/干涉。",
    "years": [
      "2023"
    ],
    "related": [
      "d_zone",
      "p_polarization"
    ],
    "tags": [
      "真题",
      "2023"
    ]
  },
  {
    "id": "e2024",
    "ch": 0,
    "kind": "exam",
    "title": "2024 秋 A 卷",
    "plain": "2024 把“圆孔半波带 + 光栅 + 偏振”组合；保留/增透膜。",
    "hot": 4,
    "why": "半波带 5/5 的证据。",
    "pitfall": "圆孔/波带片不要当 Airy。",
    "years": [
      "2024"
    ],
    "related": [
      "e2025",
      "d_zone"
    ],
    "tags": [
      "真题",
      "2024"
    ]
  },
  {
    "id": "e2025",
    "ch": 0,
    "kind": "exam",
    "title": "2025 秋 A 卷（最新）",
    "plain": "最新卷：薄膜、迈克尔逊、光栅、波带片、偏振组合；适合最后模拟。",
    "hot": 5,
    "why": "最新命题趋势。",
    "pitfall": "不要漏圆孔/波带片/多层膜。",
    "years": [
      "2025"
    ],
    "related": [
      "e2024"
    ],
    "tags": [
      "真题",
      "2025"
    ]
  },
  {
    "id": "der_fermat",
    "ch": 1,
    "kind": "derivation",
    "title": "费马 → Snell",
    "plain": "OPL=n1√(h1²+x²)+n2√(h2²+(L-x)²)；dOPL/dx=0。",
    "hot": 4,
    "why": "几何光学第一推导；解释折射定律。",
    "pitfall": "光程不是几何路程；极值不是最短。",
    "related": [
      "g_fermat",
      "g_snell"
    ],
    "tags": [
      "推导",
      "费马"
    ]
  },
  {
    "id": "der_thin",
    "ch": 3,
    "kind": "derivation",
    "title": "薄膜光程差",
    "plain": "膜内 2d/cos r；参考 2d tan r sin i；Snell 消去 → 2nd cos r。",
    "hot": 4,
    "why": "薄膜干涉核心。",
    "pitfall": "半波损失另判；r 是膜内角。",
    "related": [
      "i_thin"
    ],
    "tags": [
      "推导",
      "薄膜"
    ]
  },
  {
    "id": "der_single",
    "ch": 4,
    "kind": "derivation",
    "title": "单缝 sinc",
    "plain": "远场积分；α=πa sinθ/λ；极小 α=mπ。",
    "hot": 4,
    "why": "矩形孔径 FT。",
    "pitfall": "单缝极小；平方。",
    "related": [
      "d_single"
    ],
    "tags": [
      "推导",
      "单缝"
    ]
  },
  {
    "id": "der_n",
    "ch": 4,
    "kind": "derivation",
    "title": "N 缝/光栅",
    "plain": "sinNβ/sinβ；主极大 β=mπ。",
    "hot": 4,
    "why": "N 缝干涉；N 越大越锐。",
    "pitfall": "β/d/a；缺级。",
    "related": [
      "d_nslit",
      "d_grating"
    ],
    "tags": [
      "推导",
      "光栅"
    ]
  },
  {
    "id": "der_zone",
    "ch": 4,
    "kind": "derivation",
    "title": "半波带半径",
    "plain": "路径差 kλ/2；近轴得 R,b,ρ 关系；平行光 ρ²=kλb。",
    "hot": 4,
    "why": "波带片/圆孔轴上的基础。",
    "pitfall": "R/b 是距离；不是曲率。",
    "related": [
      "d_zone"
    ],
    "tags": [
      "推导",
      "波带"
    ]
  },
  {
    "id": "der_wave",
    "ch": 5,
    "kind": "derivation",
    "title": "波片相位差",
    "plain": "o/e 折射率差 × 厚度；半波/四分之一。",
    "hot": 4,
    "why": "波片只改相位。",
    "pitfall": "波片不是偏振片；半波转 2θ。",
    "related": [
      "p_wave"
    ],
    "tags": [
      "推导",
      "波片"
    ]
  },
  {
    "id": "g_reflect",
    "ch": 1,
    "kind": "formula",
    "title": "反射定律/平面镜",
    "plain": "入射角=反射角；反射光与入射光在法线两侧；平面镜像为镜后等距虚像。",
    "formula": "$\\\\theta_i=\\\\theta_r$",
    "conditions": "光滑界面、镜面反射；法线为基准。",
    "why": "费马原理在反射面的驻值；或波前边界条件。",
    "example": "几何光学作图/球面镜成像的基础。",
    "pitfall": "反射角不是与镜面夹角；平面镜像在镜后。",
    "hot": 4,
    "related": [
      "g_mirror"
    ],
    "tags": [
      "反射",
      "几何"
    ],
    "source": "教材/复习指导"
  },
  {
    "id": "g_dispersion",
    "ch": 1,
    "kind": "concept",
    "title": "色散/折射率随波长",
    "plain": "同一介质对不同波长的折射率不同；n(λ) 随 λ 增大而减小（正常色散）；棱镜分光。",
    "formula": "$n=n(\\\\lambda)$",
    "conditions": "透明介质、正常色散区；远离吸收带。",
    "why": "不同频率的电子响应不同；群速度/相速度不同。",
    "example": "2023 Q1 波长/颜色；棱镜/光栅分光。",
    "pitfall": "颜色看频率；不是所有介质都正常色散；全反射/布儒斯特也随 n 变。",
    "years": [
      "2023"
    ],
    "hot": 3,
    "related": [
      "g_prism",
      "g_snell"
    ],
    "tags": [
      "色散",
      "几何"
    ]
  },
  {
    "id": "g_instrument",
    "ch": 1,
    "kind": "model",
    "title": "显微镜/望远镜的分辨",
    "plain": "圆孔分辨率 θ=1.22λ/D；显微镜用数值孔径 NA=n sinα；望远镜用口径 D。",
    "formula": "$\\\\theta_R=1.22\\\\frac{\\\\lambda}{D},\\\\quad d_{\\\\min}=\\\\frac{0.61\\\\lambda}{NA}$",
    "conditions": "圆孔、均匀照明、远场；显微镜 NA=n sinα。",
    "why": "Airy 斑/衍射极限；口径越大分辨越好。",
    "example": "2023 Q8 瞳孔 5mm、200km → 26.8m；2024? 分辨。",
    "pitfall": "1.22 只用于圆孔；D 是直径；显微镜 NA 不是 D。",
    "years": [
      "2023"
    ],
    "hot": 4,
    "related": [
      "d_airy",
      "d_res",
      "m_bessel"
    ],
    "fig": "figs/fig7-microscope-na.png",
    "tags": [
      "仪器",
      "分辨"
    ]
  },
  {
    "id": "w_huygens",
    "ch": 2,
    "kind": "concept",
    "title": "惠更斯-菲涅耳原理",
    "plain": "波前上每点都是子波源；远场/近场衍射是子波相干叠加。",
    "conditions": "标量近似、各向同性；菲涅耳近场保留二次相位。",
    "why": "把孔径场当作二次波源；衍射=傅里叶变换（远场）。",
    "example": "单缝/圆孔/光栅/波带片都是它的应用。",
    "pitfall": "不是“子波不相干”；不是几何光学直线传播。",
    "hot": 4,
    "related": [
      "d_single",
      "d_zone",
      "f_ft"
    ],
    "tags": [
      "惠更斯",
      "衍射"
    ]
  },
  {
    "id": "w_group",
    "ch": 2,
    "kind": "concept",
    "title": "相速度/群速度",
    "plain": "相速度 vp=ω/k；群速度 vg=dω/dk；真空中都等于 c；介质中可能不同。",
    "formula": "$v_p=\\\\frac{\\\\omega}{k},\\\\quad v_g=\\\\frac{d\\\\omega}{dk}$",
    "conditions": "窄带波包；线性介质；正常色散。",
    "why": "相位与能量/包络传播不同；脉冲展宽。",
    "example": "色散介质中的脉冲；5 套期末不作为主计算。",
    "pitfall": "相速度可超 c；群速度不是“光速”总是；别混淆。",
    "hot": 2,
    "related": [
      "g_dispersion",
      "w_complex"
    ],
    "tags": [
      "色散",
      "波动"
    ]
  },
  {
    "id": "i_antireflection",
    "ch": 3,
    "kind": "model",
    "title": "增透膜/多层膜",
    "plain": "一层膜让上下表面反射光反相；单层最小厚度 d=λ/(4n)；多层膜可宽带/高反。",
    "formula": "$2nd+\\\\frac{\\\\lambda}{2}\\\\approx\\\\frac{\\\\lambda}{2}\\\\Rightarrow d\\\\approx\\\\frac{\\\\lambda}{4n}$",
    "conditions": "正入射、每层膜相位/半波损失；折射率匹配 n≈√(n1n2)。",
    "why": "上下表面反射振幅相消；交替高/低膜可增强反射。",
    "example": "2024 Q13 增透/多层膜；2023 Q16 多层膜滤光片。",
    "pitfall": "半波损失；膜厚不是 λ/(2n)；多层膜要逐层相位。",
    "years": [
      "2023",
      "2024"
    ],
    "hot": 5,
    "related": [
      "i_thin",
      "i_half"
    ],
    "tags": [
      "薄膜",
      "增透"
    ]
  },
  {
    "id": "i_filter",
    "ch": 3,
    "kind": "model",
    "title": "FP 滤光片",
    "plain": "高反射膜夹透明腔；只有满足 2nh cos i=mλ 的波长透过；线宽由反射率/细度定。",
    "formula": "$2nh\\\\cos i=m\\\\lambda,\\\\quad \\\\Delta\\\\lambda\\\\approx\\\\frac{\\\\lambda^2}{2nh}\\\\frac{1-R}{\\\\pi\\\\sqrt R}$",
    "conditions": "高反射、平行平面、近正入射；窄带。",
    "why": "多光束相长；高反射提高细度。",
    "example": "2023 Q16、2025 Q15。",
    "pitfall": "R 强度反射率；FSR/线宽；膜厚漂移。",
    "years": [
      "2023",
      "2025"
    ],
    "hot": 4,
    "related": [
      "i_fp",
      "i_fsr"
    ],
    "tags": [
      "FP",
      "滤光"
    ]
  },
  {
    "id": "i_white",
    "ch": 3,
    "kind": "concept",
    "title": "白光干涉/色序",
    "plain": "白光含多波长；不同 λ 的亮纹位置不同；零光程差附近最亮/最清晰，级次高时彩色/可见度下降。",
    "conditions": "白光；Δ=0 附近；相干长度短。",
    "why": "Lc=λ²/Δλ 小；不同 λ 的极大不重合。",
    "example": "牛顿环彩环、薄膜颜色、白光干涉。",
    "pitfall": "不是所有级次都彩色；高序/厚膜会白/消失；看 Lc。",
    "hot": 3,
    "related": [
      "i_thin",
      "w_coh"
    ],
    "tags": [
      "白光",
      "相干"
    ]
  },
  {
    "id": "d_blazed",
    "ch": 4,
    "kind": "model",
    "title": "闪耀光栅",
    "plain": "用锯齿/闪耀角把能量集中到某一级；闪耀条件 2d sinθB≈mλ（ Littrow 类似）；2024 Q15。",
    "formula": "$2d\\\\sin\\\\theta_B\\\\approx m\\\\lambda$",
    "conditions": "闪耀光栅、指定级次；近 Littrow；偏振相关。",
    "why": "锯齿面让单缝包络主峰移到所需级次。",
    "example": "2024 Q15 钠双线、500条、d=1μm；求级次/闪耀角。",
    "pitfall": "闪耀角不是光栅常数；不要和缺级混；级次 m 由 d、λ 决定。",
    "years": [
      "2024"
    ],
    "hot": 4,
    "related": [
      "d_grating",
      "d_missing"
    ],
    "fig": "figs/fig8-grating-orders.png",
    "tags": [
      "闪耀",
      "光栅"
    ]
  },
  {
    "id": "d_poisson",
    "ch": 4,
    "kind": "model",
    "title": "泊松斑/圆屏衍射",
    "plain": "不透明圆屏几何阴影中心出现亮点（泊松斑/阿拉果斑）；半波带论证：边缘带贡献。",
    "conditions": "圆屏、轴上点、近场/菲涅耳；圆屏边缘的半波带。",
    "why": "圆屏遮住中心带，但边缘带/外部带叠加在轴上不为零。",
    "example": "2024? 圆屏；2021? 复习指导；旧站 Fresnel 实验室。",
    "pitfall": "不是“影子中心应该全黑”；只有圆屏/轴上有；与圆孔不同。",
    "hot": 3,
    "related": [
      "d_zone",
      "exp_zone"
    ],
    "labLink": "fresnel",
    "fig": "figs/zones.png",
    "tags": [
      "泊松斑",
      "菲涅耳"
    ]
  },
  {
    "id": "p_pbs",
    "ch": 5,
    "kind": "model",
    "title": "偏振分束/磁致旋光",
    "plain": "PBS 让 x/y 分量分开；磁致旋光（Faraday）旋转 45°；反射后偏振/干涉相位。",
    "conditions": "PBS、法拉第介质、反射镜；中心波长 600nm。",
    "why": "PBS 分偏振；磁光旋转与传播方向有关（非互易）；反射两次 45°+45°=90°，经 PBS 全到 P2。",
    "example": "2024 Q16：PBS+R1/R2+M1/M2；可见度/移动距离。",
    "pitfall": "普通旋光会往返抵消；磁致旋光不抵消；PBS 不是普通分束镜。",
    "years": [
      "2024"
    ],
    "hot": 4,
    "related": [
      "p_optical",
      "i_michelson"
    ],
    "tags": [
      "PBS",
      "磁光"
    ]
  },
  {
    "id": "p_elliptic",
    "ch": 5,
    "kind": "concept",
    "title": "椭圆偏振/圆偏振",
    "plain": "两正交分量振幅相等且 δ=±π/2 → 圆；不等或 δ 其他 → 椭圆；δ=0/π → 线。",
    "formula": "$E_x=A_x\\\\cos(\\\\omega t),\\\\quad E_y=A_y\\\\cos(\\\\omega t+\\\\delta)$",
    "conditions": "同频、相干、正交分量；传播方向 +z。",
    "why": "相位差/振幅比决定轨迹；波片/双折射改变 δ。",
    "example": "2021 Q6 左旋→右旋；2023 Q2 四分之一波片；2025 Q2。",
    "pitfall": "左/右旋看相位差符号/传播方向；圆偏振要求振幅相等；波片不是偏振片。",
    "years": [
      "2021",
      "2023",
      "2025"
    ],
    "hot": 4,
    "related": [
      "p_wave",
      "p_quarter",
      "p_biref"
    ],
    "tags": [
      "椭圆",
      "圆偏振"
    ]
  },
  {
    "id": "q_planck",
    "ch": 7,
    "kind": "formula",
    "title": "Planck 辐射公式",
    "plain": "黑体谱：Mλ=2πhc²/λ⁵·1/(e^{hc/(λkT)}−1)；Wien/Stefan 都由它导出。",
    "formula": "$M_\\lambda=\\frac{2\\pi hc^2}{\\lambda^5}\\frac1{e^{hc/(\\lambda kT)}-1}$",
    "conditions": "黑体、热平衡、T>0；h/k/c 常数。",
    "why": "能量量子化；对 λ 积分得 T⁴，求导得 Wien。",
    "example": "2025 Q5、2023 Q12；只用 Wien/Stefan 近似。",
    "pitfall": "T 用 K；峰值/总功率；不要把它和光电公式混。",
    "years": [
      "2023",
      "2025"
    ],
    "hot": 3,
    "related": [
      "q_black",
      "q_wien",
      "q_stefan"
    ],
    "tags": [
      "Planck",
      "黑体"
    ]
  },
  {
    "id": "q_twolevel",
    "ch": 7,
    "kind": "pitfall",
    "title": "二能级不能粒子数反转",
    "plain": "泵浦二能级最多 N2=N1；稳态反转需要三能级/四能级 + 亚稳态。",
    "conditions": "二能级、泵浦；受激辐射/吸收。",
    "why": "Einstein 系数；二能级吸收与受激辐射平衡。",
    "example": "2024 Q5：激光器组成部分/二能级错误选项。",
    "pitfall": "二能级不能反转；三能级/四能级；谐振腔影响谱线宽度。",
    "years": [
      "2024"
    ],
    "hot": 3,
    "related": [
      "q_laser"
    ],
    "tags": [
      "激光",
      "二能级"
    ]
  },
  {
    "id": "exp_grating",
    "ch": 4,
    "kind": "experiment",
    "title": "光栅分光/分辨实验",
    "plain": "用光栅看谱线；分辨钠双线；R=mN；缺级；斜入射。",
    "conditions": "平面光栅、远场/透镜焦面；级次 m、缝数 N。",
    "why": "多缝主极大 + 单缝包络；分辨由 R=mN。",
    "example": "2023 Q17、2024 Q15、2025 Q17。",
    "pitfall": "d 是缝距；刻线密度；缺级；闪耀角。",
    "years": [
      "2023",
      "2024",
      "2025"
    ],
    "hot": 4,
    "related": [
      "d_grating",
      "d_blazed",
      "d_res"
    ],
    "lab": "grating",
    "fig": "figs/fig8-grating-orders.png",
    "tags": [
      "实验",
      "光栅"
    ]
  },
  {
    "id": "exp_fp",
    "ch": 3,
    "kind": "experiment",
    "title": "FP 多光束干涉实验",
    "plain": "两块高反射镜夹腔；透射锐峰；用于滤光/光谱；高反射提高细度。",
    "conditions": "平行、高反射、近正入射；N 有效光束。",
    "why": "多光束相长；相邻相位 2πm。",
    "example": "2023 Q16、2024 Q13、2025 Q15。",
    "pitfall": "R 强度反射率；FSR；腔内 n；膜厚漂移。",
    "years": [
      "2023",
      "2024",
      "2025"
    ],
    "hot": 4,
    "related": [
      "i_fp",
      "i_filter",
      "i_fsr"
    ],
    "tags": [
      "实验",
      "FP"
    ]
  },
  {
    "id": "me_mastery",
    "ch": 0,
    "kind": "method",
    "title": "掌握度标准",
    "plain": "L1 看懂答案；L2 合上答案会做标准题；L3 改一个条件还会；L4 能讲清为什么。",
    "conditions": "五个核心模型目标 L3；低频 L1/L2。",
    "why": "考试变式/换条件；只背不算“灵活”。",
    "pitfall": "只看视频/抄答案停在 L1；要合上书重做。",
    "hot": 5,
    "related": [
      "me_steps",
      "me_err"
    ],
    "tags": [
      "方法",
      "掌握"
    ]
  },
  {
    "id": "me_exam",
    "ch": 0,
    "kind": "method",
    "title": "考场上怎么分配时间",
    "plain": "先做选择/填空 30–40 分钟；计算只选一道最熟；其余写公式；5 分钟检查。",
    "conditions": "5 套卷结构：35–40 客观 + 5 计算。",
    "why": "客观题短、可拿；计算题步骤分。",
    "pitfall": "五道计算全做→时间不够；在一道上耗 20 分钟。",
    "hot": 5,
    "related": [
      "me_60",
      "me_papers"
    ],
    "tags": [
      "方法",
      "考场"
    ]
  },
  {
    "id": "m_ft_pairs",
    "ch": 8,
    "kind": "math",
    "title": "常用傅里叶变换对",
    "plain": "矩形↔sinc；高斯↔高斯；cos(2πf0x)↔三根线；δ/梳状↔梳状。",
    "formula": "$\\\\mathrm{rect}(x)\\\\leftrightarrow\\\\mathrm{sinc}(u),\\\\quad \\\\cos(2\\\\pi f_0x)\\\\leftrightarrow\\\\frac12[\\\\delta(u-f_0)+\\\\delta(u+f_0)]$",
    "conditions": "傅里叶变换约定/归一化；分布意义。",
    "why": "单缝/正弦光栅/4f 的频谱。",
    "example": "作业第 6 组；单缝 sinc；正弦光栅三线。",
    "pitfall": "归一化/2π 约定；强度谱多出差频/倍频；别把场/强度混。",
    "hot": 3,
    "related": [
      "f_ft",
      "f_sine"
    ],
    "tags": [
      "傅里叶",
      "常用对"
    ]
  },
  {
    "id": "d_xray",
    "ch": 4,
    "kind": "model",
    "title": "X 射线波带片",
    "plain": "X 射线折射率≈1，透镜难；波带片用奇/偶半波带透明/不透明或相位差 π，把 X 射线聚焦。",
    "formula": "$r_k^2=k\\\\lambda f$",
    "conditions": "近轴、波带片；奇带透明/相位反转；X 射线 λ 短、f 可选。",
    "why": "半波带同相叠加；主焦点 f，次焦点 f/3,f/5...",
    "example": "2023 Q14：λ=50nm、f=200mm；透光带内外半径；1600 倍需 N=400?；可见光能否？",
    "pitfall": "带数/透明/相位；主焦点与次焦点；可见光波长与带片尺寸匹配。",
    "years": [
      "2023"
    ],
    "hot": 4,
    "related": [
      "d_zone",
      "der_zone"
    ],
    "lab": "zone",
    "fig": "figs/zones.png",
    "tags": [
      "X射线",
      "波带片"
    ]
  },
  {
    "id": "q_f",
    "ch": 1,
    "kind": "quantity",
    "title": "焦距 f",
    "plain": "透镜/球面镜的焦距：物在无穷远时像的位置；薄透镜 1/f 由曲率和折射率决定；球面镜 f=R/2。",
    "formula": "$\\frac1s+\\frac1{s'}=\\frac1f$",
    "conditions": "傍轴；薄透镜/球面镜；符号约定。",
    "why": "焦距是光学系统的“会聚/发散强度”。",
    "example": "2021 Q11 f=-30cm；2025 Q7 f=-0.70m。",
    "pitfall": "凹/凸、水中焦距、透镜组 f 的合成；焦距不是物距。",
    "hot": 4,
    "related": [
      "g_lens",
      "g_mirror"
    ],
    "tags": [
      "焦距",
      "物理量"
    ]
  },
  {
    "id": "q_N",
    "ch": 4,
    "kind": "quantity",
    "title": "缝数/刻线总数 N",
    "plain": "N 缝/光栅的缝数或总刻线数；光栅 N=宽度×刻线密度；分辨 R=mN。",
    "formula": "$N=W\\cdot n_{\\rm lines},\\quad R=mN$",
    "conditions": "等距 N 缝；光栅总刻线数；有效照明。",
    "why": "N 越大主极大越锐，分辨越高。",
    "example": "2023 Q17 N=9×10^5?；2024 Q15 N=500。",
    "pitfall": "N 不是级次 m；刻线密度是线/mm；分辨 R=mN。",
    "hot": 4,
    "related": [
      "d_grating",
      "d_res"
    ],
    "tags": [
      "N",
      "光栅"
    ]
  },
  {
    "id": "q_a",
    "ch": 4,
    "kind": "quantity",
    "title": "缝宽 a",
    "plain": "单缝/每条缝的宽度；单缝包络由 a 决定；d/a 决定缺级。",
    "formula": "$a\\sin\\theta=m\\lambda\\ (\\text{极小})$",
    "conditions": "单缝/多缝的缝宽；d 为缝距。",
    "why": "a 决定单缝包络；d 决定多缝主极大。",
    "example": "2021 Q2、2024 Q2；光栅缺级。",
    "pitfall": "a/d 混；a 是缝宽不是缝距。",
    "hot": 4,
    "related": [
      "d_single",
      "d_missing"
    ],
    "tags": [
      "缝宽",
      "物理量"
    ]
  },
  {
    "id": "q_d",
    "ch": 4,
    "kind": "quantity",
    "title": "光栅常数 d / 膜厚 d",
    "plain": "光栅相邻缝距 d（=1/刻线密度）；薄膜/腔内厚度 d；同一字母不同场景，看上下文。",
    "formula": "$d=\\frac1{n_{\\rm lines}}$",
    "conditions": "光栅：d 为缝距；薄膜：d 为膜厚；不要混。",
    "why": "光栅方程用 d；薄膜光程差用 d。",
    "example": "2023 Q17 d 由 d sin30=2×600nm；2023 Q16 h=550nm。",
    "pitfall": "d 随上下文变；刻线密度要取倒数；膜厚 h/d 不要混。",
    "hot": 4,
    "related": [
      "d_grating",
      "i_thin"
    ],
    "tags": [
      "d",
      "物理量"
    ]
  },
  {
    "id": "q_R",
    "ch": 4,
    "kind": "quantity",
    "title": "分辨本领 R / 反射率 R",
    "plain": "分辨 R=λ/Δλ=mN；反射率 R 是光强比；同一字母，两种含义。",
    "formula": "$R_{\\rm res}=mN,\\quad R_{\\rm refl}=\\frac{I_r}{I_i}$",
    "conditions": "光栅分辨/圆孔；膜/镜的反射率。",
    "why": "分辨是“分清两条线”；反射率是“反射多少光”。",
    "example": "2023 Q17 R=mN；2023 Q16 银膜 R=0.95。",
    "pitfall": "不要混；分辨 R 无量纲；反射率 0–1。",
    "hot": 3,
    "related": [
      "d_res",
      "i_fp"
    ],
    "tags": [
      "分辨",
      "物理量"
    ]
  },
  {
    "id": "q_eV",
    "ch": 7,
    "kind": "quantity",
    "title": "eV 与 J",
    "plain": "1 eV=1.60×10⁻¹⁹ J；光电/量子题常用 eV。",
    "formula": "$1\\ \\mathrm{eV}=1.60\\times10^{-19}\\ \\mathrm J$",
    "conditions": "能量单位换算；h 用 J·s。",
    "why": "课堂/题常给 eV，公式用 SI 时要换。",
    "example": "2023 Q5 30eV/10eV；2021 Q9 黑体。",
    "pitfall": "eV 不是电压；1eV 对应 1.6e-19J；hν 用 J。",
    "hot": 3,
    "related": [
      "q_photo",
      "q_photon"
    ],
    "tags": [
      "能量",
      "单位"
    ]
  },
  {
    "id": "q_theta",
    "ch": 0,
    "kind": "quantity",
    "title": "角度/弧度",
    "plain": "干涉/衍射角 θ 用弧度；sinθ 小角≈θ；度/弧度换算。",
    "formula": "$1^\\circ=\\frac{\\pi}{180}\\ \\mathrm{rad}$",
    "conditions": "从法线量；θ 与 i 对应；小角。",
    "why": "相位/光程用弧度；题目有时给度。",
    "example": "2023 Q17 30°；2025 Q8 53.1°。",
    "pitfall": "度/弧度混；从法线/界面；全反射角。",
    "hot": 3,
    "related": [
      "m_units"
    ],
    "tags": [
      "角度",
      "物理量"
    ]
  },
  {
    "id": "w_standing",
    "ch": 2,
    "kind": "concept",
    "title": "驻波/相向波叠加",
    "plain": "两列同频、同偏振、相向传播的波叠加成驻波：E=2E0coskx cosωt；波节/波腹。",
    "formula": "$E=2E_0\\cos kx\\cos\\omega t$",
    "conditions": "同频、等幅、相向、同偏振。",
    "why": "相干叠加的驻波解；节点处始终为零。",
    "example": "复习指导/教材；5 套期末不作为主计算。",
    "pitfall": "不是所有相向波都驻波（要等幅同频同偏振）；驻波不传播能量。",
    "hot": 2,
    "related": [
      "w_complex"
    ],
    "tags": [
      "驻波",
      "波动"
    ]
  },
  {
    "id": "d_angular",
    "ch": 4,
    "kind": "formula",
    "title": "光栅角色散",
    "plain": "dθ/dλ=m/(d cosθ)；角色散越大，同样 Δλ 分得越开。",
    "formula": "$\\frac{d\\theta}{d\\lambda}=\\frac{m}{d\\cos\\theta}$",
    "conditions": "光栅、固定级次；近主极大；小角/近似。",
    "why": "对光栅方程求导；m 越大/ d 越小色散越大。",
    "example": "2023 Q17 色散/分辨；2024 Q15。",
    "pitfall": "与分辨 R=mN 不同；色散是“分得开”，分辨是“分得清”；cosθ。",
    "hot": 3,
    "related": [
      "d_grating",
      "d_res"
    ],
    "tags": [
      "色散",
      "光栅"
    ]
  },
  {
    "id": "me_review",
    "ch": 0,
    "kind": "method",
    "title": "1/3/7 天回看",
    "plain": "新学当天、第 3 天、第 7 天各回看一次；只回看错题/未掌握；每次先合上书。",
    "conditions": "间隔重复；按“未掌握”筛选；不要重抄。",
    "why": "遗忘曲线；间隔检索比重复阅读有效。",
    "example": "每天 10 分钟；D1/D3/D7。",
    "pitfall": "只看不写＝无效；错题本不是抄答案；间隔别拖到 14 天。",
    "hot": 5,
    "related": [
      "me_err",
      "me_mastery"
    ],
    "tags": [
      "方法",
      "复习"
    ]
  },
  {
    "id": "g_optical_path",
    "ch": 1,
    "kind": "concept",
    "title": "光程 OPL",
    "plain": "光程是介质折射率乘几何路程：OPL=∫n ds；相位差 δ=2πΔ/λ。",
    "formula": "$\\mathrm{OPL}=\\int n\\,ds,\\quad \\delta=\\frac{2\\pi}{\\lambda}\\Delta$",
    "conditions": "同一频率；沿光线路径积分；真空 n=1。",
    "why": "把介质中的波长变化折算成真空中的等效路程；费马原理/干涉都用它。",
    "example": "薄膜、迈克尔逊、牛顿环、光栅都先写光程差。",
    "pitfall": "光程≠几何路程；n 乘路程；不要再用介质中 λ 算相位。",
    "hot": 5,
    "related": [
      "g_fermat",
      "q_delta",
      "w_phase"
    ],
    "tags": [
      "光程",
      "几何"
    ]
  },
  {
    "id": "g_fiber",
    "ch": 1,
    "kind": "model",
    "title": "光纤/全反射传光",
    "plain": "纤芯 n1>包层 n2；光线在界面全反射；数值孔径 NA=√(n1²−n2²)。",
    "formula": "$\\mathrm{NA}=\\sqrt{n_1^2-n_2^2}$",
    "conditions": "阶跃光纤、子午光线；界面全反射；n1>n2。",
    "why": "全反射把光限制在纤芯；NA 决定可接收的最大入射角。",
    "example": "2021/复习指导；旧站全反射。",
    "pitfall": "不是所有入射光都在芯内全反射；NA 由 n1/n2；通信波段要低损耗。",
    "hot": 3,
    "related": [
      "g_tir",
      "g_snell"
    ],
    "tags": [
      "光纤",
      "全反射"
    ]
  },
  {
    "id": "g_sph_refrac",
    "ch": 1,
    "kind": "formula",
    "title": "单球面折射",
    "plain": "物方 n1、像方 n2、球面半径 R：n1/s+n2/s′=(n2−n1)/R。",
    "formula": "$\\frac{n_1}{s}+\\frac{n_2}{s'}=\\frac{n_2-n_1}{R}$",
    "conditions": "傍轴、单球面、物/像沿主光轴；R 符号按约定。",
    "why": "球面边界相位匹配/折射定律的傍轴展开；两次球面合成薄透镜。",
    "example": "水球/水中透镜/厚透镜的基础。",
    "pitfall": "n1/n2 位置；R 符号；s/s′ 不能同时当正。",
    "hot": 4,
    "related": [
      "g_lens",
      "g_medium"
    ],
    "tags": [
      "球面折射",
      "几何"
    ]
  },
  {
    "id": "g_lensmaker",
    "ch": 1,
    "kind": "formula",
    "title": "制镜者公式",
    "plain": "薄透镜在空气中：1/f=(n−1)(1/R1−1/R2)；两侧介质不同用一般式。",
    "formula": "$\\frac1f=(n-1)\\left(\\frac1{R_1}-\\frac1{R_2}\\right)$",
    "conditions": "薄透镜、傍轴、两侧空气；R1/R2 符号约定。",
    "why": "两个球面折射相加；厚度忽略。",
    "example": "2021 Q11 凹透镜；2023 Q13 水中透镜。",
    "pitfall": "水中 nL/n 不是空气；R 符号；厚透镜不能用。",
    "hot": 4,
    "related": [
      "g_lens",
      "g_medium"
    ],
    "tags": [
      "制镜",
      "焦距"
    ]
  },
  {
    "id": "i_wedge",
    "ch": 3,
    "kind": "model",
    "title": "楔形膜/劈尖等厚干涉",
    "plain": "薄膜厚度线性变化；同一条纹=相同厚度；条纹间距 L=λ/(2nα)（正入射）。",
    "formula": "$L\\approx\\frac{\\lambda}{2n\\alpha}$",
    "conditions": "薄楔、近正入射、α 小；反射光；半波损失另判。",
    "why": "等厚干涉；厚度每变 λ/(2n) 差一个条纹。",
    "example": "2023 Q16? 楔形膜；作业/复习指导。",
    "pitfall": "α 是楔角；膜内 n；半波损失；不是所有楔形都等间距（大角）。",
    "hot": 4,
    "related": [
      "i_thin",
      "i_equal"
    ],
    "fig": "figs/fig16-thin-film.png",
    "tags": [
      "劈尖",
      "等厚"
    ]
  },
  {
    "id": "i_equal",
    "ch": 3,
    "kind": "condition",
    "title": "等倾 vs 等厚干涉",
    "plain": "等倾：同一倾角 i 的光同一条纹（厚度均匀、面光源）；等厚：同一膜厚同一条纹（厚度变化、正入射）。",
    "conditions": "薄膜；等倾看 i、等厚看 d；迈克尔逊/FP 常是等倾，牛顿/劈尖/楔形是等厚。",
    "why": "2nd cos r 对 r 或 d 的依赖不同。",
    "example": "牛顿环/楔形=等厚；迈克尔逊圆环=等倾。",
    "pitfall": "牛顿环不是等倾；迈克尔逊不一定是等厚；看光源/膜厚。",
    "hot": 4,
    "related": [
      "i_thin",
      "i_wedge",
      "i_michelson"
    ],
    "tags": [
      "等倾",
      "等厚"
    ]
  },
  {
    "id": "d_oblique_single",
    "ch": 4,
    "kind": "model",
    "title": "斜入射单缝",
    "plain": "入射角 θ0、衍射角 θ：a(sinθ±sinθ0)=mλ；正负号按两侧。",
    "formula": "$a(\\sin\\theta\\pm\\sin\\theta_0)=m\\lambda$",
    "conditions": "单缝、平面波斜入射、远场；θ/θ0 从法线量。",
    "why": "缝上各点附加相位 kx sinθ0；衍射积分平移。",
    "example": "作业第 1 组；旧站斜入射单缝。",
    "pitfall": "斜入射的中央/零级不在θ=0；符号；能流。",
    "hot": 3,
    "related": [
      "d_single",
      "d_oblique_grating"
    ],
    "fig": "figs/fig1-slant-slit.png",
    "tags": [
      "斜入射",
      "单缝"
    ]
  },
  {
    "id": "d_oblique_grating",
    "ch": 4,
    "kind": "formula",
    "title": "斜入射光栅",
    "plain": "d(sinθ±sinθ0)=mλ；斜入射改变级次分布。",
    "formula": "$d(\\sin\\theta\\pm\\sin\\theta_0)=m\\lambda$",
    "conditions": "光栅、平面波斜入射、远场；θ0 为入射角。",
    "why": "相邻缝的附加相位 kd sinθ0；主极大条件。",
    "example": "作业第 2 组；2023 Q17 正入射。",
    "pitfall": "正负号；θ0 从法线；斜入射时缺级条件仍看 d/a。",
    "hot": 3,
    "related": [
      "d_grating",
      "d_oblique_single"
    ],
    "tags": [
      "斜入射",
      "光栅"
    ]
  },
  {
    "id": "d_fresnel_number",
    "ch": 4,
    "kind": "quantity",
    "title": "菲涅耳数",
    "plain": "N_F=a²/(λL)（孔径 a、距离 L）；N_F≫1 近场/菲涅耳，N_F≪1 远场/夫琅禾费。",
    "formula": "$N_F=\\frac{a^2}{\\lambda L}$",
    "conditions": "傍轴、均匀照明；a 为横向尺度/半径。",
    "why": "二次相位是否可忽略；近场/远场判据。",
    "example": "圆孔/半波带；2023 Q14。",
    "pitfall": "a 是半径还是直径；L 是距离；不是波带片 N。",
    "hot": 3,
    "related": [
      "d_fraun",
      "d_zone"
    ],
    "tags": [
      "菲涅耳数",
      "衍射"
    ]
  },
  {
    "id": "d_zone_foci",
    "ch": 4,
    "kind": "model",
    "title": "波带片次焦点",
    "plain": "波带片主焦点 f；次焦点 f/3、f/5、f/7…；级次越高越弱。",
    "formula": "$f_m=\\frac{f}{2m-1}\\quad(m=1,2,\\dots)$",
    "conditions": "波带片；主焦点 f；近轴；忽略吸收/相位。",
    "why": "奇/偶带同相；更高阶的带片相位条件也满足。",
    "example": "2023 Q14 X 射线波带片；2021 Q14 可见光。",
    "pitfall": "次焦点不是 f/2；带数/相位；X 射线波带片。",
    "hot": 4,
    "related": [
      "d_zone",
      "d_xray"
    ],
    "lab": "zone",
    "tags": [
      "波带片",
      "次焦点"
    ]
  },
  {
    "id": "p_fresnel_rhomb",
    "ch": 5,
    "kind": "model",
    "title": "菲涅耳菱形/全反射相移",
    "plain": "全反射时 s/p 分量相移不同；菲涅耳菱形让两次全反射产生 π/2 相移，等效四分之一波片。",
    "conditions": "全反射、适当入射角/菱形；n；两次反射。",
    "why": "全反射的 Fresnel 系数是复数；s/p 相位差。",
    "example": "教材/复习指导；5 套期末不为主计算。",
    "pitfall": "全反射也改变相位；不是“无相移”；角度/材料要匹配。",
    "hot": 2,
    "related": [
      "g_tir",
      "p_quarter"
    ],
    "tags": [
      "全反射",
      "相移"
    ]
  },
  {
    "id": "p_stokes",
    "ch": 5,
    "kind": "math",
    "title": "Stokes 参量",
    "plain": "S0=I0；S1,S2,S3 描述偏振；自然光 S0=1,S1=S2=S3=0；线偏振 S3=0。",
    "formula": "$\\vec S=(I,Q,U,V),\\quad S_0^2\\ge S_1^2+S_2^2+S_3^2$",
    "conditions": "准单色、平面波；偏振态统计；S3 为圆偏振。",
    "why": "把偏振态/强度/偏振度统一描述；Jones 是相干特例。",
    "example": "偏振光强/偏振度；教材扩展。",
    "pitfall": "S0 是总强度不是分量；自然光/部分偏振；S3 符号看旋向。",
    "hot": 2,
    "related": [
      "p_natural",
      "p_elliptic"
    ],
    "tags": [
      "Stokes",
      "偏振"
    ]
  },
  {
    "id": "me_quiz",
    "ch": 0,
    "kind": "method",
    "title": "16 题小测怎么用",
    "plain": "先闭卷 16 题；错题记“我以为/实际是/触发词”；隔天只重做错题；再回字典看对应词条。",
    "conditions": "小测覆盖 2021/22/23/25；不代表整卷；不是背答案。",
    "why": "快速暴露模型/条件判断；错题本。",
    "example": "每天 10–15 分钟；D5/D11 各一次。",
    "pitfall": "只看答案不重做；把 16 题当全部；不要抄解释。",
    "hot": 5,
    "related": [
      "me_err",
      "me_review"
    ],
    "tags": [
      "方法",
      "小测"
    ]
  },
  {
    "id": "f_4f_filter",
    "ch": 8,
    "kind": "model",
    "title": "4f 系统滤波",
    "plain": "频谱面放光阑：低通/高通/带通；物=FT→滤波→逆FT→像；卷积/相关。",
    "formula": "$U_{\\rm out}=\\mathcal F^{-1}\\{H(f_x,f_y)\\mathcal F\\{U_{\\rm in}\\}\\}$",
    "conditions": "薄透镜、傍轴、4f 结构；相干照明；滤波器 H。",
    "why": "频域乘法=空域卷积；高频对应边缘/细节。",
    "example": "作业第 5/6 组；4f 低频。",
    "pitfall": "4f 是两次 FT；频率坐标 u=x/(λf)；滤波后倒像/相位。",
    "hot": 2,
    "related": [
      "f_4f",
      "f_conv"
    ],
    "fig": "figs/fig17-4f-system.png",
    "tags": [
      "4f",
      "滤波"
    ]
  },
  {
    "id": "i_fp_peak",
    "ch": 3,
    "kind": "formula",
    "title": "FP 透射峰/Airy 函数",
    "plain": "透射率 T=1/[1+F sin²(δ/2)]，F=4R/(1−R)²；高反射→细锐峰；δ=2π·2nh cos i/λ。",
    "formula": "$T=\\frac1{1+F\\sin^2(\\delta/2)},\\quad F=\\frac{4R}{(1-R)^2}$",
    "conditions": "无损平行平面腔、高反射；R 为强度反射率；δ 为相邻光束相位差。",
    "why": "多光束干涉振幅求和；Airy 函数；F 越大越锐。",
    "example": "2023 Q16、2024 Q13、2025 Q15。",
    "pitfall": "R 是强度反射率；δ 是相位不是光程；T 峰=1（无损）。",
    "hot": 4,
    "related": [
      "i_fp",
      "i_fsr",
      "i_filter"
    ],
    "tags": [
      "FP",
      "Airy"
    ]
  }
];
