window.OPTICS_CHAPTERS = [
  {
    "id": 0,
    "name": "通用/数学",
    "weight": "工具",
    "intro": "单位、傍轴、复数、相量、矩阵、傅里叶；这些不是单独大题，但每道题都在用。",
    "must": [
      "m_units",
      "m_paraxial",
      "w_complex",
      "m_abcd",
      "f_ft",
      "m_ft_pairs"
    ],
    "traps": [
      "pi_units",
      "f_low"
    ],
    "lab": null
  },
  {
    "id": 1,
    "name": "几何光学",
    "weight": "计算 5/5",
    "intro": "费马/Snell、单球面、薄透镜、介质中的透镜、水球/双透镜、球面镜、棱镜。先判符号/虚实。",
    "must": [
      "g_fermat",
      "g_snell",
      "g_lens",
      "g_medium",
      "g_group",
      "g_mirror"
    ],
    "traps": [
      "g_sign",
      "pi_units"
    ],
    "lab": "lens"
  },
  {
    "id": 2,
    "name": "波动光学基础",
    "weight": "支撑",
    "intro": "复振幅、相位差、可见度、相干、惠更斯；不单独出大题，但干涉/偏振全靠它。",
    "must": [
      "w_complex",
      "w_phase",
      "w_vis",
      "w_coh",
      "w_huygens",
      "w_phasor"
    ],
    "traps": [
      "pi_natural",
      "pi_half"
    ],
    "lab": null
  },
  {
    "id": 3,
    "name": "干涉",
    "weight": "计算 5/5",
    "intro": "半波损失、薄膜/牛顿、迈克尔逊/测星、FP；先写光程差，再判半波、再判亮暗。",
    "must": [
      "i_half",
      "i_thin",
      "i_newton",
      "i_michelson",
      "i_fp",
      "i_fsr"
    ],
    "traps": [
      "pi_half",
      "pi_michelson"
    ],
    "lab": "michelson"
  },
  {
    "id": 4,
    "name": "衍射",
    "weight": "计算 5/5",
    "intro": "单缝/双缝、N 缝/光栅/缺级/分辨、圆孔 Airy、半波带/波带片；a/d/ρ/N 四个字别混。",
    "must": [
      "d_single",
      "d_double",
      "d_nslit",
      "d_grating",
      "d_res",
      "d_zone"
    ],
    "traps": [
      "pi_single",
      "pi_zone"
    ],
    "lab": "grating"
  },
  {
    "id": 5,
    "name": "偏振",
    "weight": "计算 5/5",
    "intro": "自然光、马吕斯、布儒斯特、波片、双折射、旋光、偏振干涉；先问自然光还是线偏振。",
    "must": [
      "p_natural",
      "p_malus",
      "p_brewster",
      "p_wave",
      "p_half",
      "p_quarter",
      "p_biref"
    ],
    "traps": [
      "pi_natural",
      "p_pitfall"
    ],
    "lab": "polar"
  },
  {
    "id": 6,
    "name": "光的散射",
    "weight": "客观 5/5",
    "intro": "瑞利 1/λ⁴、米氏大颗粒、天空/夕阳/白云；不考计算但每年选择填空都有。",
    "must": [
      "s_ray",
      "s_mie",
      "s_sky",
      "s_cloud"
    ],
    "traps": [
      "s_ray",
      "s_mie"
    ],
    "lab": null
  },
  {
    "id": 7,
    "name": "光的量子性",
    "weight": "客观 5/5",
    "intro": "黑体/Wien/Stefan、光电/光子、激光/粒子数反转、吸收；公式短，拿分快。",
    "must": [
      "q_black",
      "q_wien",
      "q_stefan",
      "q_photo",
      "q_photon",
      "q_laser"
    ],
    "traps": [
      "pi_units",
      "q_twolevel"
    ],
    "lab": "blackbody"
  },
  {
    "id": 8,
    "name": "傅里叶/4f",
    "weight": "低频/作业",
    "intro": "空间频率、FT/卷积、透镜二次相位、4f、正弦光栅；5 套期末没当主计算，先认图不深刷。",
    "must": [
      "f_spatial",
      "f_ft",
      "f_conv",
      "f_lens",
      "f_4f",
      "f_sine"
    ],
    "traps": [
      "f_low",
      "pi_units"
    ],
    "lab": null
  }
];
