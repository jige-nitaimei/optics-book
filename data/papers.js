window.OPTICS_PAPERS = [
  {
    "year": "2021",
    "file": "papers/2021秋光学A期末考试试卷及答案.pdf",
    "answer": true,
    "structure": "10 选择/填空 + 5 计算",
    "calc": [
      "太空水球/空气泡",
      "迈克尔逊测星",
      "FP 干涉仪",
      "菲涅耳圆孔/波带片",
      "偏振光干涉"
    ],
    "note": "有参考答案与评分标准；最适合第一次完整对照。"
  },
  {
    "year": "2022",
    "file": "papers/2022秋光学A期末考试试题.pdf",
    "answer": false,
    "structure": "10 选择/填空 + 5 计算",
    "calc": [
      "厚透镜/双透镜",
      "FP 干涉仪",
      "菲涅耳波带片",
      "斜入射光栅",
      "偏振干涉"
    ],
    "note": "结构与 2021 相同；平移到 2025 前先做。"
  },
  {
    "year": "2023",
    "file": "papers/2023秋光学A期末考试试卷.pdf",
    "answer": false,
    "structure": "5 选择 + 7 填空 + 5 计算",
    "calc": [
      "水中透镜/镜子",
      "X 射线波带片",
      "石英尖劈偏振",
      "多层膜 FP 滤光片",
      "光栅/缺级/分辨"
    ],
    "note": "偏实验/工程场景；波带片、FP、偏振照常出。"
  },
  {
    "year": "2024",
    "file": "papers/2024秋光学A期末考试试卷.pdf",
    "answer": false,
    "structure": "5 选择 + 6 填空 + 5 计算",
    "calc": [
      "水深+薄透镜",
      "多层膜/增透",
      "圆孔半波带",
      "闪耀光栅",
      "偏振分束/迈克尔逊"
    ],
    "note": "圆孔半波带、光栅、偏振干涉组合；不能只练几何。"
  },
  {
    "year": "2025",
    "file": "papers/25FaOpticsAfinal.pdf",
    "answer": false,
    "structure": "6 选择 + 7 填空 + 5 计算",
    "calc": [
      "水中玻璃球",
      "肥皂膜",
      "迈克尔逊/相干",
      "薄膜+光栅+波带片",
      "杨氏双孔+偏振片"
    ],
    "note": "最新卷；适合最后模拟。"
  }
];
window.OPTICS_CALC = [
  {
    "id": "2021-11",
    "year": "2021",
    "no": 11,
    "title": "太空水球/空气泡",
    "model": "几何·双凹透镜",
    "fig": "figs/fig13-imaging.png",
    "prompt": "水球 R=10cm、空气泡 r=5cm、s=15cm、n=1.33；求像距/放大率/虚实正倒。",
    "key": "拆成两个 f=-30cm 凹透镜；s1=15→s1′=-10；第二透镜物距 20cm→s2′=-12；m=0.4；像在出射水膜左侧 12cm，正立虚像。",
    "answer": "s′=-12cm，m=0.4，正立虚像",
    "trap": "第二透镜物距要加间隔 2r；负 f；m 相乘。",
    "related": [
      "g_group",
      "g_medium",
      "g_lens"
    ]
  },
  {
    "id": "2021-12",
    "year": "2021",
    "no": 12,
    "title": "迈克尔逊测星/空间相干",
    "model": "干涉·可见度",
    "fig": "figs/michelson.png",
    "prompt": "双孔 d、屏距 L、两星角间距 θ；求屏上光强/可见度；D=6.1m、λ=550nm 能测最小角间距？",
    "key": "两星各自双孔干涉、强度非相干相加；V=|cos(πdθ/λ)|；第一次为 0：dθ=λ/2；θmin=λ/(2D)。",
    "answer": "θmin=λ/(2D)",
    "trap": "V=0 是条纹消失不是光强 0；两星非相干。",
    "related": [
      "i_star",
      "i_michelson",
      "w_coh"
    ]
  },
  {
    "id": "2021-13",
    "year": "2021",
    "no": 13,
    "title": "FP 干涉仪/分辨",
    "model": "干涉·多光束",
    "fig": "figs/fp.png",
    "prompt": "FP 腔长 h、介质 n；两谱线中心 λ/Δλ；证角距离比；λ=500nm、h=2.5mm，谱线同级错开 1/20；1000线/mm 光栅二级需多宽？",
    "key": "2nh cos i=mλ；δi/δi邻=2nh cos i/λ；Δλ=λ²/(2nh)×(1/20)=0.025nm；R=20000，D=10mm。",
    "answer": "R=20000，D≈10mm",
    "trap": "1/20 因子；光栅密度 1000线/mm；R=kN。",
    "related": [
      "i_fp",
      "i_fp_peak",
      "d_res"
    ]
  },
  {
    "id": "2021-14",
    "year": "2021",
    "no": 14,
    "title": "菲涅耳圆孔/波带片",
    "model": "衍射·半波带",
    "fig": "figs/zones.png",
    "prompt": "ρ=9mm、λ=600nm、L=15m；P 点亮暗与强度；波带片/透明膜相位补偿。",
    "key": "N=ρ²/(λL)=9（奇）→亮 4I0；奇数带透光 5 带→100I0；透明膜补 π 相移 d=λ/[2(n−1)]=600nm，9 带同相→324I0。",
    "answer": "N=9，亮；100I0；d=600nm 时 324I0",
    "trap": "N 是带数；透明膜是相位不是遮挡；I∝N²。",
    "related": [
      "d_zone",
      "der_zone",
      "d_zone_cond"
    ]
  },
  {
    "id": "2021-15",
    "year": "2021",
    "no": 15,
    "title": "偏振光干涉/波片",
    "model": "偏振·波片",
    "fig": "figs/polarization.png",
    "prompt": "N1/N2 正交，C1 d=0.0179mm、C2 d=0.0358mm；λ=650nm；判断波片、各位置偏振/强度。",
    "key": "δ=2π(ne−no)d/λ；C1=π/2（四分之一波片），C2=π（半波片）；N2 后线偏振，强度按投影。",
    "answer": "C1=λ/4，C2=λ/2；N2 后线偏振",
    "trap": "波片≠偏振片；半波/四分之一看 δ；N2 检偏。",
    "related": [
      "p_wave",
      "p_half",
      "p_quarter",
      "p_polarization"
    ]
  },
  {
    "id": "2022-11",
    "year": "2022",
    "no": 11,
    "title": "两个正透镜/厚透镜",
    "model": "几何·双透镜",
    "fig": "figs/fig13-imaging.png",
    "prompt": "两个相同正透镜 f，相距 f/2；求像方焦点/焦距。",
    "key": "逐次成像/ABCD 矩阵；第二透镜物距=f/2−s1′；平行光入射求像方焦点。",
    "answer": "用矩阵/逐次成像求等效焦点",
    "trap": "间距 f/2；不是 f+f；矩阵顺序。",
    "related": [
      "g_group",
      "m_abcd",
      "g_lens"
    ]
  },
  {
    "id": "2022-12",
    "year": "2022",
    "no": 12,
    "title": "FP 腔长/纵模/线宽",
    "model": "干涉·多光束",
    "fig": "figs/fp.png",
    "prompt": "腔长 5cm、空气、λ=600nm；中心级次、纵模间隔；R=0.98，倾角 1°环宽；最小分辨；温度漂移。",
    "key": "m=2h/λ；Δν=c/(2h)；R=.98 得细度/线宽；Δλ/λ=Δh/h。",
    "answer": "m≈166667，FSR=3.0GHz；用 R=.98 代入线宽",
    "trap": "腔长 h 往返 2h；Δh/h 相对变化。",
    "related": [
      "i_fp",
      "i_fsr",
      "i_fp_peak"
    ]
  },
  {
    "id": "2022-13",
    "year": "2022",
    "no": 13,
    "title": "波带片/主焦点",
    "model": "衍射·波带片",
    "fig": "figs/zones.png",
    "prompt": "λ=600nm，f=400mm；第一半波带半径；10000I0 所需有效半径；透明膜相位；点源 500mm 成像。",
    "key": "r_k²=kλf；I≈N²·4I0；10000I0 需 N=50（奇）；点源 1/R+1/b=1/f。",
    "answer": "r1=√(λf)；点源像距由 1/R+1/b=1/f",
    "trap": "N 是透光奇数带数还是总带数；点源用 R/b。",
    "related": [
      "d_zone",
      "d_zone_foci",
      "der_zone"
    ]
  },
  {
    "id": "2022-14",
    "year": "2022",
    "no": 14,
    "title": "斜入射光栅/线色散",
    "model": "衍射·光栅",
    "fig": "figs/fig8-grating-orders.png",
    "prompt": "λ=500nm，θ0=30° 同侧；d=1.5μm，a=0.5μm，f=50cm；主极大/角；4级线色散；分辨 500/500.125；5级最小 θ0。",
    "key": "d(sinθ±sinθ0)=mλ；同侧用减号；缺级 d/a=3；R=mN=λ/Δλ；线色散 f·dθ/dλ。",
    "answer": "m 范围与级次由不等式求；R 给 N；5级需更大 θ0",
    "trap": "斜入射符号；同侧/异侧；d/a=3 缺级。",
    "related": [
      "d_oblique_grating",
      "d_grating",
      "d_missing",
      "d_angular"
    ]
  },
  {
    "id": "2022-15",
    "year": "2022",
    "no": 15,
    "title": "石英晶体偏振干涉",
    "model": "偏振·波片",
    "fig": "figs/polarization.png",
    "prompt": "P1/P2 正交，石英光轴与 x 轴夹 α，厚度 d；推导 P2 透射强度；最大值/最小厚度；d=0.161mm。",
    "key": "δ=2π(ne−no)d/λ；I=I0 sin²2α sin²(δ/2)；最大 α=45°、δ=(2k+1)π。",
    "answer": "α=45°，d_min=λ/[2(ne−no)]",
    "trap": "α 是光轴与起偏器夹角；正交检偏。",
    "related": [
      "p_polarization",
      "p_wave"
    ]
  },
  {
    "id": "2023-13",
    "year": "2023",
    "no": 13,
    "title": "水中透镜/平面镜",
    "model": "几何·介质/反射",
    "fig": "figs/fig13-imaging.png",
    "prompt": "空气中 f=5cm 透镜放水箱；水面 60cm，透镜距底 50cm，镜在底；点源在水面上 50cm；求水中 f、像、最终距离。",
    "key": "先求水中 f；逐面：水→透镜→镜→透镜→水；像距接力、m 相乘。",
    "answer": "逐面接力，注意反射/两次水界面",
    "trap": "f 在介质中变；反射镜使光反向；物/像距离按光路。",
    "related": [
      "g_medium",
      "g_group",
      "g_mirror"
    ]
  },
  {
    "id": "2023-14",
    "year": "2023",
    "no": 14,
    "title": "X 射线波带片",
    "model": "衍射·波带片",
    "fig": "figs/zones.png",
    "prompt": "λ=50nm，f=200mm，奇数带透光；第 n 带半径；1600I0 有效半径；次焦点；可见光 500nm/介质 n=2。",
    "key": "r_k²=kλf；I∝N²；次焦点 f/(2m−1)；介质中 λ′=λ/n。",
    "answer": "主焦点 f/3；介质中像距/焦距按 n 变",
    "trap": "有效半径由带数 N 求 r_k；次焦点是 f/3。",
    "related": [
      "d_xray",
      "d_zone_foci",
      "d_zone"
    ]
  },
  {
    "id": "2023-15",
    "year": "2023",
    "no": 15,
    "title": "石英尖劈/偏振干涉",
    "model": "偏振·楔形",
    "fig": "figs/polarization.png",
    "prompt": "α=0.5° 石英尖劈置于正交尼科耳间，光轴平行棱且与偏振成 45°；λ=656.3nm；图样/光电计数 30Hz/转 90°/转 45°。",
    "key": "I=I0 sin²(δ/2)，δ=2π(ne−no)d/λ；厚度线性→直条纹；条纹数=计数；转 90° 正交变平行，图样互补。",
    "answer": "直条纹；I=0 暗纹；条纹间距由 δ 随厚度",
    "trap": "α 小；正交/平行检偏；光轴夹角。",
    "related": [
      "p_polarization",
      "i_wedge",
      "p_wave"
    ]
  },
  {
    "id": "2023-16",
    "year": "2023",
    "no": 16,
    "title": "多层膜 FP 滤光片",
    "model": "干涉·多光束",
    "fig": "figs/fp.png",
    "prompt": "膜 n=1.6、h=5.5×10⁻⁷m，银膜 R=0.95；可见光最强谱线/线宽/漂移/透射或反射观测哪个准。",
    "key": "2nh cos i=mλ；可见光内 m；线宽 Δλ≈λ²(1−R)/(2πnh√R)；漂移 Δλ/λ=Δh/h；透射峰更锐。",
    "answer": "m 取整数；线宽/漂移用相对量",
    "trap": "R 强度反射率；m 整数；观测透射峰；高反膜吸收。",
    "related": [
      "i_filter",
      "i_fp_peak",
      "i_fp"
    ]
  },
  {
    "id": "2023-17",
    "year": "2023",
    "no": 17,
    "title": "光栅/缺级/分辨",
    "model": "衍射·光栅",
    "fig": "figs/fig8-grating-orders.png",
    "prompt": "白光 30° 处 600nm 二级；Δλ=0.005nm 可分辨；400nm 主极大看不到；求 d、宽度、最小缝宽；590nm 斜入射 −30° 级数；胶片每 mm 线数。",
    "key": "d sin30=2×600nm→d=2.4μm；R=λ/Δλ=mN；400nm 缺级→d/a；斜入射 d(sinθ±sinθ0)=mλ；胶片分辨=色散×f。",
    "answer": "d=2.4μm；缺级 d/a=整数；逐项求",
    "trap": "缺级是 400nm 主极大；30°；斜入射 −30°；胶片空间分辨。",
    "related": [
      "d_grating",
      "d_missing",
      "d_oblique_grating",
      "d_angular"
    ]
  },
  {
    "id": "2024-12",
    "year": "2024",
    "no": 12,
    "title": "水深+薄透镜",
    "model": "几何·介质/成像",
    "fig": "figs/fig13-imaging.png",
    "prompt": "水 4cm，硬币在杯底，上方 f=30cm 透镜；透过透镜看硬币像在原处；求透镜距水面高度。",
    "key": "水层视深 s=h/n=3cm；再经透镜成虚像；像在硬币原处；按 s+像距求。",
    "answer": "由视深+薄透镜；注意空气层高度",
    "trap": "视深 h/n；透镜到水面+水深；虚像符号。",
    "related": [
      "g_lens",
      "g_medium",
      "q_n"
    ]
  },
  {
    "id": "2024-13",
    "year": "2024",
    "no": 13,
    "title": "多层膜/增透膜",
    "model": "干涉·薄膜",
    "fig": "figs/fig16-thin-film.png",
    "prompt": "空气/玻璃 1.5/水 1.33，自然光 795nm；水中功率；外/内壁 n=1.2 增透膜最小厚度；多次干涉后透射率。",
    "key": "逐界面 Fresnel；单层增透 d=λ/(4n) 且 2nd=λ/2；多层用 R/T 递推。",
    "answer": "d=λ/(4n) 每侧；透射率用界面/多次干涉",
    "trap": "半波损失；n1.2 不是玻璃；外/内壁介质不同。",
    "related": [
      "i_antireflection",
      "i_thin",
      "i_half"
    ]
  },
  {
    "id": "2024-14",
    "year": "2024",
    "no": 14,
    "title": "圆孔半波带",
    "model": "衍射·菲涅耳",
    "fig": "figs/zones.png",
    "prompt": "点源 R=b=1m，圆孔 D=2mm，λ=500nm；N/I(P)；黑白/相位波带片。",
    "key": "1/R+1/b=Nλ/ρ²；ρ=1mm；N=4；偶→轴上 I=0（理想）；黑白/相位按振幅和。",
    "answer": "N=4（偶）→轴上暗；波带片按 N/相位增强",
    "trap": "圆孔/圆屏/波带片；偶暗；ρ 是半径。",
    "related": [
      "d_zone",
      "d_zone_cond",
      "der_zone"
    ]
  },
  {
    "id": "2024-15",
    "year": "2024",
    "no": 15,
    "title": "闪耀光栅/钠双线",
    "model": "衍射·闪耀光栅",
    "fig": "figs/fig8-grating-orders.png",
    "prompt": "钠 589.0/589.6nm；N=500，d=1μm；光栅方程/角分辨/半角宽/最小分辨/闪耀角。",
    "key": "d sinθj=jλ；R=jN；半角宽 Δθ=λ/(Nd cosθ)；分辨需 j≥λ/(NΔλ)；闪耀 2d sinθB=jλ。",
    "answer": "j_min=ceil(λ/(NΔλ))；θB=arcsin(jλ/(2d))",
    "trap": "N=500 固定；j_min 取整；闪耀角与 j 级。",
    "related": [
      "d_blazed",
      "d_grating",
      "d_res"
    ]
  },
  {
    "id": "2024-16",
    "year": "2024",
    "no": 16,
    "title": "PBS/磁致旋光/迈克尔逊",
    "model": "偏振·干涉",
    "fig": "figs/michelson.png",
    "prompt": "自然光经 P1→PBS→R1/R2（Faraday 45°）→M1/M2→PBS→P2；λ=600nm，Δλ=3nm；问全部到 P2？移动 M1 到 I=0/近不变的最小距离。",
    "key": "Faraday 旋转非互易；反射后 45°+45°→90°→PBS 全到 P2；P2 后可相干；I=I0/2 到 0 按往返相位；Lc=λ²/Δλ。",
    "answer": "Faraday 不抵消；2d 移 λ/2 到暗；相干长度限制",
    "trap": "Faraday 往返不抵消；PBS 分/合；I0/2→0 的距离。",
    "related": [
      "p_pbs",
      "i_michelson",
      "w_coh"
    ]
  },
  {
    "id": "2025-14",
    "year": "2025",
    "no": 14,
    "title": "水中玻璃球/空气泡",
    "model": "几何·双透镜",
    "fig": "figs/fig13-imaging.png",
    "prompt": "水 n=1.33，玻璃球 R=20cm、空气泡 r=15cm、n玻璃=1.5、物距 l=20cm；求像/放大率/虚实；装满水？",
    "key": "按水-玻璃-空气-玻璃-水多层球面折射或近似薄透镜；f 由各界面 n；装满水空气泡消失→折射率差变。",
    "answer": "逐面/薄透镜近似；装满水改变折射率差",
    "trap": "玻璃 n1.5；内外水；空气泡 r；装满水后 f 改变。",
    "related": [
      "g_sph_refrac",
      "g_medium",
      "g_group"
    ]
  },
  {
    "id": "2025-15",
    "year": "2025",
    "no": 15,
    "title": "肥皂膜/白光",
    "model": "干涉·薄膜",
    "fig": "figs/fig16-thin-film.png",
    "prompt": "肥皂膜 n=4/3；600nm 正入射反射极大/极小 I/I0；视线 30°、550nm 绿色，膜最小厚度。",
    "key": "两界面反射一次半波？光程差 2nd cos r；极大/极小；d≈λ/[4n cos r] 等。",
    "answer": "反射 I/I0 由振幅 r；d_min 按 λ/(4n cos r)",
    "trap": "肥皂膜两侧空气；半波损失；30° 是法线与视线。",
    "related": [
      "i_thin",
      "i_half",
      "i_white"
    ]
  },
  {
    "id": "2025-16",
    "year": "2025",
    "no": 16,
    "title": "迈克尔逊/线宽/环",
    "model": "干涉·相干",
    "fig": "figs/michelson.png",
    "prompt": "780nm，线宽 100kHz；初始 10 亮环、中心亮，M1 移动吞/吐 8 环，后余 5 亮环；求 Lc/移动距离/中心级/第5环角半径。",
    "key": "Lc=c/Δν；镜动 d=Δm λ/2；中心级 m=2d/λ；2d cos i=mλ。",
    "answer": "Lc=c/Δν；Δd=8λ/2；中心级由初始环/级",
    "trap": "镜动 d=λ/2；吞/吐；线宽 Hz→Lc。",
    "related": [
      "i_michelson",
      "w_coh",
      "i_white"
    ]
  },
  {
    "id": "2025-17",
    "year": "2025",
    "no": 17,
    "title": "多层膜+光栅+波带片",
    "model": "干涉/衍射·综合",
    "fig": "figs/zones.png",
    "prompt": "LiNbO3 薄膜 h=4×10⁻⁷m、n=2.1、R=0.998；可见光透射峰；1cm、300线/mm 光栅能否分辨；短波圆孔 ρ=0.8mm 一个半波带求 r0；电极 Δn 后变化。",
    "key": "2nh=mλ 可见光峰；R=mN=λ/Δλ；圆孔 N=1 求 r0；电压 Δn→相位。",
    "answer": "峰数量按 m 整数；分辨看 R；r0=ρ²/(Nλ)",
    "trap": "R=0.998；n=2.1；光栅分辨需 R；圆孔 N=1。",
    "related": [
      "i_filter",
      "d_grating",
      "d_zone",
      "p_pbs"
    ]
  },
  {
    "id": "2025-18",
    "year": "2025",
    "no": 18,
    "title": "杨氏双孔+偏振片",
    "model": "干涉·偏振",
    "fig": "figs/polarization.png",
    "prompt": "d=0.4mm、屏 2m、700nm；条纹间距/倍数；S 后 P1/P2、S1/S2 后 P1/P2 与 P 夹 θ；I最大/最小/消失条件。",
    "key": "β=λL/d；自然光先乘 1/2；双孔后 P1/P2 投影，I∝cos²θ；可见度=|cosθ|；θ=90° 消失。",
    "answer": "β=3.5mm；θ=90° 条纹消失",
    "trap": "自然光 1/2；偏振投影；双孔偏振正交消失。",
    "related": [
      "d_double",
      "p_malus",
      "p_polarization"
    ]
  }
];
