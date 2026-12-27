var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// ../catalog/catalog/manifests.json
var manifests_default = [
  {
    id: "glt_block_slide",
    name_tr: "Block Kayd\u0131rma Ge\xE7i\u015Fi",
    description_tr: "Block Kayd\u0131rma Ge\xE7i\u015Fi: ge\xE7i\u015F, kayd\u0131rma, yak\u0131nla\u015Fma temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "slide",
      "blocks",
      "grid",
      "directional",
      "zoom"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "kayd\u0131rma",
      "yak\u0131nla\u015Fma"
    ],
    keywords_en: [
      "blocks",
      "directional",
      "gl-transition",
      "grid",
      "slide",
      "transition",
      "zoom"
    ],
    moods: [
      "enerjik"
    ],
    purposes: [
      "ge\xE7i\u015F",
      "odak"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/BlockSlide.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "grid",
        label_tr: "grid",
        type: "float",
        default: [
          5,
          4
        ],
        keyframeable: true
      },
      {
        name: "direction",
        label_tr: "direction",
        type: "vec2",
        default: [
          1,
          0
        ],
        keyframeable: true
      },
      {
        name: "stagger",
        label_tr: "stagger",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 0.95
      },
      {
        name: "zoom",
        label_tr: "zoom",
        type: "float",
        default: 0.35,
        keyframeable: true,
        min: 0,
        max: 0.9
      },
      {
        name: "background",
        label_tr: "background",
        type: "vec4",
        default: [
          0,
          0,
          0,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 0.9
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/BlockSlide.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/BlockSlide.png",
    file_url: "shaders/sksl/BlockSlide.sksl",
    cache_policy: "bundled_seed",
    dedupe_hash: "6f9367fbe02a145c",
    version: "1.0.0"
  },
  {
    id: "glt_duotone_fade",
    name_tr: "Duotone Solma Ge\xE7i\u015Fi",
    description_tr: "Duotone Solma Ge\xE7i\u015Fi: ge\xE7i\u015F, karanl\u0131k temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "color",
      "duotone",
      "print",
      "poster",
      "gradient-map",
      "luminance"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "karanl\u0131k"
    ],
    keywords_en: [
      "color",
      "duotone",
      "gl-transition",
      "gradient-map",
      "luminance",
      "poster",
      "print",
      "transition"
    ],
    moods: [
      "karanl\u0131k"
    ],
    purposes: [
      "atmosfer"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/DuotoneFade.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "shadowInk",
        label_tr: "shadowInk",
        type: "vec4",
        default: [
          0.11,
          0.09,
          0.46,
          1
        ],
        keyframeable: true
      },
      {
        name: "highlightInk",
        label_tr: "highlightInk",
        type: "vec4",
        default: [
          1,
          0.45,
          0.62,
          1
        ],
        keyframeable: true
      },
      {
        name: "contrast",
        label_tr: "contrast",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "grain",
        label_tr: "grain",
        type: "float",
        default: 0.4,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/DuotoneFade.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/DuotoneFade.png",
    file_url: "shaders/sksl/DuotoneFade.sksl",
    cache_policy: "bundled_seed",
    dedupe_hash: "5a8a9f144911be06",
    version: "1.0.0"
  },
  {
    id: "glt_fade_color",
    name_tr: "Solma Renk Ge\xE7i\u015Fi",
    description_tr: "Solma Renk Ge\xE7i\u015Fi: ge\xE7i\u015F, solma temal\u0131 ge\xE7i\u015F; 2 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "fade",
      "color"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "solma"
    ],
    keywords_en: [
      "color",
      "fade",
      "gl-transition",
      "transition"
    ],
    moods: [
      "sakin"
    ],
    purposes: [
      "giri\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/FadeColor.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "color",
        label_tr: "color",
        type: "vec4",
        default: [
          0,
          0,
          0,
          1
        ],
        keyframeable: true
      },
      {
        name: "colorPhase",
        label_tr: "colorPhase",
        type: "float",
        default: 0.4,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/FadeColor.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/FadeColor.png",
    file_url: "shaders/sksl/FadeColor.sksl",
    cache_policy: "bundled_seed",
    dedupe_hash: "3f45247921b6d120",
    version: "1.0.0"
  },
  {
    id: "glt_fade_grayscale",
    name_tr: "Solma Grayscale Ge\xE7i\u015Fi",
    description_tr: "Solma Grayscale Ge\xE7i\u015Fi: ge\xE7i\u015F, solma temal\u0131 ge\xE7i\u015F; 1 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "fade",
      "grayscale",
      "color"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "solma"
    ],
    keywords_en: [
      "color",
      "fade",
      "gl-transition",
      "grayscale",
      "transition"
    ],
    moods: [
      "sakin"
    ],
    purposes: [
      "giri\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/FadeGrayscale.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "intensity",
        label_tr: "intensity",
        type: "float",
        default: 0.3,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/FadeGrayscale.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/FadeGrayscale.png",
    file_url: "shaders/sksl/FadeGrayscale.sksl",
    cache_policy: "bundled_seed",
    dedupe_hash: "28520f0da6fb3651",
    version: "1.0.0"
  },
  {
    id: "glt_fade",
    name_tr: "Solma Ge\xE7i\u015Fi",
    description_tr: "Solma Ge\xE7i\u015Fi: do\u011Frusal, ge\xE7i\u015F, solma temal\u0131 ge\xE7i\u015F; 0 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "fade",
      "blend"
    ],
    keywords_tr: [
      "do\u011Frusal",
      "ge\xE7i\u015F",
      "solma"
    ],
    keywords_en: [
      "blend",
      "fade",
      "gl-transition",
      "transition"
    ],
    moods: [
      "sakin"
    ],
    purposes: [
      "ge\xE7i\u015F",
      "giri\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Fade.sksl"
    },
    min_sdk: 26,
    params: [],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Fade.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Fade.png",
    file_url: "shaders/sksl/Fade.sksl",
    cache_policy: "bundled_seed",
    dedupe_hash: "0ef3d25e3ed3e215",
    version: "1.0.0"
  },
  {
    id: "glt_slide_away_right",
    name_tr: "Kayd\u0131rma Away Right Ge\xE7i\u015Fi",
    description_tr: "Kayd\u0131rma Away Right Ge\xE7i\u015Fi: ge\xE7i\u015F, kayd\u0131rma temal\u0131 ge\xE7i\u015F; 0 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "slide",
      "horizontal",
      "blend"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "kayd\u0131rma"
    ],
    keywords_en: [
      "blend",
      "gl-transition",
      "horizontal",
      "slide",
      "transition"
    ],
    moods: [
      "enerjik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/SlideAwayRight.sksl"
    },
    min_sdk: 26,
    params: [],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/SlideAwayRight.glsl",
      commit: "938f483",
      author: "lizhongjian"
    },
    attribution_required: false,
    preview_url: "previews/SlideAwayRight.png",
    file_url: "shaders/sksl/SlideAwayRight.sksl",
    cache_policy: "bundled_seed",
    dedupe_hash: "0bad6d82d53b3038",
    version: "1.0.0"
  },
  {
    id: "glt_accordion",
    name_tr: "Akordiyon Ge\xE7i\u015Fi",
    description_tr: "Akordiyon Ge\xE7i\u015Fi: 3 boyut, ge\xE7i\u015F, katlama, kayd\u0131rma temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "fold",
      "3d",
      "slide",
      "stripes"
    ],
    keywords_tr: [
      "3 boyut",
      "ge\xE7i\u015F",
      "katlama",
      "kayd\u0131rma",
      "ka\u011F\u0131t",
      "\u015Ferit"
    ],
    keywords_en: [
      "3d",
      "fold",
      "gl-transition",
      "slide",
      "stripes",
      "transition"
    ],
    moods: [
      "do\u011Fal",
      "enerjik",
      "nostaljik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Accordion.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "pleats",
        label_tr: "pleats",
        type: "int",
        default: 4,
        keyframeable: true,
        min: 1,
        max: 12
      },
      {
        name: "direction",
        label_tr: "direction",
        type: "vec2",
        default: [
          -1,
          0
        ],
        keyframeable: true,
        min: 1,
        max: 12
      },
      {
        name: "shading",
        label_tr: "shading",
        type: "float",
        default: 0.7,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "perspective",
        label_tr: "perspective",
        type: "float",
        default: 1.5,
        keyframeable: true,
        min: 0,
        max: 3
      },
      {
        name: "backColor",
        label_tr: "backColor",
        type: "vec4",
        default: [
          0,
          0,
          0,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 3
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Accordion.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Accordion.png",
    file_url: "shaders/sksl/Accordion.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "34f3c20ba417ac8d",
    version: "1.0.0"
  },
  {
    id: "glt_accretion_disk",
    name_tr: "Accretion Disk Ge\xE7i\u015Fi",
    description_tr: "Accretion Disk Ge\xE7i\u015Fi: 3 boyut, bozulma, ge\xE7i\u015F, karanl\u0131k temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "space",
      "black-hole",
      "lens",
      "3d",
      "distort"
    ],
    keywords_tr: [
      "3 boyut",
      "bozulma",
      "ge\xE7i\u015F",
      "karanl\u0131k",
      "lens"
    ],
    keywords_en: [
      "3d",
      "black-hole",
      "distort",
      "gl-transition",
      "lens",
      "space",
      "transition"
    ],
    moods: [
      "futuristik",
      "karanl\u0131k",
      "sinematik"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F",
      "odak"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/AccretionDisk.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "tilt",
        label_tr: "tilt",
        type: "float",
        default: 1.36,
        keyframeable: true,
        min: 0,
        max: 1.45
      },
      {
        name: "holeSize",
        label_tr: "holeSize",
        type: "float",
        default: 0.085,
        keyframeable: true,
        min: 0.03,
        max: 0.14
      },
      {
        name: "glow",
        label_tr: "glow",
        type: "float",
        default: 0.8,
        keyframeable: true,
        min: 0,
        max: 1.5
      },
      {
        name: "hole",
        label_tr: "hole",
        type: "vec4",
        default: [
          0,
          0,
          0,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1.5
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/AccretionDisk.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/AccretionDisk.png",
    file_url: "shaders/sksl/AccretionDisk.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "71bc884e8cadf220",
    version: "1.0.0"
  },
  {
    id: "glt_air_show",
    name_tr: "Air Show Ge\xE7i\u015Fi",
    description_tr: "Air Show Ge\xE7i\u015Fi: ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 6 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "smoke",
      "festival",
      "celebration",
      "organic",
      "reveal"
    ],
    keywords_tr: [
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "celebration",
      "festival",
      "gl-transition",
      "organic",
      "reveal",
      "smoke",
      "transition"
    ],
    moods: [
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/AirShow.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "stagger",
        label_tr: "stagger",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "billow",
        label_tr: "billow",
        type: "float",
        default: 1,
        keyframeable: true,
        min: 0,
        max: 2
      },
      {
        name: "leaderColor",
        label_tr: "leaderColor",
        type: "vec4",
        default: [
          0.97,
          0.97,
          0.96,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 2
      },
      {
        name: "innerColor",
        label_tr: "innerColor",
        type: "vec4",
        default: [
          0.16,
          0.38,
          0.9,
          1
        ],
        keyframeable: true
      },
      {
        name: "outerColor",
        label_tr: "outerColor",
        type: "vec4",
        default: [
          0.93,
          0.17,
          0.2,
          1
        ],
        keyframeable: true
      },
      {
        name: "jetColor",
        label_tr: "jetColor",
        type: "vec4",
        default: [
          0.82,
          0.84,
          0.88,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/AirShow.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/AirShow.png",
    file_url: "shaders/sksl/AirShow.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "350fa2142a755589",
    version: "1.0.0"
  },
  {
    id: "glt_arc_leaps",
    name_tr: "Arc Leaps Ge\xE7i\u015Fi",
    description_tr: "Arc Leaps Ge\xE7i\u015Fi: daire, ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "circle",
      "arcs",
      "line",
      "geometric",
      "colorful"
    ],
    keywords_tr: [
      "daire",
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "arcs",
      "circle",
      "colorful",
      "geometric",
      "gl-transition",
      "line",
      "transition"
    ],
    moods: [
      "sakin"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/ArcLeaps.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "stroke",
        label_tr: "stroke",
        type: "float",
        default: 0.44,
        keyframeable: true,
        min: 0.1,
        max: 0.9
      },
      {
        name: "startColor",
        label_tr: "startColor",
        type: "vec4",
        default: [
          1,
          0.8,
          0.3,
          1
        ],
        keyframeable: true,
        min: 0.1,
        max: 0.9
      },
      {
        name: "midColor",
        label_tr: "midColor",
        type: "vec4",
        default: [
          1,
          0.36,
          0.38,
          1
        ],
        keyframeable: true
      },
      {
        name: "endColor",
        label_tr: "endColor",
        type: "vec4",
        default: [
          0.38,
          0.36,
          0.95,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/ArcLeaps.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/ArcLeaps.png",
    file_url: "shaders/sksl/ArcLeaps.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "8d26d162d9c7ba53",
    version: "1.0.0"
  },
  {
    id: "glt_arrow_wipe",
    name_tr: "Arrow Silme Ge\xE7i\u015Fi",
    description_tr: "Arrow Silme Ge\xE7i\u015Fi: ge\xE7i\u015F, silme temal\u0131 ge\xE7i\u015F; 6 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "shape",
      "wipe",
      "arrow",
      "chevron",
      "directional"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "silme"
    ],
    keywords_en: [
      "arrow",
      "chevron",
      "directional",
      "gl-transition",
      "shape",
      "transition",
      "wipe"
    ],
    moods: [
      "enerjik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/ArrowWipe.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "direction",
        label_tr: "direction",
        type: "vec2",
        default: [
          1,
          0
        ],
        keyframeable: true
      },
      {
        name: "notch",
        label_tr: "notch",
        type: "float",
        default: 0.4,
        keyframeable: true,
        min: 0,
        max: 0.9
      },
      {
        name: "width",
        label_tr: "width",
        type: "float",
        default: 80,
        keyframeable: true,
        min: 20,
        max: 160
      },
      {
        name: "count",
        label_tr: "count",
        type: "int",
        default: 1,
        keyframeable: true,
        min: 1,
        max: 3
      },
      {
        name: "origin",
        label_tr: "origin",
        type: "bool",
        default: false,
        keyframeable: true,
        min: 1,
        max: 3
      },
      {
        name: "smoothness",
        label_tr: "smoothness",
        type: "float",
        default: 4e-3,
        keyframeable: true,
        min: 0,
        max: 0.1
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/ArrowWipe.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/ArrowWipe.png",
    file_url: "shaders/sksl/ArrowWipe.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "8f9088610317c589",
    version: "1.0.0"
  },
  {
    id: "glt_ascii",
    name_tr: "Ascii Ge\xE7i\u015Fi",
    description_tr: "Ascii Ge\xE7i\u015Fi: ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "text",
      "pattern",
      "retro",
      "digital"
    ],
    keywords_tr: [
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "digital",
      "gl-transition",
      "pattern",
      "retro",
      "text",
      "transition"
    ],
    moods: [
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Ascii.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "cellSize",
        label_tr: "cellSize",
        type: "float",
        default: 0.04,
        keyframeable: true,
        min: 0.01,
        max: 0.1
      },
      {
        name: "colored",
        label_tr: "colored",
        type: "bool",
        default: true,
        keyframeable: true,
        min: 0.01,
        max: 0.1
      },
      {
        name: "ink",
        label_tr: "ink",
        type: "vec4",
        default: [
          0.3,
          1,
          0.45,
          1
        ],
        keyframeable: true
      },
      {
        name: "background",
        label_tr: "background",
        type: "vec4",
        default: [
          0,
          0,
          0,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Ascii.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Ascii.png",
    file_url: "shaders/sksl/Ascii.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "8185883113572c09",
    version: "1.0.0"
  },
  {
    id: "glt_atom",
    name_tr: "Atom Ge\xE7i\u015Fi",
    description_tr: "Atom Ge\xE7i\u015Fi: d\xF6nd\xFCrme, ge\xE7i\u015F, \u0131\u015F\u0131k temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "shape",
      "light",
      "rotate",
      "abstract",
      "reveal"
    ],
    keywords_tr: [
      "d\xF6nd\xFCrme",
      "ge\xE7i\u015F",
      "\u0131\u015F\u0131k"
    ],
    keywords_en: [
      "abstract",
      "gl-transition",
      "light",
      "reveal",
      "rotate",
      "shape",
      "transition"
    ],
    moods: [
      "enerjik",
      "parlak"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Atom.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "laps",
        label_tr: "laps",
        type: "float",
        default: 1.75,
        keyframeable: true,
        min: 1.1,
        max: 3
      },
      {
        name: "flatness",
        label_tr: "flatness",
        type: "float",
        default: 0.34,
        keyframeable: true,
        min: 0.15,
        max: 0.6
      },
      {
        name: "rim",
        label_tr: "rim",
        type: "vec4",
        default: [
          1,
          1,
          1,
          1
        ],
        keyframeable: true,
        min: 0.15,
        max: 0.6
      },
      {
        name: "electron",
        label_tr: "electron",
        type: "vec4",
        default: [
          0.85,
          0.95,
          1,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Atom.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Atom.png",
    file_url: "shaders/sksl/Atom.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "7d018f167379b5b8",
    version: "1.0.0"
  },
  {
    id: "glt_band_wipe",
    name_tr: "Band Silme Ge\xE7i\u015Fi",
    description_tr: "Band Silme Ge\xE7i\u015Fi: ge\xE7i\u015F, silme, \u015Ferit temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "wipe",
      "stripes",
      "interleave",
      "horizontal"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "silme",
      "\u015Ferit"
    ],
    keywords_en: [
      "gl-transition",
      "horizontal",
      "interleave",
      "stripes",
      "transition",
      "wipe"
    ],
    moods: [
      "enerjik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/BandWipe.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "bands",
        label_tr: "bands",
        type: "int",
        default: 8,
        keyframeable: true,
        min: 2,
        max: 40
      },
      {
        name: "vertical",
        label_tr: "vertical",
        type: "bool",
        default: false,
        keyframeable: true,
        min: 2,
        max: 40
      },
      {
        name: "smoothness",
        label_tr: "smoothness",
        type: "float",
        default: 0.02,
        keyframeable: true,
        min: 0,
        max: 0.2
      },
      {
        name: "stagger",
        label_tr: "stagger",
        type: "float",
        default: 0.1,
        keyframeable: true,
        min: 0,
        max: 0.8
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/BandWipe.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/BandWipe.png",
    file_url: "shaders/sksl/BandWipe.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "459f39e006367f30",
    version: "1.0.0"
  },
  {
    id: "glt_billow_wipe",
    name_tr: "Billow Silme Ge\xE7i\u015Fi",
    description_tr: "Billow Silme Ge\xE7i\u015Fi: dalga, ge\xE7i\u015F, girdap, r\xFCzg\xE2r temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "fluid",
      "wave",
      "swirl",
      "organic",
      "directional",
      "wipe"
    ],
    keywords_tr: [
      "dalga",
      "ge\xE7i\u015F",
      "girdap",
      "r\xFCzg\xE2r",
      "silme"
    ],
    keywords_en: [
      "directional",
      "fluid",
      "gl-transition",
      "organic",
      "swirl",
      "transition",
      "wave",
      "wipe"
    ],
    moods: [
      "do\u011Fal",
      "enerjik",
      "sakin"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/BillowWipe.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "direction",
        label_tr: "direction",
        type: "vec2",
        default: [
          0,
          -1
        ],
        keyframeable: true
      },
      {
        name: "spacing",
        label_tr: "spacing",
        type: "float",
        default: 0.55,
        keyframeable: true,
        min: 0.2,
        max: 1.2
      },
      {
        name: "winding",
        label_tr: "winding",
        type: "float",
        default: 9,
        keyframeable: true,
        min: 0,
        max: 12
      },
      {
        name: "drift",
        label_tr: "drift",
        type: "float",
        default: 0.35,
        keyframeable: true,
        min: -1,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/BillowWipe.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/BillowWipe.png",
    file_url: "shaders/sksl/BillowWipe.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "55402c3d38c245ca",
    version: "1.0.0"
  },
  {
    id: "glt_bleach",
    name_tr: "Bleach Ge\xE7i\u015Fi",
    description_tr: "Bleach Ge\xE7i\u015Fi: ge\xE7i\u015F, karanl\u0131k, \u0131\u015F\u0131k temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "liquid",
      "fabric",
      "organic",
      "luma"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "karanl\u0131k",
      "\u0131\u015F\u0131k"
    ],
    keywords_en: [
      "fabric",
      "gl-transition",
      "liquid",
      "luma",
      "organic",
      "transition"
    ],
    moods: [
      "karanl\u0131k",
      "parlak"
    ],
    purposes: [
      "atmosfer"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Bleach.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "hold",
        label_tr: "hold",
        type: "float",
        default: 0.8,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "rings",
        label_tr: "rings",
        type: "float",
        default: 1,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "rust",
        label_tr: "rust",
        type: "vec4",
        default: [
          0.96,
          0.56,
          0.3,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "cream",
        label_tr: "cream",
        type: "vec4",
        default: [
          1,
          0.93,
          0.8,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Bleach.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Bleach.png",
    file_url: "shaders/sksl/Bleach.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "f2cf39a3f227e639",
    version: "1.0.0"
  },
  {
    id: "glt_block_cover",
    name_tr: "Block Cover Ge\xE7i\u015Fi",
    description_tr: "Block Cover Ge\xE7i\u015Fi: ge\xE7i\u015F, rastgele temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "blocks",
      "grid",
      "squares",
      "color",
      "cover"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "rastgele"
    ],
    keywords_en: [
      "blocks",
      "color",
      "cover",
      "gl-transition",
      "grid",
      "squares",
      "transition"
    ],
    moods: [
      "enerjik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/BlockCover.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "blocks",
        label_tr: "blocks",
        type: "int",
        default: 16,
        keyframeable: true,
        min: 1,
        max: 40
      },
      {
        name: "color",
        label_tr: "color",
        type: "vec4",
        default: [
          0.95,
          0.32,
          0.26,
          1
        ],
        keyframeable: true,
        min: 1,
        max: 40
      },
      {
        name: "pop",
        label_tr: "pop",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "smoothness",
        label_tr: "smoothness",
        type: "float",
        default: 0.03,
        keyframeable: true,
        min: 0,
        max: 0.5
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/BlockCover.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/BlockCover.png",
    file_url: "shaders/sksl/BlockCover.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "e037314c8bb89052",
    version: "1.0.0"
  },
  {
    id: "glt_bloom_dissolve",
    name_tr: "Bloom Erime Ge\xE7i\u015Fi",
    description_tr: "Bloom Erime Ge\xE7i\u015Fi: erime, ge\xE7i\u015F, \u0131\u015F\u0131k temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "light",
      "glow",
      "bloom",
      "dissolve"
    ],
    keywords_tr: [
      "erime",
      "ge\xE7i\u015F",
      "\u0131\u015F\u0131k"
    ],
    keywords_en: [
      "bloom",
      "dissolve",
      "gl-transition",
      "glow",
      "light",
      "transition"
    ],
    moods: [
      "parlak",
      "sakin"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/BloomDissolve.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "spread",
        label_tr: "spread",
        type: "float",
        default: 0.25,
        keyframeable: true,
        min: 0,
        max: 0.6
      },
      {
        name: "threshold",
        label_tr: "threshold",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "intensity",
        label_tr: "intensity",
        type: "float",
        default: 1.5,
        keyframeable: true,
        min: 0,
        max: 4
      },
      {
        name: "tint",
        label_tr: "tint",
        type: "vec3",
        default: [
          1,
          0.9,
          0.75
        ],
        keyframeable: true,
        min: 0,
        max: 4
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/BloomDissolve.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/BloomDissolve.png",
    file_url: "shaders/sksl/BloomDissolve.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "9b38e5062ef9c235",
    version: "1.0.0"
  },
  {
    id: "glt_blossom",
    name_tr: "Blossom Ge\xE7i\u015Fi",
    description_tr: "Blossom Ge\xE7i\u015Fi: 3 boyut, dairesel, ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "organic",
      "flower",
      "petals",
      "radial",
      "3d",
      "shadow"
    ],
    keywords_tr: [
      "3 boyut",
      "dairesel",
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "3d",
      "flower",
      "gl-transition",
      "organic",
      "petals",
      "radial",
      "shadow",
      "transition"
    ],
    moods: [
      "enerjik",
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Blossom.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "petals",
        label_tr: "petals",
        type: "int",
        default: 4,
        keyframeable: true,
        min: 2,
        max: 8
      },
      {
        name: "curl",
        label_tr: "curl",
        type: "float",
        default: 3,
        keyframeable: true,
        min: 0.5,
        max: 5
      },
      {
        name: "overlap",
        label_tr: "overlap",
        type: "float",
        default: 0.55,
        keyframeable: true,
        min: 0.2,
        max: 0.9
      },
      {
        name: "twist",
        label_tr: "twist",
        type: "float",
        default: 0.3,
        keyframeable: true,
        min: -1,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Blossom.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Blossom.png",
    file_url: "shaders/sksl/Blossom.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "790cad46ba857dce",
    version: "1.0.0"
  },
  {
    id: "glt_blueprint",
    name_tr: "Blueprint Ge\xE7i\u015Fi",
    description_tr: "Blueprint Ge\xE7i\u015Fi: erime, ge\xE7i\u015F, ka\u011F\u0131t temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "drawing",
      "edges",
      "blueprint",
      "sketch",
      "dissolve"
    ],
    keywords_tr: [
      "erime",
      "ge\xE7i\u015F",
      "ka\u011F\u0131t"
    ],
    keywords_en: [
      "blueprint",
      "dissolve",
      "drawing",
      "edges",
      "gl-transition",
      "sketch",
      "transition"
    ],
    moods: [
      "nostaljik",
      "sakin"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Blueprint.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "lineWidth",
        label_tr: "lineWidth",
        type: "float",
        default: 1.2,
        keyframeable: true,
        min: 0.5,
        max: 3
      },
      {
        name: "grid",
        label_tr: "grid",
        type: "float",
        default: 0.35,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "paper",
        label_tr: "paper",
        type: "vec4",
        default: [
          0.11,
          0.28,
          0.56,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "ink",
        label_tr: "ink",
        type: "vec4",
        default: [
          0.92,
          0.96,
          1,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Blueprint.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Blueprint.png",
    file_url: "shaders/sksl/Blueprint.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "81010b19232da430",
    version: "1.0.0"
  },
  {
    id: "glt_bokeh_dissolve",
    name_tr: "Bokeh Erime Ge\xE7i\u015Fi",
    description_tr: "Bokeh Erime Ge\xE7i\u015Fi: bulan\u0131kl\u0131k, erime, ge\xE7i\u015F, lens temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "blur",
      "bokeh",
      "lens",
      "dissolve",
      "light"
    ],
    keywords_tr: [
      "bulan\u0131kl\u0131k",
      "erime",
      "ge\xE7i\u015F",
      "lens",
      "\u0131\u015F\u0131k"
    ],
    keywords_en: [
      "blur",
      "bokeh",
      "dissolve",
      "gl-transition",
      "lens",
      "light",
      "transition"
    ],
    moods: [
      "parlak",
      "sakin",
      "sinematik"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F",
      "odak"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/BokehDissolve.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "radius",
        label_tr: "radius",
        type: "float",
        default: 0.05,
        keyframeable: true,
        min: 0.01,
        max: 0.15
      },
      {
        name: "blades",
        label_tr: "blades",
        type: "int",
        default: 0,
        keyframeable: true,
        min: 0,
        max: 9
      },
      {
        name: "threshold",
        label_tr: "threshold",
        type: "float",
        default: 0.7,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "intensity",
        label_tr: "intensity",
        type: "float",
        default: 1,
        keyframeable: true,
        min: 0,
        max: 3
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/BokehDissolve.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/BokehDissolve.png",
    file_url: "shaders/sksl/BokehDissolve.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "390bdd22adf7351d",
    version: "1.0.0"
  },
  {
    id: "glt_brush_wipe",
    name_tr: "Brush Silme Ge\xE7i\u015Fi",
    description_tr: "Brush Silme Ge\xE7i\u015Fi: ge\xE7i\u015F, silme temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "wipe",
      "paint",
      "brush",
      "organic"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "silme"
    ],
    keywords_en: [
      "brush",
      "gl-transition",
      "organic",
      "paint",
      "transition",
      "wipe"
    ],
    moods: [
      "enerjik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/BrushWipe.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "strokes",
        label_tr: "strokes",
        type: "float",
        default: 4,
        keyframeable: true,
        min: 1,
        max: 8
      },
      {
        name: "angle",
        label_tr: "angle",
        type: "float",
        default: -7,
        keyframeable: true,
        min: -45,
        max: 45
      },
      {
        name: "roughness",
        label_tr: "roughness",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "waviness",
        label_tr: "waviness",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/BrushWipe.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/BrushWipe.png",
    file_url: "shaders/sksl/BrushWipe.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "1acd84e31d1bbf02",
    version: "1.0.0"
  },
  {
    id: "glt_bumpers",
    name_tr: "Bumpers Ge\xE7i\u015Fi",
    description_tr: "Bumpers Ge\xE7i\u015Fi: ge\xE7i\u015F, neon temal\u0131 ge\xE7i\u015F; 6 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "game",
      "pinball",
      "arcade",
      "neon",
      "rings"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "neon"
    ],
    keywords_en: [
      "arcade",
      "game",
      "gl-transition",
      "neon",
      "pinball",
      "rings",
      "transition"
    ],
    moods: [
      "futuristik"
    ],
    purposes: [
      "renk"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Bumpers.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "kick",
        label_tr: "kick",
        type: "float",
        default: 1,
        keyframeable: true,
        min: 0,
        max: 2
      },
      {
        name: "glow",
        label_tr: "glow",
        type: "float",
        default: 1,
        keyframeable: true,
        min: 0,
        max: 1.5
      },
      {
        name: "colorA",
        label_tr: "colorA",
        type: "vec4",
        default: [
          1,
          0.25,
          0.5,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1.5
      },
      {
        name: "colorB",
        label_tr: "colorB",
        type: "vec4",
        default: [
          0.15,
          0.85,
          1,
          1
        ],
        keyframeable: true
      },
      {
        name: "colorC",
        label_tr: "colorC",
        type: "vec4",
        default: [
          1,
          0.78,
          0.15,
          1
        ],
        keyframeable: true
      },
      {
        name: "ballColor",
        label_tr: "ballColor",
        type: "vec4",
        default: [
          0.93,
          0.96,
          1,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Bumpers.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Bumpers.png",
    file_url: "shaders/sksl/Bumpers.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "481b4b2049a429a2",
    version: "1.0.0"
  },
  {
    id: "glt_camera_shake",
    name_tr: "Camera Shake Ge\xE7i\u015Fi",
    description_tr: "Camera Shake Ge\xE7i\u015Fi: bulan\u0131kl\u0131k, ge\xE7i\u015F, rastgele, renk ayr\u0131m\u0131 temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "shake",
      "camera",
      "motion-blur",
      "chromatic",
      "impact"
    ],
    keywords_tr: [
      "bulan\u0131kl\u0131k",
      "ge\xE7i\u015F",
      "rastgele",
      "renk ayr\u0131m\u0131"
    ],
    keywords_en: [
      "camera",
      "chromatic",
      "gl-transition",
      "impact",
      "motion-blur",
      "shake",
      "transition"
    ],
    moods: [
      "enerjik",
      "retro",
      "sakin"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/CameraShake.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "strength",
        label_tr: "strength",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "jolts",
        label_tr: "jolts",
        type: "float",
        default: 12,
        keyframeable: true,
        min: 4,
        max: 32
      },
      {
        name: "blur",
        label_tr: "blur",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "split",
        label_tr: "split",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/CameraShake.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/CameraShake.png",
    file_url: "shaders/sksl/CameraShake.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "00ebd47109856ff1",
    version: "1.0.0"
  },
  {
    id: "glt_capsules",
    name_tr: "Capsules Ge\xE7i\u015Fi",
    description_tr: "Capsules Ge\xE7i\u015Fi: ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "shapes",
      "geometric",
      "colorful",
      "diagonal",
      "motion-design"
    ],
    keywords_tr: [
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "colorful",
      "diagonal",
      "geometric",
      "gl-transition",
      "motion-design",
      "shapes",
      "transition"
    ],
    moods: [
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Capsules.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "lanes",
        label_tr: "lanes",
        type: "float",
        default: 7,
        keyframeable: true,
        min: 4,
        max: 14
      },
      {
        name: "angle",
        label_tr: "angle",
        type: "float",
        default: 32,
        keyframeable: true,
        min: -60,
        max: 60
      },
      {
        name: "firstColor",
        label_tr: "firstColor",
        type: "vec4",
        default: [
          1,
          0.36,
          0.3,
          1
        ],
        keyframeable: true,
        min: -60,
        max: 60
      },
      {
        name: "secondColor",
        label_tr: "secondColor",
        type: "vec4",
        default: [
          1,
          0.8,
          0.25,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Capsules.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Capsules.png",
    file_url: "shaders/sksl/Capsules.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "f05fc796810c8fc1",
    version: "1.0.0"
  },
  {
    id: "glt_captcha",
    name_tr: "Captcha Ge\xE7i\u015Fi",
    description_tr: "Captcha Ge\xE7i\u015Fi: b\xF6l\xFCnme, ge\xE7i\u015F, karo temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "grid",
      "tiles",
      "puzzle",
      "game"
    ],
    keywords_tr: [
      "b\xF6l\xFCnme",
      "ge\xE7i\u015F",
      "karo"
    ],
    keywords_en: [
      "game",
      "gl-transition",
      "grid",
      "puzzle",
      "tiles",
      "transition"
    ],
    moods: [
      "futuristik",
      "retro"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Captcha.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "tiles",
        label_tr: "tiles",
        type: "float",
        default: 3,
        keyframeable: true,
        min: 2,
        max: 6
      },
      {
        name: "span",
        label_tr: "span",
        type: "float",
        default: 0.35,
        keyframeable: true,
        min: 0.15,
        max: 0.6
      },
      {
        name: "gutter",
        label_tr: "gutter",
        type: "vec4",
        default: [
          1,
          1,
          1,
          1
        ],
        keyframeable: true,
        min: 0.15,
        max: 0.6
      },
      {
        name: "badge",
        label_tr: "badge",
        type: "vec4",
        default: [
          0.1,
          0.45,
          0.91,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Captcha.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Captcha.png",
    file_url: "shaders/sksl/Captcha.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "58fdc621c4d276c9",
    version: "1.0.0"
  },
  {
    id: "glt_card_deal",
    name_tr: "Card Deal Ge\xE7i\u015Fi",
    description_tr: "Card Deal Ge\xE7i\u015Fi: 3 boyut, d\xF6nd\xFCrme, ge\xE7i\u015F, karo temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "tiles",
      "card",
      "rotate",
      "shadow",
      "3d"
    ],
    keywords_tr: [
      "3 boyut",
      "d\xF6nd\xFCrme",
      "ge\xE7i\u015F",
      "karo"
    ],
    keywords_en: [
      "3d",
      "card",
      "gl-transition",
      "rotate",
      "shadow",
      "tiles",
      "transition"
    ],
    moods: [
      "enerjik",
      "retro",
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/CardDeal.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "grid",
        label_tr: "grid",
        type: "float",
        default: [
          4,
          3
        ],
        keyframeable: true
      },
      {
        name: "deck",
        label_tr: "deck",
        type: "vec2",
        default: [
          0.5,
          -0.4
        ],
        keyframeable: true
      },
      {
        name: "spin",
        label_tr: "spin",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 2
      },
      {
        name: "shadow",
        label_tr: "shadow",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/CardDeal.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/CardDeal.png",
    file_url: "shaders/sksl/CardDeal.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "1036db913809ff1c",
    version: "1.0.0"
  },
  {
    id: "glt_card_swipe",
    name_tr: "Card Swipe Ge\xE7i\u015Fi",
    description_tr: "Card Swipe Ge\xE7i\u015Fi: d\xF6nd\xFCrme, ge\xE7i\u015F, kayd\u0131rma temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "card",
      "swipe",
      "stack",
      "rotate",
      "slide",
      "directional"
    ],
    keywords_tr: [
      "d\xF6nd\xFCrme",
      "ge\xE7i\u015F",
      "kayd\u0131rma"
    ],
    keywords_en: [
      "card",
      "directional",
      "gl-transition",
      "rotate",
      "slide",
      "stack",
      "swipe",
      "transition"
    ],
    moods: [
      "enerjik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/CardSwipe.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "direction",
        label_tr: "direction",
        type: "vec2",
        default: [
          1,
          0.25
        ],
        keyframeable: true
      },
      {
        name: "rotation",
        label_tr: "rotation",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "depth",
        label_tr: "depth",
        type: "float",
        default: 0.15,
        keyframeable: true,
        min: 0,
        max: 0.5
      },
      {
        name: "backColor",
        label_tr: "backColor",
        type: "vec4",
        default: [
          0.06,
          0.06,
          0.07,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 0.5
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/CardSwipe.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/CardSwipe.png",
    file_url: "shaders/sksl/CardSwipe.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "dc9d5da943d50297",
    version: "1.0.0"
  },
  {
    id: "glt_cell_dissolve",
    name_tr: "Cell Erime Ge\xE7i\u015Fi",
    description_tr: "Cell Erime Ge\xE7i\u015Fi: erime, ge\xE7i\u015F, rastgele temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "dissolve",
      "cells",
      "voronoi",
      "random"
    ],
    keywords_tr: [
      "erime",
      "ge\xE7i\u015F",
      "rastgele"
    ],
    keywords_en: [
      "cells",
      "dissolve",
      "gl-transition",
      "random",
      "transition",
      "voronoi"
    ],
    moods: [
      "enerjik",
      "sakin"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/CellDissolve.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "cells",
        label_tr: "cells",
        type: "float",
        default: 8,
        keyframeable: true,
        min: 1,
        max: 40
      },
      {
        name: "smoothness",
        label_tr: "smoothness",
        type: "float",
        default: 0.1,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "border",
        label_tr: "border",
        type: "float",
        default: 6e-3,
        keyframeable: true,
        min: 0,
        max: 0.05
      },
      {
        name: "borderColor",
        label_tr: "borderColor",
        type: "vec4",
        default: [
          1,
          0.95,
          0.8,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 0.05
      },
      {
        name: "seed",
        label_tr: "seed",
        type: "float",
        default: 0,
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "heavy",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/CellDissolve.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/CellDissolve.png",
    file_url: "shaders/sksl/CellDissolve.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "5715a027e68f9237",
    version: "1.0.0"
  },
  {
    id: "glt_champagne",
    name_tr: "Champagne Ge\xE7i\u015Fi",
    description_tr: "Champagne Ge\xE7i\u015Fi: ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "celebration",
      "liquid",
      "foam",
      "spray",
      "festival",
      "reveal"
    ],
    keywords_tr: [
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "celebration",
      "festival",
      "foam",
      "gl-transition",
      "liquid",
      "reveal",
      "spray",
      "transition"
    ],
    moods: [
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Champagne.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "splashes",
        label_tr: "splashes",
        type: "float",
        default: 7,
        keyframeable: true,
        min: 4,
        max: 14
      },
      {
        name: "fizz",
        label_tr: "fizz",
        type: "float",
        default: 0.35,
        keyframeable: true,
        min: 0.1,
        max: 0.5
      },
      {
        name: "foam",
        label_tr: "foam",
        type: "vec4",
        default: [
          1,
          0.97,
          0.88,
          1
        ],
        keyframeable: true,
        min: 0.1,
        max: 0.5
      },
      {
        name: "spray",
        label_tr: "spray",
        type: "vec4",
        default: [
          1,
          0.94,
          0.78,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Champagne.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Champagne.png",
    file_url: "shaders/sksl/Champagne.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "adc7246dcfe24309",
    version: "1.0.0"
  },
  {
    id: "glt_circle_burst",
    name_tr: "Daire Burst Ge\xE7i\u015Fi",
    description_tr: "Daire Burst Ge\xE7i\u015Fi: daire, ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "circle",
      "burst",
      "color",
      "reveal",
      "motion-graphics"
    ],
    keywords_tr: [
      "daire",
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "burst",
      "circle",
      "color",
      "gl-transition",
      "motion-graphics",
      "reveal",
      "transition"
    ],
    moods: [
      "sakin"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/CircleBurst.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "center",
        label_tr: "center",
        type: "vec2",
        default: [
          0.5,
          0.5
        ],
        keyframeable: true
      },
      {
        name: "color1",
        label_tr: "color1",
        type: "vec4",
        default: [
          0.99,
          0.79,
          0.29,
          1
        ],
        keyframeable: true
      },
      {
        name: "color2",
        label_tr: "color2",
        type: "vec4",
        default: [
          0.95,
          0.38,
          0.33,
          1
        ],
        keyframeable: true
      },
      {
        name: "color3",
        label_tr: "color3",
        type: "vec4",
        default: [
          0.13,
          0.15,
          0.3,
          1
        ],
        keyframeable: true
      },
      {
        name: "stagger",
        label_tr: "stagger",
        type: "float",
        default: 0.3,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/CircleBurst.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/CircleBurst.png",
    file_url: "shaders/sksl/CircleBurst.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "496c8513891fa0ae",
    version: "1.0.0"
  },
  {
    id: "glt_cleave",
    name_tr: "Cleave Ge\xE7i\u015Fi",
    description_tr: "Cleave Ge\xE7i\u015Fi: b\xF6l\xFCnme, ge\xE7i\u015F, itme temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "split",
      "push",
      "wedge",
      "shadow"
    ],
    keywords_tr: [
      "b\xF6l\xFCnme",
      "ge\xE7i\u015F",
      "itme"
    ],
    keywords_en: [
      "gl-transition",
      "push",
      "shadow",
      "split",
      "transition",
      "wedge"
    ],
    moods: [
      "enerjik",
      "futuristik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Cleave.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "direction",
        label_tr: "direction",
        type: "vec2",
        default: [
          0,
          -1
        ],
        keyframeable: true
      },
      {
        name: "opening",
        label_tr: "opening",
        type: "float",
        default: 18,
        keyframeable: true,
        min: 5,
        max: 40
      },
      {
        name: "squash",
        label_tr: "squash",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "shading",
        label_tr: "shading",
        type: "float",
        default: 0.7,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Cleave.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Cleave.png",
    file_url: "shaders/sksl/Cleave.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "60db1bd444a0d27b",
    version: "1.0.0"
  },
  {
    id: "glt_cloisonne",
    name_tr: "Cloisonne Ge\xE7i\u015Fi",
    description_tr: "Cloisonne Ge\xE7i\u015Fi: ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "gold",
      "metal",
      "cells",
      "spiral",
      "ornament"
    ],
    keywords_tr: [
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "cells",
      "gl-transition",
      "gold",
      "metal",
      "ornament",
      "spiral",
      "transition"
    ],
    moods: [
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Cloisonne.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "scrolls",
        label_tr: "scrolls",
        type: "float",
        default: 3.6,
        keyframeable: true,
        min: 2,
        max: 7
      },
      {
        name: "turns",
        label_tr: "turns",
        type: "float",
        default: 4.5,
        keyframeable: true,
        min: 2,
        max: 6
      },
      {
        name: "wireWidth",
        label_tr: "wireWidth",
        type: "float",
        default: 1,
        keyframeable: true,
        min: 0.5,
        max: 1.5
      },
      {
        name: "gloss",
        label_tr: "gloss",
        type: "float",
        default: 1,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "wireColor",
        label_tr: "wireColor",
        type: "vec4",
        default: [
          1,
          0.76,
          0.3,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Cloisonne.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Cloisonne.png",
    file_url: "shaders/sksl/Cloisonne.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "010eae1261958060",
    version: "1.0.0"
  },
  {
    id: "glt_clothesline",
    name_tr: "Clothesline Ge\xE7i\u015Fi",
    description_tr: "Clothesline Ge\xE7i\u015Fi: 3 boyut, ge\xE7i\u015F, kayd\u0131rma, ka\u011F\u0131t temal\u0131 ge\xE7i\u015F; 6 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "3d",
      "perspective",
      "slide",
      "swing",
      "paper",
      "directional"
    ],
    keywords_tr: [
      "3 boyut",
      "ge\xE7i\u015F",
      "kayd\u0131rma",
      "ka\u011F\u0131t"
    ],
    keywords_en: [
      "3d",
      "directional",
      "gl-transition",
      "paper",
      "perspective",
      "slide",
      "swing",
      "transition"
    ],
    moods: [
      "enerjik",
      "nostaljik",
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Clothesline.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "direction",
        label_tr: "direction",
        type: "float",
        default: 1,
        keyframeable: true
      },
      {
        name: "sway",
        label_tr: "sway",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "size",
        label_tr: "size",
        type: "float",
        default: 0.72,
        keyframeable: true,
        min: 0.4,
        max: 0.95
      },
      {
        name: "background",
        label_tr: "background",
        type: "vec4",
        default: [
          0.86,
          0.84,
          0.8,
          1
        ],
        keyframeable: true,
        min: 0.4,
        max: 0.95
      },
      {
        name: "lineColor",
        label_tr: "lineColor",
        type: "vec4",
        default: [
          0.42,
          0.34,
          0.26,
          1
        ],
        keyframeable: true
      },
      {
        name: "pinColor",
        label_tr: "pinColor",
        type: "vec4",
        default: [
          0.84,
          0.68,
          0.47,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "heavy",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Clothesline.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Clothesline.png",
    file_url: "shaders/sksl/Clothesline.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "953f3b3c38221962",
    version: "1.0.0"
  },
  {
    id: "glt_code_rain",
    name_tr: "Code Rain Ge\xE7i\u015Fi",
    description_tr: "Code Rain Ge\xE7i\u015Fi: ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "text",
      "digital",
      "rain",
      "reveal"
    ],
    keywords_tr: [
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "digital",
      "gl-transition",
      "rain",
      "reveal",
      "text",
      "transition"
    ],
    moods: [
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/CodeRain.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "cellSize",
        label_tr: "cellSize",
        type: "float",
        default: 0.045,
        keyframeable: true,
        min: 0.02,
        max: 0.1
      },
      {
        name: "trail",
        label_tr: "trail",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0.05,
        max: 1
      },
      {
        name: "tint",
        label_tr: "tint",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "glow",
        label_tr: "glow",
        type: "vec4",
        default: [
          0.2,
          1,
          0.4,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/CodeRain.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/CodeRain.png",
    file_url: "shaders/sksl/CodeRain.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "1ed7198e965cd64d",
    version: "1.0.0"
  },
  {
    id: "glt_color_panel_wipe",
    name_tr: "Renk Panel Silme Ge\xE7i\u015Fi",
    description_tr: "Renk Panel Silme Ge\xE7i\u015Fi: ge\xE7i\u015F, silme temal\u0131 ge\xE7i\u015F; 7 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "wipe",
      "panels",
      "color",
      "slanted",
      "motion-graphics"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "silme"
    ],
    keywords_en: [
      "color",
      "gl-transition",
      "motion-graphics",
      "panels",
      "slanted",
      "transition",
      "wipe"
    ],
    moods: [
      "enerjik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/ColorPanelWipe.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "direction",
        label_tr: "direction",
        type: "vec2",
        default: [
          1,
          0
        ],
        keyframeable: true
      },
      {
        name: "panels",
        label_tr: "panels",
        type: "int",
        default: 3,
        keyframeable: true,
        min: 1,
        max: 3
      },
      {
        name: "color1",
        label_tr: "color1",
        type: "vec4",
        default: [
          0.98,
          0.76,
          0.22,
          1
        ],
        keyframeable: true,
        min: 1,
        max: 3
      },
      {
        name: "color2",
        label_tr: "color2",
        type: "vec4",
        default: [
          0.93,
          0.33,
          0.36,
          1
        ],
        keyframeable: true
      },
      {
        name: "color3",
        label_tr: "color3",
        type: "vec4",
        default: [
          0.16,
          0.2,
          0.42,
          1
        ],
        keyframeable: true
      },
      {
        name: "stagger",
        label_tr: "stagger",
        type: "float",
        default: 0.35,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "skew",
        label_tr: "skew",
        type: "float",
        default: 0.25,
        keyframeable: true,
        min: -1,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/ColorPanelWipe.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/ColorPanelWipe.png",
    file_url: "shaders/sksl/ColorPanelWipe.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "271210da99f4c2bd",
    version: "1.0.0"
  },
  {
    id: "glt_comic_panels",
    name_tr: "Comic Panels Ge\xE7i\u015Fi",
    description_tr: "Comic Panels Ge\xE7i\u015Fi: ge\xE7i\u015F, sayfa, yak\u0131nla\u015Fma temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "comic",
      "panels",
      "grid",
      "zoom"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "sayfa",
      "yak\u0131nla\u015Fma"
    ],
    keywords_en: [
      "comic",
      "gl-transition",
      "grid",
      "panels",
      "transition",
      "zoom"
    ],
    moods: [
      "enerjik",
      "nostaljik"
    ],
    purposes: [
      "ge\xE7i\u015F",
      "odak"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/ComicPanels.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "gutter",
        label_tr: "gutter",
        type: "float",
        default: 0.03,
        keyframeable: true,
        min: 0,
        max: 0.1
      },
      {
        name: "gutterColor",
        label_tr: "gutterColor",
        type: "vec4",
        default: [
          1,
          1,
          1,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 0.1
      },
      {
        name: "borderColor",
        label_tr: "borderColor",
        type: "vec4",
        default: [
          0,
          0,
          0,
          1
        ],
        keyframeable: true
      },
      {
        name: "seed",
        label_tr: "seed",
        type: "float",
        default: 0,
        keyframeable: true,
        min: 0,
        max: 100
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/ComicPanels.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/ComicPanels.png",
    file_url: "shaders/sksl/ComicPanels.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "5ee4439f57b6b180",
    version: "1.0.0"
  },
  {
    id: "glt_crazy_parametric_fun",
    name_tr: "Crazy Parametric Fun Ge\xE7i\u015Fi",
    description_tr: "Crazy Parametric Fun Ge\xE7i\u015Fi: bozulma, ge\xE7i\u015F, girdap temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "distort",
      "psychedelic"
    ],
    keywords_tr: [
      "bozulma",
      "ge\xE7i\u015F",
      "girdap"
    ],
    keywords_en: [
      "distort",
      "gl-transition",
      "psychedelic",
      "transition"
    ],
    moods: [
      "enerjik",
      "futuristik"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/CrazyParametricFun.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "a",
        label_tr: "a",
        type: "float",
        default: 4,
        keyframeable: true
      },
      {
        name: "b",
        label_tr: "b",
        type: "float",
        default: 1,
        keyframeable: true
      },
      {
        name: "amplitude",
        label_tr: "amplitude",
        type: "float",
        default: 120,
        keyframeable: true
      },
      {
        name: "smoothness",
        label_tr: "smoothness",
        type: "float",
        default: 0.1,
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/CrazyParametricFun.glsl",
      commit: "938f483",
      author: "mandubian"
    },
    attribution_required: false,
    preview_url: "previews/CrazyParametricFun.png",
    file_url: "shaders/sksl/CrazyParametricFun.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "7d873d1f37c445c9",
    version: "1.0.0"
  },
  {
    id: "glt_crop_circles",
    name_tr: "Crop Circles Ge\xE7i\u015Fi",
    description_tr: "Crop Circles Ge\xE7i\u015Fi: daire, dairesel, ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "circle",
      "ring",
      "field",
      "wheat",
      "nature",
      "radial",
      "reveal"
    ],
    keywords_tr: [
      "daire",
      "dairesel",
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "circle",
      "field",
      "gl-transition",
      "nature",
      "radial",
      "reveal",
      "ring",
      "transition",
      "wheat"
    ],
    moods: [
      "enerjik",
      "sakin"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/CropCircles.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "straw",
        label_tr: "straw",
        type: "float",
        default: 0.7,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "satellites",
        label_tr: "satellites",
        type: "int",
        default: 6,
        keyframeable: true,
        min: 3,
        max: 9
      },
      {
        name: "center",
        label_tr: "center",
        type: "vec2",
        default: [
          0.5,
          0.5
        ],
        keyframeable: true,
        min: 3,
        max: 9
      },
      {
        name: "wheat",
        label_tr: "wheat",
        type: "vec4",
        default: [
          0.93,
          0.76,
          0.36,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/CropCircles.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/CropCircles.png",
    file_url: "shaders/sksl/CropCircles.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "a75bdb5b2e4b75c0",
    version: "1.0.0"
  },
  {
    id: "glt_crumple",
    name_tr: "Crumple Ge\xE7i\u015Fi",
    description_tr: "Crumple Ge\xE7i\u015Fi: 3 boyut, ge\xE7i\u015F, ka\u011F\u0131t temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "paper",
      "3d",
      "shrink",
      "shadow"
    ],
    keywords_tr: [
      "3 boyut",
      "ge\xE7i\u015F",
      "ka\u011F\u0131t"
    ],
    keywords_en: [
      "3d",
      "gl-transition",
      "paper",
      "shadow",
      "shrink",
      "transition"
    ],
    moods: [
      "nostaljik",
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Crumple.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "creases",
        label_tr: "creases",
        type: "int",
        default: 16,
        keyframeable: true,
        min: 1,
        max: 32
      },
      {
        name: "size",
        label_tr: "size",
        type: "float",
        default: 0.2,
        keyframeable: true,
        min: 0.05,
        max: 0.4
      },
      {
        name: "direction",
        label_tr: "direction",
        type: "vec2",
        default: [
          1,
          0.4
        ],
        keyframeable: true,
        min: 0.05,
        max: 0.4
      },
      {
        name: "paper",
        label_tr: "paper",
        type: "vec4",
        default: [
          0.96,
          0.95,
          0.91,
          1
        ],
        keyframeable: true
      },
      {
        name: "shadow",
        label_tr: "shadow",
        type: "vec4",
        default: [
          0,
          0,
          0,
          0.45
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Crumple.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Crumple.png",
    file_url: "shaders/sksl/Crumple.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "de4bf6ff6517cf85",
    version: "1.0.0"
  },
  {
    id: "glt_cryo_jets",
    name_tr: "Cryo Jets Ge\xE7i\u015Fi",
    description_tr: "Cryo Jets Ge\xE7i\u015Fi: ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "fog",
      "smoke",
      "stage",
      "organic",
      "reveal"
    ],
    keywords_tr: [
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "fog",
      "gl-transition",
      "organic",
      "reveal",
      "smoke",
      "stage",
      "transition"
    ],
    moods: [
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/CryoJets.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "jets",
        label_tr: "jets",
        type: "float",
        default: 5,
        keyframeable: true,
        min: 2,
        max: 9
      },
      {
        name: "chase",
        label_tr: "chase",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "fogColor",
        label_tr: "fogColor",
        type: "vec4",
        default: [
          0.97,
          0.98,
          1,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "shadeColor",
        label_tr: "shadeColor",
        type: "vec4",
        default: [
          0.72,
          0.8,
          0.92,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/CryoJets.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/CryoJets.png",
    file_url: "shaders/sksl/CryoJets.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "b87827b7bb8f64f8",
    version: "1.0.0"
  },
  {
    id: "glt_cube",
    name_tr: "K\xFCp Ge\xE7i\u015Fi",
    description_tr: "K\xFCp Ge\xE7i\u015Fi: 3 boyut, d\xF6nd\xFCrme, ge\xE7i\u015F, k\xFCp temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "3d",
      "cube",
      "rotate",
      "reflection"
    ],
    keywords_tr: [
      "3 boyut",
      "d\xF6nd\xFCrme",
      "ge\xE7i\u015F",
      "k\xFCp"
    ],
    keywords_en: [
      "3d",
      "cube",
      "gl-transition",
      "reflection",
      "rotate",
      "transition"
    ],
    moods: [
      "enerjik",
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Cube.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "persp",
        label_tr: "persp",
        type: "float",
        default: 0.7,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "unzoom",
        label_tr: "unzoom",
        type: "float",
        default: 0.3,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "reflection",
        label_tr: "reflection",
        type: "float",
        default: 0.4,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "floating",
        label_tr: "floating",
        type: "float",
        default: 3,
        keyframeable: true,
        min: 0,
        max: 20
      },
      {
        name: "shading",
        label_tr: "shading",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Cube.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Cube.png",
    file_url: "shaders/sksl/Cube.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "0fca0d654ac55124",
    version: "1.0.0"
  },
  {
    id: "glt_curtain_rise",
    name_tr: "Perde Rise Ge\xE7i\u015Fi",
    description_tr: "Perde Rise Ge\xE7i\u015Fi: 3 boyut, ge\xE7i\u015F, katlama, perde temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "3d",
      "fold",
      "vertical"
    ],
    keywords_tr: [
      "3 boyut",
      "ge\xE7i\u015F",
      "katlama",
      "perde"
    ],
    keywords_en: [
      "3d",
      "fold",
      "gl-transition",
      "transition",
      "vertical"
    ],
    moods: [
      "do\u011Fal",
      "dramatik",
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/CurtainRise.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "swags",
        label_tr: "swags",
        type: "float",
        default: 3,
        keyframeable: true,
        min: 1,
        max: 8
      },
      {
        name: "sag",
        label_tr: "sag",
        type: "float",
        default: 0.14,
        keyframeable: true,
        min: 0,
        max: 0.3
      },
      {
        name: "ruffles",
        label_tr: "ruffles",
        type: "float",
        default: 14,
        keyframeable: true,
        min: 4,
        max: 30
      },
      {
        name: "shading",
        label_tr: "shading",
        type: "float",
        default: 0.7,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/CurtainRise.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/CurtainRise.png",
    file_url: "shaders/sksl/CurtainRise.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "7ec6c6a658a7d5a2",
    version: "1.0.0"
  },
  {
    id: "glt_curtains",
    name_tr: "Curtains Ge\xE7i\u015Fi",
    description_tr: "Curtains Ge\xE7i\u015Fi: 3 boyut, b\xF6l\xFCnme, ge\xE7i\u015F, katlama temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "split",
      "horizontal",
      "fold",
      "3d"
    ],
    keywords_tr: [
      "3 boyut",
      "b\xF6l\xFCnme",
      "ge\xE7i\u015F",
      "katlama"
    ],
    keywords_en: [
      "3d",
      "fold",
      "gl-transition",
      "horizontal",
      "split",
      "transition"
    ],
    moods: [
      "do\u011Fal",
      "futuristik",
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Curtains.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "folds",
        label_tr: "folds",
        type: "float",
        default: 7,
        keyframeable: true,
        min: 1,
        max: 16
      },
      {
        name: "shading",
        label_tr: "shading",
        type: "float",
        default: 0.7,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "bunch",
        label_tr: "bunch",
        type: "float",
        default: 0.12,
        keyframeable: true,
        min: 0,
        max: 0.4
      },
      {
        name: "sway",
        label_tr: "sway",
        type: "float",
        default: 0.4,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Curtains.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Curtains.png",
    file_url: "shaders/sksl/Curtains.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "91ae554961994f0c",
    version: "1.0.0"
  },
  {
    id: "glt_curved_wipe",
    name_tr: "Curved Silme Ge\xE7i\u015Fi",
    description_tr: "Curved Silme Ge\xE7i\u015Fi: ge\xE7i\u015F, silme temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "wipe",
      "curve",
      "directional",
      "shadow"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "silme"
    ],
    keywords_en: [
      "curve",
      "directional",
      "gl-transition",
      "shadow",
      "transition",
      "wipe"
    ],
    moods: [
      "enerjik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/CurvedWipe.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "direction",
        label_tr: "direction",
        type: "vec2",
        default: [
          0,
          1
        ],
        keyframeable: true
      },
      {
        name: "curvature",
        label_tr: "curvature",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "smoothness",
        label_tr: "smoothness",
        type: "float",
        default: 0.02,
        keyframeable: true,
        min: 0,
        max: 0.2
      },
      {
        name: "shadow",
        label_tr: "shadow",
        type: "vec4",
        default: [
          0,
          0,
          0,
          0.4
        ],
        keyframeable: true,
        min: 0,
        max: 0.2
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/CurvedWipe.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/CurvedWipe.png",
    file_url: "shaders/sksl/CurvedWipe.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "b25090e0d3a76597",
    version: "1.0.0"
  },
  {
    id: "glt_cylinder_roll",
    name_tr: "Cylinder Roll Ge\xE7i\u015Fi",
    description_tr: "Cylinder Roll Ge\xE7i\u015Fi: 3 boyut, bulan\u0131kl\u0131k, ge\xE7i\u015F, renk ayr\u0131m\u0131 temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "3d",
      "roll",
      "motion-blur",
      "vertical",
      "chromatic"
    ],
    keywords_tr: [
      "3 boyut",
      "bulan\u0131kl\u0131k",
      "ge\xE7i\u015F",
      "renk ayr\u0131m\u0131"
    ],
    keywords_en: [
      "3d",
      "chromatic",
      "gl-transition",
      "motion-blur",
      "roll",
      "transition",
      "vertical"
    ],
    moods: [
      "retro",
      "sakin",
      "sinematik"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/CylinderRoll.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "curvature",
        label_tr: "curvature",
        type: "float",
        default: 0.8,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "blur",
        label_tr: "blur",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "shading",
        label_tr: "shading",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "chroma",
        label_tr: "chroma",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "downward",
        label_tr: "downward",
        type: "bool",
        default: false,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/CylinderRoll.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/CylinderRoll.png",
    file_url: "shaders/sksl/CylinderRoll.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "4dd60f8e17723a23",
    version: "1.0.0"
  },
  {
    id: "glt_domino_fall",
    name_tr: "Domino Fall Ge\xE7i\u015Fi",
    description_tr: "Domino Fall Ge\xE7i\u015Fi: 3 boyut, d\xF6nd\xFCrme, ge\xE7i\u015F, \u015Ferit temal\u0131 ge\xE7i\u015F; 6 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "3d",
      "stripes",
      "rotate"
    ],
    keywords_tr: [
      "3 boyut",
      "d\xF6nd\xFCrme",
      "ge\xE7i\u015F",
      "\u015Ferit"
    ],
    keywords_en: [
      "3d",
      "gl-transition",
      "rotate",
      "stripes",
      "transition"
    ],
    moods: [
      "enerjik",
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/DominoFall.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "count",
        label_tr: "count",
        type: "int",
        default: 12,
        keyframeable: true,
        min: 2,
        max: 40
      },
      {
        name: "reverse",
        label_tr: "reverse",
        type: "bool",
        default: false,
        keyframeable: true,
        min: 2,
        max: 40
      },
      {
        name: "knock",
        label_tr: "knock",
        type: "float",
        default: 0.2,
        keyframeable: true,
        min: 0.05,
        max: 1
      },
      {
        name: "lean",
        label_tr: "lean",
        type: "float",
        default: 0.8,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "perspective",
        label_tr: "perspective",
        type: "float",
        default: 0.8,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "shading",
        label_tr: "shading",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/DominoFall.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/DominoFall.png",
    file_url: "shaders/sksl/DominoFall.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "23aa4383747c62ce",
    version: "1.0.0"
  },
  {
    id: "glt_doom_melt",
    name_tr: "Doom Melt Ge\xE7i\u015Fi",
    description_tr: "Doom Melt Ge\xE7i\u015Fi: ge\xE7i\u015F, silme temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "melt",
      "columns",
      "retro"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "silme"
    ],
    keywords_en: [
      "columns",
      "gl-transition",
      "melt",
      "retro",
      "transition"
    ],
    moods: [
      "enerjik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/DoomMelt.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "bars",
        label_tr: "bars",
        type: "int",
        default: 30,
        keyframeable: true
      },
      {
        name: "amplitude",
        label_tr: "amplitude",
        type: "float",
        default: 2,
        keyframeable: true
      },
      {
        name: "noise",
        label_tr: "noise",
        type: "float",
        default: 0.1,
        keyframeable: true
      },
      {
        name: "frequency",
        label_tr: "frequency",
        type: "float",
        default: 0.5,
        keyframeable: true
      },
      {
        name: "dripScale",
        label_tr: "dripScale",
        type: "float",
        default: 0.5,
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/DoomMelt.glsl",
      commit: "938f483",
      author: "Zeh Fernando"
    },
    attribution_required: false,
    preview_url: "previews/DoomMelt.png",
    file_url: "shaders/sksl/DoomMelt.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "d07e5cf2f37deb79",
    version: "1.0.0"
  },
  {
    id: "glt_downburst",
    name_tr: "Downburst Ge\xE7i\u015Fi",
    description_tr: "Downburst Ge\xE7i\u015Fi: bulut, ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "weather",
      "rain",
      "storm",
      "nature",
      "reveal"
    ],
    keywords_tr: [
      "bulut",
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "gl-transition",
      "nature",
      "rain",
      "reveal",
      "storm",
      "transition",
      "weather"
    ],
    moods: [
      "do\u011Fal"
    ],
    purposes: [
      "atmosfer"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Downburst.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "center",
        label_tr: "center",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "rain",
        label_tr: "rain",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "hazeColor",
        label_tr: "hazeColor",
        type: "vec4",
        default: [
          0.5,
          0.54,
          0.6,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "rainColor",
        label_tr: "rainColor",
        type: "vec4",
        default: [
          0.86,
          0.9,
          0.95,
          0.55
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Downburst.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Downburst.png",
    file_url: "shaders/sksl/Downburst.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "1fde31dd37c3ffba",
    version: "1.0.0"
  },
  {
    id: "glt_drape",
    name_tr: "Drape Ge\xE7i\u015Fi",
    description_tr: "Drape Ge\xE7i\u015Fi: 3 boyut, ge\xE7i\u015F, katlama temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "fabric",
      "fold",
      "vertical",
      "3d",
      "shadow"
    ],
    keywords_tr: [
      "3 boyut",
      "ge\xE7i\u015F",
      "katlama"
    ],
    keywords_en: [
      "3d",
      "fabric",
      "fold",
      "gl-transition",
      "shadow",
      "transition",
      "vertical"
    ],
    moods: [
      "do\u011Fal",
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Drape.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "folds",
        label_tr: "folds",
        type: "float",
        default: 6,
        keyframeable: true,
        min: 1,
        max: 16
      },
      {
        name: "depth",
        label_tr: "depth",
        type: "float",
        default: 0.7,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "sway",
        label_tr: "sway",
        type: "float",
        default: 0.4,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "shadow",
        label_tr: "shadow",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Drape.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Drape.png",
    file_url: "shaders/sksl/Drape.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "70dcedf03765e5a0",
    version: "1.0.0"
  },
  {
    id: "glt_echo_slide",
    name_tr: "Echo Kayd\u0131rma Ge\xE7i\u015Fi",
    description_tr: "Echo Kayd\u0131rma Ge\xE7i\u015Fi: ge\xE7i\u015F, kayd\u0131rma temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "slide",
      "echo",
      "strobe",
      "directional"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "kayd\u0131rma"
    ],
    keywords_en: [
      "directional",
      "echo",
      "gl-transition",
      "slide",
      "strobe",
      "transition"
    ],
    moods: [
      "enerjik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/EchoSlide.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "direction",
        label_tr: "direction",
        type: "vec2",
        default: [
          1,
          0
        ],
        keyframeable: true
      },
      {
        name: "echoes",
        label_tr: "echoes",
        type: "int",
        default: 4,
        keyframeable: true,
        min: 1,
        max: 7
      },
      {
        name: "trail",
        label_tr: "trail",
        type: "float",
        default: 0.25,
        keyframeable: true,
        min: 0.05,
        max: 0.6
      },
      {
        name: "decay",
        label_tr: "decay",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/EchoSlide.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/EchoSlide.png",
    file_url: "shaders/sksl/EchoSlide.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "55abd0b3e2ba6d1a",
    version: "1.0.0"
  },
  {
    id: "glt_equalizer_wipe",
    name_tr: "Equalizer Silme Ge\xE7i\u015Fi",
    description_tr: "Equalizer Silme Ge\xE7i\u015Fi: ge\xE7i\u015F, silme temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "wipe",
      "bars",
      "music",
      "vertical",
      "retro"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "silme"
    ],
    keywords_en: [
      "bars",
      "gl-transition",
      "music",
      "retro",
      "transition",
      "vertical",
      "wipe"
    ],
    moods: [
      "enerjik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/EqualizerWipe.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "bars",
        label_tr: "bars",
        type: "int",
        default: 16,
        keyframeable: true,
        min: 4,
        max: 48
      },
      {
        name: "bounce",
        label_tr: "bounce",
        type: "float",
        default: 0.3,
        keyframeable: true,
        min: 0,
        max: 0.6
      },
      {
        name: "segments",
        label_tr: "segments",
        type: "int",
        default: 24,
        keyframeable: true,
        min: 0,
        max: 64
      },
      {
        name: "capColor",
        label_tr: "capColor",
        type: "vec4",
        default: [
          1,
          1,
          1,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 64
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/EqualizerWipe.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/EqualizerWipe.png",
    file_url: "shaders/sksl/EqualizerWipe.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "5c13e6dd9483dc3f",
    version: "1.0.0"
  },
  {
    id: "glt_eye_blink",
    name_tr: "Eye Blink Ge\xE7i\u015Fi",
    description_tr: "Eye Blink Ge\xE7i\u015Fi: bulan\u0131kl\u0131k, ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "blink",
      "eye",
      "blur",
      "shape"
    ],
    keywords_tr: [
      "bulan\u0131kl\u0131k",
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "blink",
      "blur",
      "eye",
      "gl-transition",
      "shape",
      "transition"
    ],
    moods: [
      "sakin"
    ],
    purposes: [
      "atmosfer"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/EyeBlink.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "blur",
        label_tr: "blur",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "softness",
        label_tr: "softness",
        type: "float",
        default: 0.12,
        keyframeable: true,
        min: 0.01,
        max: 0.3
      },
      {
        name: "blinks",
        label_tr: "blinks",
        type: "int",
        default: 1,
        keyframeable: true,
        min: 1,
        max: 2
      },
      {
        name: "color",
        label_tr: "color",
        type: "vec4",
        default: [
          0.03,
          0.02,
          0.02,
          1
        ],
        keyframeable: true,
        min: 1,
        max: 2
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/EyeBlink.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/EyeBlink.png",
    file_url: "shaders/sksl/EyeBlink.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "f8655dba55f17cd9",
    version: "1.0.0"
  },
  {
    id: "glt_faceted_glass",
    name_tr: "Faceted Glass Ge\xE7i\u015Fi",
    description_tr: "Faceted Glass Ge\xE7i\u015Fi: cam, ge\xE7i\u015F, karanl\u0131k temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "glass",
      "refraction",
      "facets",
      "voronoi",
      "distortion"
    ],
    keywords_tr: [
      "cam",
      "ge\xE7i\u015F",
      "karanl\u0131k"
    ],
    keywords_en: [
      "distortion",
      "facets",
      "gl-transition",
      "glass",
      "refraction",
      "transition",
      "voronoi"
    ],
    moods: [
      "karanl\u0131k",
      "sinematik"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/FacetedGlass.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "facets",
        label_tr: "facets",
        type: "float",
        default: 5,
        keyframeable: true,
        min: 2,
        max: 20
      },
      {
        name: "refraction",
        label_tr: "refraction",
        type: "float",
        default: 0.1,
        keyframeable: true,
        min: 0,
        max: 0.3
      },
      {
        name: "bevel",
        label_tr: "bevel",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "highlight",
        label_tr: "highlight",
        type: "vec4",
        default: [
          1,
          0.98,
          0.92,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "seed",
        label_tr: "seed",
        type: "float",
        default: 0,
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "heavy",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/FacetedGlass.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/FacetedGlass.png",
    file_url: "shaders/sksl/FacetedGlass.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "46911a1b40a74509",
    version: "1.0.0"
  },
  {
    id: "glt_film_leader",
    name_tr: "Film Leader Ge\xE7i\u015Fi",
    description_tr: "Film Leader Ge\xE7i\u015Fi: dairesel, ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "retro",
      "film",
      "countdown",
      "radial",
      "clock"
    ],
    keywords_tr: [
      "dairesel",
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "clock",
      "countdown",
      "film",
      "gl-transition",
      "radial",
      "retro",
      "transition"
    ],
    moods: [
      "enerjik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/FilmLeader.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "count",
        label_tr: "count",
        type: "int",
        default: 3,
        keyframeable: true,
        min: 1,
        max: 5
      },
      {
        name: "wear",
        label_tr: "wear",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "leaderColor",
        label_tr: "leaderColor",
        type: "vec4",
        default: [
          0.8,
          0.78,
          0.74,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "inkColor",
        label_tr: "inkColor",
        type: "vec4",
        default: [
          0.07,
          0.07,
          0.07,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/FilmLeader.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/FilmLeader.png",
    file_url: "shaders/sksl/FilmLeader.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "ecada4359c6b3a09",
    version: "1.0.0"
  },
  {
    id: "glt_film_strip",
    name_tr: "Film Strip Ge\xE7i\u015Fi",
    description_tr: "Film Strip Ge\xE7i\u015Fi: bulan\u0131kl\u0131k, ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 6 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "retro",
      "vertical",
      "motion-blur",
      "film"
    ],
    keywords_tr: [
      "bulan\u0131kl\u0131k",
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "film",
      "gl-transition",
      "motion-blur",
      "retro",
      "transition",
      "vertical"
    ],
    moods: [
      "sakin"
    ],
    purposes: [
      "atmosfer"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/FilmStrip.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "frames",
        label_tr: "frames",
        type: "int",
        default: 2,
        keyframeable: true,
        min: 1,
        max: 6
      },
      {
        name: "shrink",
        label_tr: "shrink",
        type: "float",
        default: 0.2,
        keyframeable: true,
        min: 0,
        max: 0.4
      },
      {
        name: "blur",
        label_tr: "blur",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "weave",
        label_tr: "weave",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "filmColor",
        label_tr: "filmColor",
        type: "vec4",
        default: [
          0.06,
          0.05,
          0.05,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "holeColor",
        label_tr: "holeColor",
        type: "vec4",
        default: [
          0.96,
          0.93,
          0.85,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/FilmStrip.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/FilmStrip.png",
    file_url: "shaders/sksl/FilmStrip.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "6974af6fcd65fa70",
    version: "1.0.0"
  },
  {
    id: "glt_flame_wipe",
    name_tr: "Flame Silme Ge\xE7i\u015Fi",
    description_tr: "Flame Silme Ge\xE7i\u015Fi: ge\xE7i\u015F, silme, yanma temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "fire",
      "flame",
      "burn",
      "wipe",
      "directional"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "silme",
      "yanma"
    ],
    keywords_en: [
      "burn",
      "directional",
      "fire",
      "flame",
      "gl-transition",
      "transition",
      "wipe"
    ],
    moods: [
      "dramatik",
      "enerjik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/FlameWipe.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "direction",
        label_tr: "direction",
        type: "vec2",
        default: [
          0,
          1
        ],
        keyframeable: true
      },
      {
        name: "height",
        label_tr: "height",
        type: "float",
        default: 0.4,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "scorch",
        label_tr: "scorch",
        type: "float",
        default: 0.7,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "glow",
        label_tr: "glow",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "color",
        label_tr: "color",
        type: "vec3",
        default: [
          1,
          0.4,
          0.08
        ],
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/FlameWipe.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/FlameWipe.png",
    file_url: "shaders/sksl/FlameWipe.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "e55a7aed008c99c0",
    version: "1.0.0"
  },
  {
    id: "glt_flow_dissolve",
    name_tr: "Flow Erime Ge\xE7i\u015Fi",
    description_tr: "Flow Erime Ge\xE7i\u015Fi: ge\xE7i\u015F, girdap, silme temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "flow",
      "fluid",
      "organic",
      "swirl",
      "curl",
      "wipe"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "girdap",
      "silme"
    ],
    keywords_en: [
      "curl",
      "flow",
      "fluid",
      "gl-transition",
      "organic",
      "swirl",
      "transition",
      "wipe"
    ],
    moods: [
      "enerjik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/FlowDissolve.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "direction",
        label_tr: "direction",
        type: "vec2",
        default: [
          1,
          0
        ],
        keyframeable: true
      },
      {
        name: "travel",
        label_tr: "travel",
        type: "float",
        default: 0.4,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "swirl",
        label_tr: "swirl",
        type: "float",
        default: 1,
        keyframeable: true,
        min: 0,
        max: 2
      },
      {
        name: "seed",
        label_tr: "seed",
        type: "float",
        default: 0,
        keyframeable: true,
        min: 0,
        max: 2
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/FlowDissolve.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/FlowDissolve.png",
    file_url: "shaders/sksl/FlowDissolve.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "cc714a0aa3f56fad",
    version: "1.0.0"
  },
  {
    id: "glt_foil_balloon",
    name_tr: "Foil Balloon Ge\xE7i\u015Fi",
    description_tr: "Foil Balloon Ge\xE7i\u015Fi: 3 boyut, ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "3d",
      "balloon",
      "inflate",
      "foil",
      "reflection"
    ],
    keywords_tr: [
      "3 boyut",
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "3d",
      "balloon",
      "foil",
      "gl-transition",
      "inflate",
      "reflection",
      "transition"
    ],
    moods: [
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/FoilBalloon.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "puff",
        label_tr: "puff",
        type: "float",
        default: 0.34,
        keyframeable: true,
        min: 0.1,
        max: 0.5
      },
      {
        name: "shine",
        label_tr: "shine",
        type: "float",
        default: 0.85,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "tumble",
        label_tr: "tumble",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "sky",
        label_tr: "sky",
        type: "vec4",
        default: [
          0.56,
          0.74,
          0.88,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/FoilBalloon.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/FoilBalloon.png",
    file_url: "shaders/sksl/FoilBalloon.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "2e56841a98eb265a",
    version: "1.0.0"
  },
  {
    id: "glt_frost_wipe",
    name_tr: "Frost Silme Ge\xE7i\u015Fi",
    description_tr: "Frost Silme Ge\xE7i\u015Fi: bulan\u0131kl\u0131k, ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "frost",
      "ice",
      "crystal",
      "blur",
      "cover"
    ],
    keywords_tr: [
      "bulan\u0131kl\u0131k",
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "blur",
      "cover",
      "crystal",
      "frost",
      "gl-transition",
      "ice",
      "transition"
    ],
    moods: [
      "sakin"
    ],
    purposes: [
      "atmosfer"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/FrostWipe.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "spread",
        label_tr: "spread",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "scale",
        label_tr: "scale",
        type: "float",
        default: 5,
        keyframeable: true,
        min: 2,
        max: 12
      },
      {
        name: "blur",
        label_tr: "blur",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "color",
        label_tr: "color",
        type: "vec4",
        default: [
          0.86,
          0.93,
          1,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "heavy",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/FrostWipe.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/FrostWipe.png",
    file_url: "shaders/sksl/FrostWipe.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "58b315edfb0bdf09",
    version: "1.0.0"
  },
  {
    id: "glt_gallery",
    name_tr: "Gallery Ge\xE7i\u015Fi",
    description_tr: "Gallery Ge\xE7i\u015Fi: 3 boyut, ge\xE7i\u015F, kayd\u0131rma temal\u0131 ge\xE7i\u015F; 6 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "3d",
      "perspective",
      "gallery",
      "slide",
      "reflection",
      "directional"
    ],
    keywords_tr: [
      "3 boyut",
      "ge\xE7i\u015F",
      "kayd\u0131rma"
    ],
    keywords_en: [
      "3d",
      "directional",
      "gallery",
      "gl-transition",
      "perspective",
      "reflection",
      "slide",
      "transition"
    ],
    moods: [
      "enerjik",
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Gallery.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "direction",
        label_tr: "direction",
        type: "float",
        default: 1,
        keyframeable: true
      },
      {
        name: "tilt",
        label_tr: "tilt",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "gap",
        label_tr: "gap",
        type: "float",
        default: 0.15,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "zoom",
        label_tr: "zoom",
        type: "float",
        default: 2,
        keyframeable: true,
        min: 0.2,
        max: 3
      },
      {
        name: "reflection",
        label_tr: "reflection",
        type: "float",
        default: 0.3,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "background",
        label_tr: "background",
        type: "vec4",
        default: [
          0.07,
          0.07,
          0.08,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Gallery.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Gallery.png",
    file_url: "shaders/sksl/Gallery.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "4b1ff068a2b9fa73",
    version: "1.0.0"
  },
  {
    id: "glt_gels",
    name_tr: "Gels Ge\xE7i\u015Fi",
    description_tr: "Gels Ge\xE7i\u015Fi: ge\xE7i\u015F, \u0131\u015F\u0131k temal\u0131 ge\xE7i\u015F; 7 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "color",
      "light",
      "overlap",
      "geometric",
      "xor"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "\u0131\u015F\u0131k"
    ],
    keywords_en: [
      "color",
      "geometric",
      "gl-transition",
      "light",
      "overlap",
      "transition",
      "xor"
    ],
    moods: [
      "parlak"
    ],
    purposes: [
      "atmosfer"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Gels.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "density",
        label_tr: "density",
        type: "float",
        default: 0.85,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "width",
        label_tr: "width",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0.1,
        max: 1
      },
      {
        name: "color1",
        label_tr: "color1",
        type: "vec4",
        default: [
          1,
          0.25,
          0.5,
          1
        ],
        keyframeable: true,
        min: 0.1,
        max: 1
      },
      {
        name: "color2",
        label_tr: "color2",
        type: "vec4",
        default: [
          0.2,
          0.8,
          1,
          1
        ],
        keyframeable: true
      },
      {
        name: "color3",
        label_tr: "color3",
        type: "vec4",
        default: [
          1,
          0.85,
          0.2,
          1
        ],
        keyframeable: true
      },
      {
        name: "color4",
        label_tr: "color4",
        type: "vec4",
        default: [
          0.55,
          0.45,
          1,
          1
        ],
        keyframeable: true
      },
      {
        name: "color5",
        label_tr: "color5",
        type: "vec4",
        default: [
          1,
          0.55,
          0.25,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Gels.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Gels.png",
    file_url: "shaders/sksl/Gels.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "b212c0e71eeaa4c4",
    version: "1.0.0"
  },
  {
    id: "glt_geometric_collage",
    name_tr: "Geometric Collage Ge\xE7i\u015Fi",
    description_tr: "Geometric Collage Ge\xE7i\u015Fi: d\xF6nd\xFCrme, ge\xE7i\u015F, ka\u011F\u0131t temal\u0131 ge\xE7i\u015F; 7 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "geometric",
      "shapes",
      "collage",
      "rotate",
      "color"
    ],
    keywords_tr: [
      "d\xF6nd\xFCrme",
      "ge\xE7i\u015F",
      "ka\u011F\u0131t"
    ],
    keywords_en: [
      "collage",
      "color",
      "geometric",
      "gl-transition",
      "rotate",
      "shapes",
      "transition"
    ],
    moods: [
      "enerjik",
      "nostaljik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/GeometricCollage.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "cells",
        label_tr: "cells",
        type: "int",
        default: 2,
        keyframeable: true,
        min: 1,
        max: 5
      },
      {
        name: "stagger",
        label_tr: "stagger",
        type: "float",
        default: 1,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "plates",
        label_tr: "plates",
        type: "bool",
        default: true,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "color1",
        label_tr: "color1",
        type: "vec4",
        default: [
          0.89,
          0.22,
          0.17,
          1
        ],
        keyframeable: true
      },
      {
        name: "color2",
        label_tr: "color2",
        type: "vec4",
        default: [
          0.97,
          0.77,
          0.15,
          1
        ],
        keyframeable: true
      },
      {
        name: "color3",
        label_tr: "color3",
        type: "vec4",
        default: [
          0.14,
          0.32,
          0.66,
          1
        ],
        keyframeable: true
      },
      {
        name: "shadow",
        label_tr: "shadow",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "heavy",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/GeometricCollage.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/GeometricCollage.png",
    file_url: "shaders/sksl/GeometricCollage.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "34df86af14585835",
    version: "1.0.0"
  },
  {
    id: "glt_girih",
    name_tr: "Girih Ge\xE7i\u015Fi",
    description_tr: "Girih Ge\xE7i\u015Fi: ge\xE7i\u015F, y\u0131ld\u0131z temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "geometry",
      "pattern",
      "star",
      "hexagon",
      "lattice",
      "interlace",
      "ornament"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "y\u0131ld\u0131z"
    ],
    keywords_en: [
      "geometry",
      "gl-transition",
      "hexagon",
      "interlace",
      "lattice",
      "ornament",
      "pattern",
      "star",
      "transition"
    ],
    moods: [
      "parlak"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Girih.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "cells",
        label_tr: "cells",
        type: "float",
        default: 3,
        keyframeable: true,
        min: 1.5,
        max: 6
      },
      {
        name: "strapWidth",
        label_tr: "strapWidth",
        type: "float",
        default: 0.05,
        keyframeable: true,
        min: 0.02,
        max: 0.09
      },
      {
        name: "center",
        label_tr: "center",
        type: "vec2",
        default: [
          0.5,
          0.5
        ],
        keyframeable: true,
        min: 0.02,
        max: 0.09
      },
      {
        name: "strapColor",
        label_tr: "strapColor",
        type: "vec4",
        default: [
          0.97,
          0.9,
          0.74,
          1
        ],
        keyframeable: true
      },
      {
        name: "outlineColor",
        label_tr: "outlineColor",
        type: "vec4",
        default: [
          0.1,
          0.27,
          0.36,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Girih.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Girih.png",
    file_url: "shaders/sksl/Girih.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "fe45f2a99b12f9b3",
    version: "1.0.0"
  },
  {
    id: "glt_glint_dissolve",
    name_tr: "Glint Erime Ge\xE7i\u015Fi",
    description_tr: "Glint Erime Ge\xE7i\u015Fi: erime, ge\xE7i\u015F, y\u0131ld\u0131z, \u0131\u015F\u0131k temal\u0131 ge\xE7i\u015F; 7 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "light",
      "glints",
      "sparkle",
      "dissolve"
    ],
    keywords_tr: [
      "erime",
      "ge\xE7i\u015F",
      "y\u0131ld\u0131z",
      "\u0131\u015F\u0131k"
    ],
    keywords_en: [
      "dissolve",
      "gl-transition",
      "glints",
      "light",
      "sparkle",
      "transition"
    ],
    moods: [
      "parlak",
      "sakin"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/GlintDissolve.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "size",
        label_tr: "size",
        type: "float",
        default: 0.15,
        keyframeable: true,
        min: 0.02,
        max: 0.3
      },
      {
        name: "threshold",
        label_tr: "threshold",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "intensity",
        label_tr: "intensity",
        type: "float",
        default: 2,
        keyframeable: true,
        min: 0,
        max: 4
      },
      {
        name: "diagonals",
        label_tr: "diagonals",
        type: "bool",
        default: false,
        keyframeable: true,
        min: 0,
        max: 4
      },
      {
        name: "rotation",
        label_tr: "rotation",
        type: "float",
        default: 0,
        keyframeable: true,
        min: -45,
        max: 45
      },
      {
        name: "rainbow",
        label_tr: "rainbow",
        type: "float",
        default: 0.35,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "tint",
        label_tr: "tint",
        type: "vec3",
        default: [
          1,
          0.95,
          0.85
        ],
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/GlintDissolve.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/GlintDissolve.png",
    file_url: "shaders/sksl/GlintDissolve.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "fdd4f485b03df164",
    version: "1.0.0"
  },
  {
    id: "glt_glitch_flicker",
    name_tr: "Bozulma Flicker Ge\xE7i\u015Fi",
    description_tr: "Bozulma Flicker Ge\xE7i\u015Fi: bozulma, ge\xE7i\u015F, renk ayr\u0131m\u0131 temal\u0131 ge\xE7i\u015F; 6 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "glitch",
      "flicker",
      "chromatic",
      "scanlines"
    ],
    keywords_tr: [
      "bozulma",
      "ge\xE7i\u015F",
      "renk ayr\u0131m\u0131"
    ],
    keywords_en: [
      "chromatic",
      "flicker",
      "gl-transition",
      "glitch",
      "scanlines",
      "transition"
    ],
    moods: [
      "futuristik",
      "retro"
    ],
    purposes: [
      "atmosfer"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/GlitchFlicker.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "frameRate",
        label_tr: "frameRate",
        type: "float",
        default: 24,
        keyframeable: true
      },
      {
        name: "rgbOffset",
        label_tr: "rgbOffset",
        type: "float",
        default: 0.014,
        keyframeable: true
      },
      {
        name: "blockAmount",
        label_tr: "blockAmount",
        type: "float",
        default: 0.72,
        keyframeable: true
      },
      {
        name: "ghostAmount",
        label_tr: "ghostAmount",
        type: "float",
        default: 0.62,
        keyframeable: true
      },
      {
        name: "redCyan",
        label_tr: "redCyan",
        type: "float",
        default: 0.58,
        keyframeable: true
      },
      {
        name: "scanline",
        label_tr: "scanline",
        type: "float",
        default: 0.075,
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/GlitchFlicker.glsl",
      commit: "938f483",
      author: "bread"
    },
    attribution_required: false,
    preview_url: "previews/GlitchFlicker.png",
    file_url: "shaders/sksl/GlitchFlicker.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "8214aeff45aa1751",
    version: "1.0.0"
  },
  {
    id: "glt_glitter_dissolve",
    name_tr: "Glitter Erime Ge\xE7i\u015Fi",
    description_tr: "Glitter Erime Ge\xE7i\u015Fi: 3 boyut, erime, ge\xE7i\u015F, karo temal\u0131 ge\xE7i\u015F; 6 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "tiles",
      "flip",
      "3d",
      "sparkle",
      "dissolve"
    ],
    keywords_tr: [
      "3 boyut",
      "erime",
      "ge\xE7i\u015F",
      "karo",
      "rastgele",
      "\u0131\u015F\u0131k"
    ],
    keywords_en: [
      "3d",
      "dissolve",
      "flip",
      "gl-transition",
      "sparkle",
      "tiles",
      "transition"
    ],
    moods: [
      "enerjik",
      "parlak",
      "retro"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/GlitterDissolve.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "tiles",
        label_tr: "tiles",
        type: "float",
        default: 20,
        keyframeable: true,
        min: 6,
        max: 60
      },
      {
        name: "hexagons",
        label_tr: "hexagons",
        type: "bool",
        default: false,
        keyframeable: true,
        min: 6,
        max: 60
      },
      {
        name: "sparkle",
        label_tr: "sparkle",
        type: "float",
        default: 1,
        keyframeable: true,
        min: 0,
        max: 2
      },
      {
        name: "glint",
        label_tr: "glint",
        type: "vec3",
        default: [
          1,
          0.97,
          0.9
        ],
        keyframeable: true,
        min: 0,
        max: 2
      },
      {
        name: "seed",
        label_tr: "seed",
        type: "float",
        default: 0,
        keyframeable: true,
        min: 0,
        max: 100
      },
      {
        name: "backColor",
        label_tr: "backColor",
        type: "vec4",
        default: [
          0.04,
          0.04,
          0.05,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 100
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/GlitterDissolve.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/GlitterDissolve.png",
    file_url: "shaders/sksl/GlitterDissolve.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "f53c567bc6170232",
    version: "1.0.0"
  },
  {
    id: "glt_glow_dissolve",
    name_tr: "Glow Erime Ge\xE7i\u015Fi",
    description_tr: "Glow Erime Ge\xE7i\u015Fi: erime, ge\xE7i\u015F, yanma temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "dissolve",
      "burn",
      "glow"
    ],
    keywords_tr: [
      "erime",
      "ge\xE7i\u015F",
      "yanma"
    ],
    keywords_en: [
      "burn",
      "dissolve",
      "gl-transition",
      "glow",
      "transition"
    ],
    moods: [
      "dramatik",
      "sakin"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/GlowDissolve.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "uLineWidth",
        label_tr: "uLineWidth",
        type: "float",
        default: 0.1,
        keyframeable: true
      },
      {
        name: "uSpreadClr",
        label_tr: "uSpreadClr",
        type: "vec3",
        default: [
          1,
          0,
          0
        ],
        keyframeable: true
      },
      {
        name: "uHotClr",
        label_tr: "uHotClr",
        type: "vec3",
        default: [
          0.9,
          0.9,
          0.2
        ],
        keyframeable: true
      },
      {
        name: "uPow",
        label_tr: "uPow",
        type: "float",
        default: 5,
        keyframeable: true
      },
      {
        name: "uIntensity",
        label_tr: "uIntensity",
        type: "float",
        default: 1,
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/GlowDissolve.glsl",
      commit: "938f483",
      author: "hjm1fb"
    },
    attribution_required: false,
    preview_url: "previews/GlowDissolve.png",
    file_url: "shaders/sksl/GlowDissolve.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "f075b2178077fda4",
    version: "1.0.0"
  },
  {
    id: "glt_golden_hour",
    name_tr: "Golden Hour Ge\xE7i\u015Fi",
    description_tr: "Golden Hour Ge\xE7i\u015Fi: ge\xE7i\u015F, \u0131\u015F\u0131k temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "light",
      "sun",
      "shadow",
      "sunset",
      "warm",
      "day"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "\u0131\u015F\u0131k"
    ],
    keywords_en: [
      "day",
      "gl-transition",
      "light",
      "shadow",
      "sun",
      "sunset",
      "transition",
      "warm"
    ],
    moods: [
      "parlak"
    ],
    purposes: [
      "atmosfer"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/GoldenHour.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "reach",
        label_tr: "reach",
        type: "float",
        default: 0.3,
        keyframeable: true,
        min: 0,
        max: 0.5
      },
      {
        name: "dusk",
        label_tr: "dusk",
        type: "float",
        default: 0.85,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "goldColor",
        label_tr: "goldColor",
        type: "vec4",
        default: [
          1,
          0.76,
          0.48,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "sunsetColor",
        label_tr: "sunsetColor",
        type: "vec4",
        default: [
          1,
          0.42,
          0.21,
          1
        ],
        keyframeable: true
      },
      {
        name: "skyColor",
        label_tr: "skyColor",
        type: "vec4",
        default: [
          0.55,
          0.6,
          0.9,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/GoldenHour.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/GoldenHour.png",
    file_url: "shaders/sksl/GoldenHour.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "caf660802e30a555",
    version: "1.0.0"
  },
  {
    id: "glt_gooey_wipe",
    name_tr: "Gooey Silme Ge\xE7i\u015Fi",
    description_tr: "Gooey Silme Ge\xE7i\u015Fi: ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "blob",
      "liquid",
      "organic",
      "reveal"
    ],
    keywords_tr: [
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "blob",
      "gl-transition",
      "liquid",
      "organic",
      "reveal",
      "transition"
    ],
    moods: [
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/GooeyWipe.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "blobs",
        label_tr: "blobs",
        type: "float",
        default: 5,
        keyframeable: true,
        min: 2,
        max: 12
      },
      {
        name: "smoothness",
        label_tr: "smoothness",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "highlight",
        label_tr: "highlight",
        type: "vec4",
        default: [
          1,
          1,
          1,
          0.7
        ],
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "shadow",
        label_tr: "shadow",
        type: "vec4",
        default: [
          0,
          0,
          0,
          0.3
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/GooeyWipe.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/GooeyWipe.png",
    file_url: "shaders/sksl/GooeyWipe.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "999f62b463389177",
    version: "1.0.0"
  },
  {
    id: "glt_gravity_lens",
    name_tr: "Gravity Lens Ge\xE7i\u015Fi",
    description_tr: "Gravity Lens Ge\xE7i\u015Fi: bozulma, ge\xE7i\u015F, karanl\u0131k, lens temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "distort",
      "lens",
      "space",
      "circular",
      "dark"
    ],
    keywords_tr: [
      "bozulma",
      "ge\xE7i\u015F",
      "karanl\u0131k",
      "lens",
      "\u0131\u015F\u0131k"
    ],
    keywords_en: [
      "circular",
      "dark",
      "distort",
      "gl-transition",
      "lens",
      "space",
      "transition"
    ],
    moods: [
      "futuristik",
      "karanl\u0131k",
      "parlak"
    ],
    purposes: [
      "atmosfer",
      "odak"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/GravityLens.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "center",
        label_tr: "center",
        type: "vec2",
        default: [
          0.5,
          0.5
        ],
        keyframeable: true
      },
      {
        name: "strength",
        label_tr: "strength",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1.5
      },
      {
        name: "glow",
        label_tr: "glow",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "hole",
        label_tr: "hole",
        type: "vec4",
        default: [
          0,
          0,
          0,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/GravityLens.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/GravityLens.png",
    file_url: "shaders/sksl/GravityLens.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "0d9d3fc4ec1c2b8f",
    version: "1.0.0"
  },
  {
    id: "glt_grid_flip",
    name_tr: "Grid Flip Ge\xE7i\u015Fi",
    description_tr: "Grid Flip Ge\xE7i\u015Fi: 3 boyut, ge\xE7i\u015F, karo temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "grid",
      "tiles",
      "flip",
      "3d"
    ],
    keywords_tr: [
      "3 boyut",
      "ge\xE7i\u015F",
      "karo"
    ],
    keywords_en: [
      "3d",
      "flip",
      "gl-transition",
      "grid",
      "tiles",
      "transition"
    ],
    moods: [
      "retro",
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/GridFlip.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "size",
        label_tr: "size",
        type: "float",
        default: [
          4,
          4
        ],
        keyframeable: true
      },
      {
        name: "pause",
        label_tr: "pause",
        type: "float",
        default: 0.1,
        keyframeable: true,
        min: 0,
        max: 0.4
      },
      {
        name: "dividerWidth",
        label_tr: "dividerWidth",
        type: "float",
        default: 0.05,
        keyframeable: true,
        min: 0,
        max: 0.4
      },
      {
        name: "bgcolor",
        label_tr: "bgcolor",
        type: "vec4",
        default: [
          0,
          0,
          0,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 0.4
      },
      {
        name: "randomness",
        label_tr: "randomness",
        type: "float",
        default: 0.1,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/GridFlip.glsl",
      commit: "938f483",
      author: "TimDonselaar"
    },
    attribution_required: false,
    preview_url: "previews/GridFlip.png",
    file_url: "shaders/sksl/GridFlip.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "993c50a99d4f076c",
    version: "1.0.0"
  },
  {
    id: "glt_heart_wipe",
    name_tr: "Kalp Silme Ge\xE7i\u015Fi",
    description_tr: "Kalp Silme Ge\xE7i\u015Fi: ge\xE7i\u015F, kalp, silme temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "shape",
      "wipe",
      "heart"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "kalp",
      "silme"
    ],
    keywords_en: [
      "gl-transition",
      "heart",
      "shape",
      "transition",
      "wipe"
    ],
    moods: [
      "enerjik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/HeartWipe.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "center",
        label_tr: "center",
        type: "vec2",
        default: [
          0.5,
          0.5
        ],
        keyframeable: true
      },
      {
        name: "smoothness",
        label_tr: "smoothness",
        type: "float",
        default: 6e-3,
        keyframeable: true,
        min: 0,
        max: 0.1
      },
      {
        name: "pulse",
        label_tr: "pulse",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "glowColor",
        label_tr: "glowColor",
        type: "vec3",
        default: [
          1,
          0.85,
          0.9
        ],
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "glow",
        label_tr: "glow",
        type: "float",
        default: 0.3,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/HeartWipe.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/HeartWipe.png",
    file_url: "shaders/sksl/HeartWipe.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "abc991aeeba3dc69",
    version: "1.0.0"
  },
  {
    id: "glt_hologram",
    name_tr: "Hologram Ge\xE7i\u015Fi",
    description_tr: "Hologram Ge\xE7i\u015Fi: bozulma, ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "hologram",
      "sci-fi",
      "scanlines",
      "flicker",
      "glitch"
    ],
    keywords_tr: [
      "bozulma",
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "flicker",
      "gl-transition",
      "glitch",
      "hologram",
      "scanlines",
      "sci-fi",
      "transition"
    ],
    moods: [
      "futuristik"
    ],
    purposes: [
      "atmosfer"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Hologram.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "tint",
        label_tr: "tint",
        type: "vec3",
        default: [
          0.2,
          0.75,
          1
        ],
        keyframeable: true
      },
      {
        name: "background",
        label_tr: "background",
        type: "vec4",
        default: [
          0,
          0.02,
          0.05,
          1
        ],
        keyframeable: true
      },
      {
        name: "scanlines",
        label_tr: "scanlines",
        type: "float",
        default: 150,
        keyframeable: true,
        min: 20,
        max: 300
      },
      {
        name: "jitter",
        label_tr: "jitter",
        type: "float",
        default: 0.04,
        keyframeable: true,
        min: 0,
        max: 0.2
      },
      {
        name: "flicker",
        label_tr: "flicker",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Hologram.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Hologram.png",
    file_url: "shaders/sksl/Hologram.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "f90f32dd12f84180",
    version: "1.0.0"
  },
  {
    id: "glt_horizontal_hold",
    name_tr: "Horizontal Hold Ge\xE7i\u015Fi",
    description_tr: "Horizontal Hold Ge\xE7i\u015Fi: ge\xE7i\u015F, kayd\u0131rma temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "retro",
      "horizontal",
      "shear",
      "scanlines"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "kayd\u0131rma"
    ],
    keywords_en: [
      "gl-transition",
      "horizontal",
      "retro",
      "scanlines",
      "shear",
      "transition"
    ],
    moods: [
      "enerjik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/HorizontalHold.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "slips",
        label_tr: "slips",
        type: "int",
        default: 3,
        keyframeable: true,
        min: 2,
        max: 6
      },
      {
        name: "shear",
        label_tr: "shear",
        type: "float",
        default: 1.25,
        keyframeable: true,
        min: 0,
        max: 4
      },
      {
        name: "barWidth",
        label_tr: "barWidth",
        type: "float",
        default: 0.14,
        keyframeable: true,
        min: 0,
        max: 0.5
      },
      {
        name: "barColor",
        label_tr: "barColor",
        type: "vec4",
        default: [
          0.02,
          0.02,
          0.03,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 0.5
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/HorizontalHold.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/HorizontalHold.png",
    file_url: "shaders/sksl/HorizontalHold.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "d83e2022370cd90a",
    version: "1.0.0"
  },
  {
    id: "glt_impact_frames",
    name_tr: "Impact Frames Ge\xE7i\u015Fi",
    description_tr: "Impact Frames Ge\xE7i\u015Fi: dairesel, ge\xE7i\u015F, yak\u0131nla\u015Fma temal\u0131 ge\xE7i\u015F; 6 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "comic",
      "ink",
      "radial",
      "impact",
      "stylized",
      "zoom"
    ],
    keywords_tr: [
      "dairesel",
      "ge\xE7i\u015F",
      "yak\u0131nla\u015Fma"
    ],
    keywords_en: [
      "comic",
      "gl-transition",
      "impact",
      "ink",
      "radial",
      "stylized",
      "transition",
      "zoom"
    ],
    moods: [
      "enerjik"
    ],
    purposes: [
      "ge\xE7i\u015F",
      "odak"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/ImpactFrames.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "ink",
        label_tr: "ink",
        type: "vec4",
        default: [
          0.04,
          0.03,
          0.07,
          1
        ],
        keyframeable: true
      },
      {
        name: "paper",
        label_tr: "paper",
        type: "vec4",
        default: [
          0.98,
          0.97,
          0.94,
          1
        ],
        keyframeable: true
      },
      {
        name: "accent",
        label_tr: "accent",
        type: "vec4",
        default: [
          0.95,
          0.1,
          0.16,
          1
        ],
        keyframeable: true
      },
      {
        name: "threshold",
        label_tr: "threshold",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0.1,
        max: 0.9
      },
      {
        name: "scratches",
        label_tr: "scratches",
        type: "float",
        default: 1,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "zoom",
        label_tr: "zoom",
        type: "float",
        default: 0.28,
        keyframeable: true,
        min: 0,
        max: 0.5
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/ImpactFrames.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/ImpactFrames.png",
    file_url: "shaders/sksl/ImpactFrames.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "d68fc19de1ad6b63",
    version: "1.0.0"
  },
  {
    id: "glt_ink_bleed",
    name_tr: "Ink Bleed Ge\xE7i\u015Fi",
    description_tr: "Ink Bleed Ge\xE7i\u015Fi: ge\xE7i\u015F, g\xFCr\xFClt\xFC, su temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "ink",
      "organic",
      "fluid",
      "noise"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "g\xFCr\xFClt\xFC",
      "su"
    ],
    keywords_en: [
      "fluid",
      "gl-transition",
      "ink",
      "noise",
      "organic",
      "transition"
    ],
    moods: [
      "do\u011Fal",
      "retro"
    ],
    purposes: [
      "atmosfer"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/InkBleed.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "drops",
        label_tr: "drops",
        type: "float",
        default: 4,
        keyframeable: true,
        min: 1,
        max: 8
      },
      {
        name: "tendrils",
        label_tr: "tendrils",
        type: "float",
        default: 0.7,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "rim",
        label_tr: "rim",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "seed",
        label_tr: "seed",
        type: "float",
        default: 3,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/InkBleed.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/InkBleed.png",
    file_url: "shaders/sksl/InkBleed.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "5089d188643a8886",
    version: "1.0.0"
  },
  {
    id: "glt_inset_wipe",
    name_tr: "Inset Silme Ge\xE7i\u015Fi",
    description_tr: "Inset Silme Ge\xE7i\u015Fi: ge\xE7i\u015F, silme temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "wipe",
      "shape",
      "box"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "silme"
    ],
    keywords_en: [
      "box",
      "gl-transition",
      "shape",
      "transition",
      "wipe"
    ],
    moods: [
      "enerjik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/InsetWipe.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "anchor",
        label_tr: "anchor",
        type: "vec2",
        default: [
          1,
          1
        ],
        keyframeable: true
      },
      {
        name: "smoothness",
        label_tr: "smoothness",
        type: "float",
        default: 0,
        keyframeable: true,
        min: 0,
        max: 0.2
      },
      {
        name: "borderWidth",
        label_tr: "borderWidth",
        type: "float",
        default: 0,
        keyframeable: true,
        min: 0,
        max: 0.1
      },
      {
        name: "borderColor",
        label_tr: "borderColor",
        type: "vec4",
        default: [
          1,
          1,
          1,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 0.1
      },
      {
        name: "reverse",
        label_tr: "reverse",
        type: "bool",
        default: false,
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/InsetWipe.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/InsetWipe.png",
    file_url: "shaders/sksl/InsetWipe.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "ee067170206827e6",
    version: "1.0.0"
  },
  {
    id: "glt_inside_cube",
    name_tr: "Inside K\xFCp Ge\xE7i\u015Fi",
    description_tr: "Inside K\xFCp Ge\xE7i\u015Fi: 3 boyut, d\xF6nd\xFCrme, ge\xE7i\u015F, k\xFCp temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "3d",
      "cube",
      "rotate",
      "perspective",
      "directional"
    ],
    keywords_tr: [
      "3 boyut",
      "d\xF6nd\xFCrme",
      "ge\xE7i\u015F",
      "k\xFCp"
    ],
    keywords_en: [
      "3d",
      "cube",
      "directional",
      "gl-transition",
      "perspective",
      "rotate",
      "transition"
    ],
    moods: [
      "enerjik",
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/InsideCube.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "direction",
        label_tr: "direction",
        type: "vec2",
        default: [
          1,
          0
        ],
        keyframeable: true
      },
      {
        name: "fov",
        label_tr: "fov",
        type: "float",
        default: 90,
        keyframeable: true,
        min: 60,
        max: 120
      },
      {
        name: "shading",
        label_tr: "shading",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "background",
        label_tr: "background",
        type: "vec4",
        default: [
          0.09,
          0.09,
          0.1,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/InsideCube.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/InsideCube.png",
    file_url: "shaders/sksl/InsideCube.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "d84d0a6bfc882b88",
    version: "1.0.0"
  },
  {
    id: "glt_iris_fold",
    name_tr: "Iris Katlama Ge\xE7i\u015Fi",
    description_tr: "Iris Katlama Ge\xE7i\u015Fi: ge\xE7i\u015F, kayd\u0131rma, ka\u011F\u0131t, silme temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "paper",
      "iris",
      "wipe",
      "shape",
      "shadow"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "kayd\u0131rma",
      "ka\u011F\u0131t",
      "silme"
    ],
    keywords_en: [
      "gl-transition",
      "iris",
      "paper",
      "shadow",
      "shape",
      "transition",
      "wipe"
    ],
    moods: [
      "enerjik",
      "nostaljik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/IrisFold.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "sides",
        label_tr: "sides",
        type: "int",
        default: 5,
        keyframeable: true,
        min: 3,
        max: 6
      },
      {
        name: "rounds",
        label_tr: "rounds",
        type: "int",
        default: 3,
        keyframeable: true,
        min: 2,
        max: 5
      },
      {
        name: "twist",
        label_tr: "twist",
        type: "float",
        default: 0.16,
        keyframeable: true,
        min: -0.3,
        max: 0.3
      },
      {
        name: "shading",
        label_tr: "shading",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/IrisFold.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/IrisFold.png",
    file_url: "shaders/sksl/IrisFold.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "a43bc33499f9a6ac",
    version: "1.0.0"
  },
  {
    id: "glt_kite",
    name_tr: "Kite Ge\xE7i\u015Fi",
    description_tr: "Kite Ge\xE7i\u015Fi: 3 boyut, ge\xE7i\u015F, r\xFCzg\xE2r temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "kite",
      "fly",
      "object",
      "3d",
      "playful"
    ],
    keywords_tr: [
      "3 boyut",
      "ge\xE7i\u015F",
      "r\xFCzg\xE2r"
    ],
    keywords_en: [
      "3d",
      "fly",
      "gl-transition",
      "kite",
      "object",
      "playful",
      "transition"
    ],
    moods: [
      "do\u011Fal",
      "sinematik"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Kite.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "flutter",
        label_tr: "flutter",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "shading",
        label_tr: "shading",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "ribbon",
        label_tr: "ribbon",
        type: "vec4",
        default: [
          0.85,
          0.25,
          0.15,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "lineColor",
        label_tr: "lineColor",
        type: "vec4",
        default: [
          0.15,
          0.15,
          0.15,
          0.8
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Kite.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Kite.png",
    file_url: "shaders/sksl/Kite.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "086425a966ac5dd4",
    version: "1.0.0"
  },
  {
    id: "glt_kolam",
    name_tr: "Kolam Ge\xE7i\u015Fi",
    description_tr: "Kolam Ge\xE7i\u015Fi: ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "pattern",
      "drawing",
      "lines",
      "dots",
      "craft"
    ],
    keywords_tr: [
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "craft",
      "dots",
      "drawing",
      "gl-transition",
      "lines",
      "pattern",
      "transition"
    ],
    moods: [
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Kolam.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "dots",
        label_tr: "dots",
        type: "float",
        default: 7,
        keyframeable: true,
        min: 3,
        max: 14
      },
      {
        name: "curl",
        label_tr: "curl",
        type: "float",
        default: 0.2,
        keyframeable: true,
        min: 0,
        max: 0.3
      },
      {
        name: "wobble",
        label_tr: "wobble",
        type: "float",
        default: 0.06,
        keyframeable: true,
        min: 0,
        max: 0.15
      },
      {
        name: "flour",
        label_tr: "flour",
        type: "vec4",
        default: [
          0.97,
          0.95,
          0.9,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 0.15
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Kolam.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Kolam.png",
    file_url: "shaders/sksl/Kolam.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "f439692f5a24fe58",
    version: "1.0.0"
  },
  {
    id: "glt_laser_clean",
    name_tr: "Laser Temiz Ge\xE7i\u015Fi",
    description_tr: "Laser Temiz Ge\xE7i\u015Fi: ge\xE7i\u015F, \u0131\u015F\u0131k temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "laser",
      "cleaning",
      "light",
      "sparks",
      "workshop",
      "reveal"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "\u0131\u015F\u0131k"
    ],
    keywords_en: [
      "cleaning",
      "gl-transition",
      "laser",
      "light",
      "reveal",
      "sparks",
      "transition",
      "workshop"
    ],
    moods: [
      "parlak"
    ],
    purposes: [
      "atmosfer"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/LaserClean.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "strokes",
        label_tr: "strokes",
        type: "float",
        default: 3,
        keyframeable: true,
        min: 2,
        max: 5
      },
      {
        name: "sputter",
        label_tr: "sputter",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "beamColor",
        label_tr: "beamColor",
        type: "vec4",
        default: [
          0.86,
          0.84,
          1,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "heatColor",
        label_tr: "heatColor",
        type: "vec4",
        default: [
          1,
          0.62,
          0.3,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/LaserClean.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/LaserClean.png",
    file_url: "shaders/sksl/LaserClean.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "6cd1369b99d87622",
    version: "1.0.0"
  },
  {
    id: "glt_layout_grid",
    name_tr: "Layout Grid Ge\xE7i\u015Fi",
    description_tr: "Layout Grid Ge\xE7i\u015Fi: ge\xE7i\u015F, itme, kayd\u0131rma, ka\u011F\u0131t temal\u0131 ge\xE7i\u015F; 6 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "grid",
      "panels",
      "magazine",
      "push",
      "slide",
      "layout"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "itme",
      "kayd\u0131rma",
      "ka\u011F\u0131t"
    ],
    keywords_en: [
      "gl-transition",
      "grid",
      "layout",
      "magazine",
      "panels",
      "push",
      "slide",
      "transition"
    ],
    moods: [
      "enerjik",
      "nostaljik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/LayoutGrid.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "gutter",
        label_tr: "gutter",
        type: "float",
        default: 0.04,
        keyframeable: true,
        min: 0,
        max: 0.08
      },
      {
        name: "overlap",
        label_tr: "overlap",
        type: "float",
        default: 0.55,
        keyframeable: true,
        min: 0,
        max: 0.9
      },
      {
        name: "band",
        label_tr: "band",
        type: "float",
        default: 0.22,
        keyframeable: true,
        min: 0,
        max: 0.6
      },
      {
        name: "shadow",
        label_tr: "shadow",
        type: "float",
        default: 0.4,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "paper",
        label_tr: "paper",
        type: "vec4",
        default: [
          0.96,
          0.95,
          0.91,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "accent",
        label_tr: "accent",
        type: "vec4",
        default: [
          0.93,
          0.27,
          0.2,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/LayoutGrid.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/LayoutGrid.png",
    file_url: "shaders/sksl/LayoutGrid.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "bb2a5aac0c075eab",
    version: "1.0.0"
  },
  {
    id: "glt_led_wall",
    name_tr: "Led Wall Ge\xE7i\u015Fi",
    description_tr: "Led Wall Ge\xE7i\u015Fi: dalga, ge\xE7i\u015F, karanl\u0131k temal\u0131 ge\xE7i\u015F; 7 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "dots",
      "glow",
      "grid",
      "wave"
    ],
    keywords_tr: [
      "dalga",
      "ge\xE7i\u015F",
      "karanl\u0131k"
    ],
    keywords_en: [
      "dots",
      "gl-transition",
      "glow",
      "grid",
      "transition",
      "wave"
    ],
    moods: [
      "karanl\u0131k",
      "sakin"
    ],
    purposes: [
      "atmosfer"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/LedWall.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "cells",
        label_tr: "cells",
        type: "float",
        default: 24,
        keyframeable: true,
        min: 6,
        max: 80
      },
      {
        name: "glow",
        label_tr: "glow",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "flash",
        label_tr: "flash",
        type: "float",
        default: 0.7,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "zoom",
        label_tr: "zoom",
        type: "float",
        default: 0.15,
        keyframeable: true,
        min: 0,
        max: 0.5
      },
      {
        name: "triads",
        label_tr: "triads",
        type: "bool",
        default: false,
        keyframeable: true,
        min: 0,
        max: 0.5
      },
      {
        name: "direction",
        label_tr: "direction",
        type: "vec2",
        default: [
          1,
          0
        ],
        keyframeable: true
      },
      {
        name: "panel",
        label_tr: "panel",
        type: "vec4",
        default: [
          0.02,
          0.02,
          0.025,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/LedWall.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/LedWall.png",
    file_url: "shaders/sksl/LedWall.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "e861cb14565fe799",
    version: "1.0.0"
  },
  {
    id: "glt_lens_flare",
    name_tr: "Lens Flare Ge\xE7i\u015Fi",
    description_tr: "Lens Flare Ge\xE7i\u015Fi: ge\xE7i\u015F, lens, \u0131\u015F\u0131k temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "light",
      "flare",
      "glow",
      "streak"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "lens",
      "\u0131\u015F\u0131k"
    ],
    keywords_en: [
      "flare",
      "gl-transition",
      "glow",
      "light",
      "streak",
      "transition"
    ],
    moods: [
      "parlak",
      "sinematik"
    ],
    purposes: [
      "atmosfer",
      "odak"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/LensFlare.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "angle",
        label_tr: "angle",
        type: "float",
        default: -12,
        keyframeable: true,
        min: -90,
        max: 90
      },
      {
        name: "height",
        label_tr: "height",
        type: "float",
        default: 0.18,
        keyframeable: true,
        min: -0.5,
        max: 0.5
      },
      {
        name: "intensity",
        label_tr: "intensity",
        type: "float",
        default: 1,
        keyframeable: true,
        min: 0,
        max: 2
      },
      {
        name: "color",
        label_tr: "color",
        type: "vec3",
        default: [
          0.35,
          0.6,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 2
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/LensFlare.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/LensFlare.png",
    file_url: "shaders/sksl/LensFlare.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "89126766453f0215",
    version: "1.0.0"
  },
  {
    id: "glt_lens_push",
    name_tr: "Lens Push Ge\xE7i\u015Fi",
    description_tr: "Lens Push Ge\xE7i\u015Fi: bozulma, bulan\u0131kl\u0131k, ge\xE7i\u015F, itme temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "slide",
      "push",
      "lens",
      "distort",
      "motion-blur",
      "chromatic-aberration",
      "directional"
    ],
    keywords_tr: [
      "bozulma",
      "bulan\u0131kl\u0131k",
      "ge\xE7i\u015F",
      "itme",
      "kayd\u0131rma",
      "lens",
      "renk ayr\u0131m\u0131",
      "\u0131\u015F\u0131k"
    ],
    keywords_en: [
      "chromatic-aberration",
      "directional",
      "distort",
      "gl-transition",
      "lens",
      "motion-blur",
      "push",
      "slide",
      "transition"
    ],
    moods: [
      "enerjik",
      "futuristik",
      "parlak"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F",
      "odak"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/LensPush.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "direction",
        label_tr: "direction",
        type: "vec2",
        default: [
          -1,
          0
        ],
        keyframeable: true
      },
      {
        name: "strength",
        label_tr: "strength",
        type: "float",
        default: 0.7,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "fringe",
        label_tr: "fringe",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "blur",
        label_tr: "blur",
        type: "float",
        default: 0.35,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/LensPush.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/LensPush.png",
    file_url: "shaders/sksl/LensPush.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "d757ccc6f92b7bf2",
    version: "1.0.0"
  },
  {
    id: "glt_light_rays",
    name_tr: "I\u015F\u0131k Rays Ge\xE7i\u015Fi",
    description_tr: "I\u015F\u0131k Rays Ge\xE7i\u015Fi: dairesel, ge\xE7i\u015F, \u0131\u015F\u0131k temal\u0131 ge\xE7i\u015F; 6 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "light",
      "glow",
      "rays",
      "radial"
    ],
    keywords_tr: [
      "dairesel",
      "ge\xE7i\u015F",
      "\u0131\u015F\u0131k"
    ],
    keywords_en: [
      "gl-transition",
      "glow",
      "light",
      "radial",
      "rays",
      "transition"
    ],
    moods: [
      "enerjik",
      "parlak"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/LightRays.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "center",
        label_tr: "center",
        type: "vec2",
        default: [
          0.5,
          0.6
        ],
        keyframeable: true
      },
      {
        name: "drift",
        label_tr: "drift",
        type: "float",
        default: 0.15,
        keyframeable: true,
        min: 0,
        max: 0.5
      },
      {
        name: "reach",
        label_tr: "reach",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "threshold",
        label_tr: "threshold",
        type: "float",
        default: 0.65,
        keyframeable: true,
        min: 0,
        max: 0.8
      },
      {
        name: "intensity",
        label_tr: "intensity",
        type: "float",
        default: 1.5,
        keyframeable: true,
        min: 0,
        max: 4
      },
      {
        name: "tint",
        label_tr: "tint",
        type: "vec3",
        default: [
          1,
          0.82,
          0.55
        ],
        keyframeable: true,
        min: 0,
        max: 4
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/LightRays.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/LightRays.png",
    file_url: "shaders/sksl/LightRays.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "e71b9b8db044de37",
    version: "1.0.0"
  },
  {
    id: "glt_light_streaks",
    name_tr: "I\u015F\u0131k Streaks Ge\xE7i\u015Fi",
    description_tr: "I\u015F\u0131k Streaks Ge\xE7i\u015Fi: bulan\u0131kl\u0131k, ge\xE7i\u015F, lens, \u0131\u015F\u0131k temal\u0131 ge\xE7i\u015F; 6 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "light",
      "flare",
      "motion-blur",
      "glow"
    ],
    keywords_tr: [
      "bulan\u0131kl\u0131k",
      "ge\xE7i\u015F",
      "lens",
      "\u0131\u015F\u0131k"
    ],
    keywords_en: [
      "flare",
      "gl-transition",
      "glow",
      "light",
      "motion-blur",
      "transition"
    ],
    moods: [
      "parlak",
      "sakin",
      "sinematik"
    ],
    purposes: [
      "atmosfer",
      "odak"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/LightStreaks.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "reach",
        label_tr: "reach",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 2
      },
      {
        name: "threshold",
        label_tr: "threshold",
        type: "float",
        default: 0.7,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "intensity",
        label_tr: "intensity",
        type: "float",
        default: 1.5,
        keyframeable: true,
        min: 0,
        max: 4
      },
      {
        name: "tint",
        label_tr: "tint",
        type: "vec3",
        default: [
          0.45,
          0.7,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 4
      },
      {
        name: "blur",
        label_tr: "blur",
        type: "float",
        default: 0.1,
        keyframeable: true,
        min: 0,
        max: 0.5
      },
      {
        name: "vertical",
        label_tr: "vertical",
        type: "bool",
        default: false,
        keyframeable: true,
        min: 0,
        max: 0.5
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/LightStreaks.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/LightStreaks.png",
    file_url: "shaders/sksl/LightStreaks.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "f5404638d04bbd70",
    version: "1.0.0"
  },
  {
    id: "glt_light_wipe",
    name_tr: "I\u015F\u0131k Silme Ge\xE7i\u015Fi",
    description_tr: "I\u015F\u0131k Silme Ge\xE7i\u015Fi: cam, ge\xE7i\u015F, silme, \u0131\u015F\u0131k temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "wipe",
      "light",
      "glow",
      "glint"
    ],
    keywords_tr: [
      "cam",
      "ge\xE7i\u015F",
      "silme",
      "\u0131\u015F\u0131k"
    ],
    keywords_en: [
      "gl-transition",
      "glint",
      "glow",
      "light",
      "transition",
      "wipe"
    ],
    moods: [
      "enerjik",
      "parlak",
      "sinematik"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/LightWipe.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "direction",
        label_tr: "direction",
        type: "vec2",
        default: [
          1,
          -0.35
        ],
        keyframeable: true
      },
      {
        name: "width",
        label_tr: "width",
        type: "float",
        default: 0.04,
        keyframeable: true,
        min: 5e-3,
        max: 0.2
      },
      {
        name: "intensity",
        label_tr: "intensity",
        type: "float",
        default: 1.2,
        keyframeable: true,
        min: 0,
        max: 3
      },
      {
        name: "color",
        label_tr: "color",
        type: "vec3",
        default: [
          1,
          0.86,
          0.66
        ],
        keyframeable: true,
        min: 0,
        max: 3
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/LightWipe.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/LightWipe.png",
    file_url: "shaders/sksl/LightWipe.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "ba5feb483c8ebbdb",
    version: "1.0.0"
  },
  {
    id: "glt_lightning_flash",
    name_tr: "Lightning Parlama Ge\xE7i\u015Fi",
    description_tr: "Lightning Parlama Ge\xE7i\u015Fi: ge\xE7i\u015F, parlama, solma, \u0131\u015F\u0131k temal\u0131 ge\xE7i\u015F; 6 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "light",
      "flash",
      "weather",
      "strobe"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "parlama",
      "solma",
      "\u0131\u015F\u0131k"
    ],
    keywords_en: [
      "flash",
      "gl-transition",
      "light",
      "strobe",
      "transition",
      "weather"
    ],
    moods: [
      "enerjik",
      "parlak",
      "sakin"
    ],
    purposes: [
      "atmosfer",
      "giri\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/LightningFlash.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "bolts",
        label_tr: "bolts",
        type: "int",
        default: 2,
        keyframeable: true,
        min: 1,
        max: 3
      },
      {
        name: "strike",
        label_tr: "strike",
        type: "float",
        default: 0.55,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "seed",
        label_tr: "seed",
        type: "float",
        default: 0,
        keyframeable: true,
        min: 0,
        max: 100
      },
      {
        name: "color",
        label_tr: "color",
        type: "vec3",
        default: [
          0.75,
          0.85,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 100
      },
      {
        name: "glow",
        label_tr: "glow",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "flashes",
        label_tr: "flashes",
        type: "int",
        default: 3,
        keyframeable: true,
        min: 1,
        max: 4
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/LightningFlash.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/LightningFlash.png",
    file_url: "shaders/sksl/LightningFlash.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "886a1b08042b18f4",
    version: "1.0.0"
  },
  {
    id: "glt_liquid_fill",
    name_tr: "Liquid Fill Ge\xE7i\u015Fi",
    description_tr: "Liquid Fill Ge\xE7i\u015Fi: cam, dalga, ge\xE7i\u015F, su temal\u0131 ge\xE7i\u015F; 6 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "liquid",
      "water",
      "wave",
      "directional",
      "reveal"
    ],
    keywords_tr: [
      "cam",
      "dalga",
      "ge\xE7i\u015F",
      "su"
    ],
    keywords_en: [
      "directional",
      "gl-transition",
      "liquid",
      "reveal",
      "transition",
      "water",
      "wave"
    ],
    moods: [
      "do\u011Fal",
      "sakin",
      "sinematik"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/LiquidFill.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "direction",
        label_tr: "direction",
        type: "vec2",
        default: [
          0,
          1
        ],
        keyframeable: true
      },
      {
        name: "amplitude",
        label_tr: "amplitude",
        type: "float",
        default: 0.06,
        keyframeable: true,
        min: 0,
        max: 0.3
      },
      {
        name: "waves",
        label_tr: "waves",
        type: "float",
        default: 1.5,
        keyframeable: true,
        min: 0.5,
        max: 6
      },
      {
        name: "highlight",
        label_tr: "highlight",
        type: "vec4",
        default: [
          1,
          1,
          1,
          0.8
        ],
        keyframeable: true,
        min: 0.5,
        max: 6
      },
      {
        name: "refraction",
        label_tr: "refraction",
        type: "float",
        default: 0.03,
        keyframeable: true,
        min: 0,
        max: 0.1
      },
      {
        name: "bubbles",
        label_tr: "bubbles",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/LiquidFill.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/LiquidFill.png",
    file_url: "shaders/sksl/LiquidFill.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "6da9d8fd0ba2bcf5",
    version: "1.0.0"
  },
  {
    id: "glt_lissajous_tiles",
    name_tr: "Lissajous Karolar Ge\xE7i\u015Fi",
    description_tr: "Lissajous Karolar Ge\xE7i\u015Fi: ge\xE7i\u015F, girdap, karo temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "tiles",
      "grid",
      "motion",
      "retro"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "girdap",
      "karo"
    ],
    keywords_en: [
      "gl-transition",
      "grid",
      "motion",
      "retro",
      "tiles",
      "transition"
    ],
    moods: [
      "enerjik",
      "retro"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/LissajousTiles.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "speed",
        label_tr: "speed",
        type: "float",
        default: 0.5,
        keyframeable: true
      },
      {
        name: "freq",
        label_tr: "freq",
        type: "vec2",
        default: [
          2,
          3
        ],
        keyframeable: true
      },
      {
        name: "offset",
        label_tr: "offset",
        type: "float",
        default: 2,
        keyframeable: true
      },
      {
        name: "zoom",
        label_tr: "zoom",
        type: "float",
        default: 0.8,
        keyframeable: true,
        min: 0,
        max: 2
      },
      {
        name: "fade",
        label_tr: "fade",
        type: "float",
        default: 3,
        keyframeable: true,
        min: 0,
        max: 10
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/LissajousTiles.glsl",
      commit: "938f483",
      author: "Boundless <info@boundless-beta.com>"
    },
    attribution_required: false,
    preview_url: "previews/LissajousTiles.png",
    file_url: "shaders/sksl/LissajousTiles.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "77eed5e8a5260839",
    version: "1.0.0"
  },
  {
    id: "glt_marble_race",
    name_tr: "Marble Race Ge\xE7i\u015Fi",
    description_tr: "Marble Race Ge\xE7i\u015Fi: cam, ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "game",
      "toy",
      "glass",
      "roll",
      "race"
    ],
    keywords_tr: [
      "cam",
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "game",
      "gl-transition",
      "glass",
      "race",
      "roll",
      "toy",
      "transition"
    ],
    moods: [
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/MarbleRace.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "marbles",
        label_tr: "marbles",
        type: "float",
        default: 4,
        keyframeable: true,
        min: 3,
        max: 8
      },
      {
        name: "rivalry",
        label_tr: "rivalry",
        type: "float",
        default: 0.8,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "ribbonA",
        label_tr: "ribbonA",
        type: "vec4",
        default: [
          1,
          0.45,
          0.1,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "ribbonB",
        label_tr: "ribbonB",
        type: "vec4",
        default: [
          0.1,
          0.6,
          0.95,
          1
        ],
        keyframeable: true
      },
      {
        name: "ribbonC",
        label_tr: "ribbonC",
        type: "vec4",
        default: [
          1,
          0.95,
          0.8,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/MarbleRace.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/MarbleRace.png",
    file_url: "shaders/sksl/MarbleRace.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "52c230b220ecb9ef",
    version: "1.0.0"
  },
  {
    id: "glt_marbling_dissolve",
    name_tr: "Marbling Erime Ge\xE7i\u015Fi",
    description_tr: "Marbling Erime Ge\xE7i\u015Fi: bozulma, erime, ge\xE7i\u015F, ka\u011F\u0131t temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "ink",
      "paint",
      "organic",
      "pattern",
      "dissolve",
      "distort"
    ],
    keywords_tr: [
      "bozulma",
      "erime",
      "ge\xE7i\u015F",
      "ka\u011F\u0131t"
    ],
    keywords_en: [
      "dissolve",
      "distort",
      "gl-transition",
      "ink",
      "organic",
      "paint",
      "pattern",
      "transition"
    ],
    moods: [
      "futuristik",
      "nostaljik",
      "sakin"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/MarblingDissolve.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "tines",
        label_tr: "tines",
        type: "float",
        default: 6,
        keyframeable: true,
        min: 2,
        max: 16
      },
      {
        name: "pull",
        label_tr: "pull",
        type: "float",
        default: 0.12,
        keyframeable: true,
        min: 0,
        max: 0.2
      },
      {
        name: "bands",
        label_tr: "bands",
        type: "float",
        default: 12,
        keyframeable: true,
        min: 3,
        max: 30
      },
      {
        name: "veins",
        label_tr: "veins",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/MarblingDissolve.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/MarblingDissolve.png",
    file_url: "shaders/sksl/MarblingDissolve.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "de1180e473d6f155",
    version: "1.0.0"
  },
  {
    id: "glt_melted_crayons",
    name_tr: "Melted Crayons Ge\xE7i\u015Fi",
    description_tr: "Melted Crayons Ge\xE7i\u015Fi: ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "drip",
      "wax",
      "melt",
      "color",
      "organic",
      "vertical",
      "craft"
    ],
    keywords_tr: [
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "color",
      "craft",
      "drip",
      "gl-transition",
      "melt",
      "organic",
      "transition",
      "vertical",
      "wax"
    ],
    moods: [
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/MeltedCrayons.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "crayons",
        label_tr: "crayons",
        type: "float",
        default: 8,
        keyframeable: true,
        min: 3,
        max: 20
      },
      {
        name: "wax",
        label_tr: "wax",
        type: "float",
        default: 0.75,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "colorA",
        label_tr: "colorA",
        type: "vec4",
        default: [
          0.92,
          0.18,
          0.22,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "colorB",
        label_tr: "colorB",
        type: "vec4",
        default: [
          1,
          0.8,
          0.15,
          1
        ],
        keyframeable: true
      },
      {
        name: "colorC",
        label_tr: "colorC",
        type: "vec4",
        default: [
          0.15,
          0.45,
          0.95,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/MeltedCrayons.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/MeltedCrayons.png",
    file_url: "shaders/sksl/MeltedCrayons.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "2947ac463669eaf3",
    version: "1.0.0"
  },
  {
    id: "glt_merger",
    name_tr: "Merger Ge\xE7i\u015Fi",
    description_tr: "Merger Ge\xE7i\u015Fi: bozulma, daire, ge\xE7i\u015F, karanl\u0131k temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "space",
      "black-hole",
      "spiral",
      "waves",
      "distort"
    ],
    keywords_tr: [
      "bozulma",
      "daire",
      "ge\xE7i\u015F",
      "karanl\u0131k"
    ],
    keywords_en: [
      "black-hole",
      "distort",
      "gl-transition",
      "space",
      "spiral",
      "transition",
      "waves"
    ],
    moods: [
      "futuristik",
      "karanl\u0131k",
      "sakin"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Merger.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "strength",
        label_tr: "strength",
        type: "float",
        default: 0.05,
        keyframeable: true,
        min: 0,
        max: 0.1
      },
      {
        name: "turns",
        label_tr: "turns",
        type: "float",
        default: 2,
        keyframeable: true,
        min: 1,
        max: 4
      },
      {
        name: "burst",
        label_tr: "burst",
        type: "float",
        default: 0.45,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "body",
        label_tr: "body",
        type: "vec4",
        default: [
          0,
          0,
          0,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Merger.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Merger.png",
    file_url: "shaders/sksl/Merger.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "bc626e643674d19a",
    version: "1.0.0"
  },
  {
    id: "glt_micro_brick_cascade",
    name_tr: "Micro Brick Cascade Ge\xE7i\u015Fi",
    description_tr: "Micro Brick Cascade Ge\xE7i\u015Fi: ge\xE7i\u015F, karo, mozaik, piksel temal\u0131 ge\xE7i\u015F; 7 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "mosaic",
      "squares",
      "falling",
      "wall",
      "brick",
      "cascade",
      "diagonal",
      "pixel",
      "cinematic"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "karo",
      "mozaik",
      "piksel",
      "sinematik"
    ],
    keywords_en: [
      "brick",
      "cascade",
      "cinematic",
      "diagonal",
      "falling",
      "gl-transition",
      "mosaic",
      "pixel",
      "squares",
      "transition",
      "wall"
    ],
    moods: [
      "retro",
      "sinematik"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/MicroBrickCascade.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "tileSize",
        label_tr: "tileSize",
        type: "float",
        default: 0.018,
        keyframeable: true,
        min: 8e-3,
        max: 0.06
      },
      {
        name: "fall",
        label_tr: "fall",
        type: "float",
        default: 1.1,
        keyframeable: true,
        min: 0,
        max: 2
      },
      {
        name: "drift",
        label_tr: "drift",
        type: "float",
        default: 0.35,
        keyframeable: true,
        min: 0,
        max: 1.5
      },
      {
        name: "diagonal",
        label_tr: "diagonal",
        type: "float",
        default: 0.82,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "stagger",
        label_tr: "stagger",
        type: "float",
        default: 0.45,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "softness",
        label_tr: "softness",
        type: "float",
        default: 0.22,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "glow",
        label_tr: "glow",
        type: "float",
        default: 0.45,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/MicroBrickCascade.glsl",
      commit: "938f483",
      author: "Gilad Levi"
    },
    attribution_required: false,
    preview_url: "previews/MicroBrickCascade.png",
    file_url: "shaders/sksl/MicroBrickCascade.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "fb0965b0ede3b727",
    version: "1.0.0"
  },
  {
    id: "glt_minesweeper",
    name_tr: "Minesweeper Ge\xE7i\u015Fi",
    description_tr: "Minesweeper Ge\xE7i\u015Fi: ge\xE7i\u015F, karo, solma temal\u0131 ge\xE7i\u015F; 9 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "game",
      "grid",
      "reveal"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "karo",
      "solma"
    ],
    keywords_en: [
      "game",
      "gl-transition",
      "grid",
      "reveal",
      "transition"
    ],
    moods: [
      "retro",
      "sakin"
    ],
    purposes: [
      "ge\xE7i\u015F",
      "giri\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Minesweeper.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "rows",
        label_tr: "rows",
        type: "float",
        default: 10,
        keyframeable: true,
        min: 4,
        max: 24
      },
      {
        name: "mines",
        label_tr: "mines",
        type: "float",
        default: 0.12,
        keyframeable: true,
        min: 0,
        max: 0.3
      },
      {
        name: "highlight",
        label_tr: "highlight",
        type: "vec4",
        default: [
          1,
          1,
          1,
          0.55
        ],
        keyframeable: true,
        min: 0,
        max: 0.3
      },
      {
        name: "shade",
        label_tr: "shade",
        type: "vec4",
        default: [
          0.36,
          0.38,
          0.42,
          0.6
        ],
        keyframeable: true
      },
      {
        name: "plate",
        label_tr: "plate",
        type: "vec4",
        default: [
          0.8,
          0.8,
          0.8,
          0.7
        ],
        keyframeable: true
      },
      {
        name: "one",
        label_tr: "one",
        type: "vec4",
        default: [
          0.1,
          0.2,
          0.95,
          1
        ],
        keyframeable: true
      },
      {
        name: "two",
        label_tr: "two",
        type: "vec4",
        default: [
          0.05,
          0.5,
          0.1,
          1
        ],
        keyframeable: true
      },
      {
        name: "three",
        label_tr: "three",
        type: "vec4",
        default: [
          0.88,
          0.08,
          0.08,
          1
        ],
        keyframeable: true
      },
      {
        name: "flash",
        label_tr: "flash",
        type: "vec4",
        default: [
          0.95,
          0.15,
          0.1,
          0.7
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Minesweeper.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Minesweeper.png",
    file_url: "shaders/sksl/Minesweeper.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "b1d459fc414fb0fd",
    version: "1.0.0"
  },
  {
    id: "glt_moire_wipe",
    name_tr: "Moire Silme Ge\xE7i\u015Fi",
    description_tr: "Moire Silme Ge\xE7i\u015Fi: ge\xE7i\u015F, karanl\u0131k, solma, \u0131\u015F\u0131k temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "moire",
      "rings",
      "interference",
      "pattern",
      "graphic",
      "reveal"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "karanl\u0131k",
      "solma",
      "\u0131\u015F\u0131k"
    ],
    keywords_en: [
      "gl-transition",
      "graphic",
      "interference",
      "moire",
      "pattern",
      "reveal",
      "rings",
      "transition"
    ],
    moods: [
      "karanl\u0131k",
      "parlak",
      "sakin"
    ],
    purposes: [
      "atmosfer",
      "giri\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/MoireWipe.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "density",
        label_tr: "density",
        type: "float",
        default: 36,
        keyframeable: true,
        min: 10,
        max: 80
      },
      {
        name: "bands",
        label_tr: "bands",
        type: "float",
        default: 3,
        keyframeable: true,
        min: 1,
        max: 8
      },
      {
        name: "drift",
        label_tr: "drift",
        type: "float",
        default: 0.25,
        keyframeable: true,
        min: -1,
        max: 1
      },
      {
        name: "lines",
        label_tr: "lines",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/MoireWipe.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/MoireWipe.png",
    file_url: "shaders/sksl/MoireWipe.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "10b04c3dbc6f4e9e",
    version: "1.0.0"
  },
  {
    id: "glt_neon_trails",
    name_tr: "Neon Trails Ge\xE7i\u015Fi",
    description_tr: "Neon Trails Ge\xE7i\u015Fi: ge\xE7i\u015F, neon, \u0131\u015F\u0131k temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "arcade",
      "neon",
      "glow",
      "game",
      "lines",
      "grid"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "neon",
      "\u0131\u015F\u0131k"
    ],
    keywords_en: [
      "arcade",
      "game",
      "gl-transition",
      "glow",
      "grid",
      "lines",
      "neon",
      "transition"
    ],
    moods: [
      "futuristik",
      "parlak"
    ],
    purposes: [
      "atmosfer",
      "renk"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/NeonTrails.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "racers",
        label_tr: "racers",
        type: "int",
        default: 7,
        keyframeable: true,
        min: 4,
        max: 8
      },
      {
        name: "glow",
        label_tr: "glow",
        type: "float",
        default: 0.9,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "teamA",
        label_tr: "teamA",
        type: "vec4",
        default: [
          0.2,
          0.9,
          1,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "teamB",
        label_tr: "teamB",
        type: "vec4",
        default: [
          1,
          0.5,
          0.1,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/NeonTrails.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/NeonTrails.png",
    file_url: "shaders/sksl/NeonTrails.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "837a32c7d71e45c3",
    version: "1.0.0"
  },
  {
    id: "glt_neurons",
    name_tr: "Neurons Ge\xE7i\u015Fi",
    description_tr: "Neurons Ge\xE7i\u015Fi: ge\xE7i\u015F, itme temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "biology",
      "neuron",
      "network",
      "glow",
      "growth"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "itme"
    ],
    keywords_en: [
      "biology",
      "gl-transition",
      "glow",
      "growth",
      "network",
      "neuron",
      "transition"
    ],
    moods: [
      "enerjik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Neurons.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "density",
        label_tr: "density",
        type: "float",
        default: 3,
        keyframeable: true,
        min: 1.5,
        max: 6
      },
      {
        name: "glow",
        label_tr: "glow",
        type: "float",
        default: 0.8,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "cellColor",
        label_tr: "cellColor",
        type: "vec4",
        default: [
          0.2,
          0.85,
          0.95,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "pulseColor",
        label_tr: "pulseColor",
        type: "vec4",
        default: [
          1,
          0.72,
          0.3,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Neurons.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Neurons.png",
    file_url: "shaders/sksl/Neurons.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "5cb5dad3c993526d",
    version: "1.0.0"
  },
  {
    id: "glt_nightfall",
    name_tr: "Nightfall Ge\xE7i\u015Fi",
    description_tr: "Nightfall Ge\xE7i\u015Fi: ge\xE7i\u015F, silme, \u0131\u015F\u0131k temal\u0131 ge\xE7i\u015F; 7 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "light",
      "night",
      "day",
      "wipe",
      "directional"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "silme",
      "\u0131\u015F\u0131k"
    ],
    keywords_en: [
      "day",
      "directional",
      "gl-transition",
      "light",
      "night",
      "transition",
      "wipe"
    ],
    moods: [
      "enerjik",
      "parlak"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Nightfall.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "direction",
        label_tr: "direction",
        type: "vec2",
        default: [
          1,
          0.2
        ],
        keyframeable: true
      },
      {
        name: "night",
        label_tr: "night",
        type: "float",
        default: 0.7,
        keyframeable: true,
        min: 0.2,
        max: 1.2
      },
      {
        name: "darkness",
        label_tr: "darkness",
        type: "float",
        default: 0.8,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "bow",
        label_tr: "bow",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: -1,
        max: 1
      },
      {
        name: "dusk",
        label_tr: "dusk",
        type: "vec3",
        default: [
          1,
          0.52,
          0.24
        ],
        keyframeable: true,
        min: -1,
        max: 1
      },
      {
        name: "dawn",
        label_tr: "dawn",
        type: "vec3",
        default: [
          1,
          0.66,
          0.62
        ],
        keyframeable: true
      },
      {
        name: "moon",
        label_tr: "moon",
        type: "vec3",
        default: [
          0.42,
          0.56,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Nightfall.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Nightfall.png",
    file_url: "shaders/sksl/Nightfall.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "e1b3854e537921e1",
    version: "1.0.0"
  },
  {
    id: "glt_outline_tear",
    name_tr: "Outline Tear Ge\xE7i\u015Fi",
    description_tr: "Outline Tear Ge\xE7i\u015Fi: b\xF6l\xFCnme, ge\xE7i\u015F, ka\u011F\u0131t temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "tear",
      "paper",
      "split",
      "vertical",
      "content",
      "shadow"
    ],
    keywords_tr: [
      "b\xF6l\xFCnme",
      "ge\xE7i\u015F",
      "ka\u011F\u0131t"
    ],
    keywords_en: [
      "content",
      "gl-transition",
      "paper",
      "shadow",
      "split",
      "tear",
      "transition",
      "vertical"
    ],
    moods: [
      "futuristik",
      "nostaljik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/OutlineTear.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "rim",
        label_tr: "rim",
        type: "float",
        default: 0.012,
        keyframeable: true,
        min: 0,
        max: 0.05
      },
      {
        name: "roughness",
        label_tr: "roughness",
        type: "float",
        default: 0.025,
        keyframeable: true,
        min: 0,
        max: 0.06
      },
      {
        name: "paper",
        label_tr: "paper",
        type: "vec4",
        default: [
          1,
          0.98,
          0.94,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 0.06
      },
      {
        name: "shadow",
        label_tr: "shadow",
        type: "vec4",
        default: [
          0,
          0,
          0,
          0.4
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/OutlineTear.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/OutlineTear.png",
    file_url: "shaders/sksl/OutlineTear.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "75981d74d9bbc544",
    version: "1.0.0"
  },
  {
    id: "glt_paint_dissolve",
    name_tr: "Paint Erime Ge\xE7i\u015Fi",
    description_tr: "Paint Erime Ge\xE7i\u015Fi: erime, ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "paint",
      "brush",
      "artistic",
      "dissolve",
      "texture"
    ],
    keywords_tr: [
      "erime",
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "artistic",
      "brush",
      "dissolve",
      "gl-transition",
      "paint",
      "texture",
      "transition"
    ],
    moods: [
      "sakin"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/PaintDissolve.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "brushSize",
        label_tr: "brushSize",
        type: "float",
        default: 0.3,
        keyframeable: true,
        min: 0.12,
        max: 0.5
      },
      {
        name: "angle",
        label_tr: "angle",
        type: "float",
        default: 25,
        keyframeable: true,
        min: -90,
        max: 90
      },
      {
        name: "crossing",
        label_tr: "crossing",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "impasto",
        label_tr: "impasto",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "heavy",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/PaintDissolve.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/PaintDissolve.png",
    file_url: "shaders/sksl/PaintDissolve.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "e2bbf0adb7f54b31",
    version: "1.0.0"
  },
  {
    id: "glt_paper_fold",
    name_tr: "Ka\u011F\u0131t Katlama Ge\xE7i\u015Fi",
    description_tr: "Ka\u011F\u0131t Katlama Ge\xE7i\u015Fi: 3 boyut, ge\xE7i\u015F, katlama, ka\u011F\u0131t temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "paper",
      "fold",
      "3d",
      "shadow"
    ],
    keywords_tr: [
      "3 boyut",
      "ge\xE7i\u015F",
      "katlama",
      "ka\u011F\u0131t"
    ],
    keywords_en: [
      "3d",
      "fold",
      "gl-transition",
      "paper",
      "shadow",
      "transition"
    ],
    moods: [
      "do\u011Fal",
      "nostaljik",
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/PaperFold.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "direction",
        label_tr: "direction",
        type: "vec2",
        default: [
          1,
          0.5
        ],
        keyframeable: true
      },
      {
        name: "tilt",
        label_tr: "tilt",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "shading",
        label_tr: "shading",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "paper",
        label_tr: "paper",
        type: "vec4",
        default: [
          0.95,
          0.94,
          0.9,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/PaperFold.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/PaperFold.png",
    file_url: "shaders/sksl/PaperFold.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "9423d7bd3ccffe27",
    version: "1.0.0"
  },
  {
    id: "glt_paper_layers",
    name_tr: "Ka\u011F\u0131t Layers Ge\xE7i\u015Fi",
    description_tr: "Ka\u011F\u0131t Layers Ge\xE7i\u015Fi: ge\xE7i\u015F, ka\u011F\u0131t temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "paper",
      "layers",
      "cut",
      "shadow",
      "stylized"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "ka\u011F\u0131t"
    ],
    keywords_en: [
      "cut",
      "gl-transition",
      "layers",
      "paper",
      "shadow",
      "stylized",
      "transition"
    ],
    moods: [
      "nostaljik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/PaperLayers.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "layers",
        label_tr: "layers",
        type: "int",
        default: 5,
        keyframeable: true,
        min: 2,
        max: 8
      },
      {
        name: "colorful",
        label_tr: "colorful",
        type: "float",
        default: 0.7,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "shadow",
        label_tr: "shadow",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "paper",
        label_tr: "paper",
        type: "vec4",
        default: [
          0.97,
          0.94,
          0.88,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/PaperLayers.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/PaperLayers.png",
    file_url: "shaders/sksl/PaperLayers.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "636afc4ceafdd794",
    version: "1.0.0"
  },
  {
    id: "glt_paper_tear",
    name_tr: "Ka\u011F\u0131t Tear Ge\xE7i\u015Fi",
    description_tr: "Ka\u011F\u0131t Tear Ge\xE7i\u015Fi: b\xF6l\xFCnme, ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "split",
      "horizontal",
      "shadow"
    ],
    keywords_tr: [
      "b\xF6l\xFCnme",
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "gl-transition",
      "horizontal",
      "shadow",
      "split",
      "transition"
    ],
    moods: [
      "futuristik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/PaperTear.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "roughness",
        label_tr: "roughness",
        type: "float",
        default: 0.12,
        keyframeable: true,
        min: 0,
        max: 0.3
      },
      {
        name: "tilt",
        label_tr: "tilt",
        type: "float",
        default: 0.1,
        keyframeable: true,
        min: 0,
        max: 0.5
      },
      {
        name: "rim",
        label_tr: "rim",
        type: "float",
        default: 0.012,
        keyframeable: true,
        min: 0,
        max: 0.05
      },
      {
        name: "paper",
        label_tr: "paper",
        type: "vec4",
        default: [
          1,
          0.98,
          0.94,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 0.05
      },
      {
        name: "shadow",
        label_tr: "shadow",
        type: "vec4",
        default: [
          0,
          0,
          0,
          0.35
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/PaperTear.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/PaperTear.png",
    file_url: "shaders/sksl/PaperTear.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "9bb7020dd2401762",
    version: "1.0.0"
  },
  {
    id: "glt_parallax_push",
    name_tr: "Parallax Push Ge\xE7i\u015Fi",
    description_tr: "Parallax Push Ge\xE7i\u015Fi: ge\xE7i\u015F, itme, karanl\u0131k, lens temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "push",
      "parallax",
      "depth",
      "camera",
      "wipe",
      "directional"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "itme",
      "karanl\u0131k",
      "lens",
      "silme"
    ],
    keywords_en: [
      "camera",
      "depth",
      "directional",
      "gl-transition",
      "parallax",
      "push",
      "transition",
      "wipe"
    ],
    moods: [
      "enerjik",
      "karanl\u0131k",
      "sinematik"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F",
      "odak"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/ParallaxPush.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "direction",
        label_tr: "direction",
        type: "vec2",
        default: [
          -1,
          0
        ],
        keyframeable: true
      },
      {
        name: "parallax",
        label_tr: "parallax",
        type: "float",
        default: 0.1,
        keyframeable: true,
        min: 0,
        max: 0.25
      },
      {
        name: "width",
        label_tr: "width",
        type: "float",
        default: 0.45,
        keyframeable: true,
        min: 0.1,
        max: 1
      },
      {
        name: "blur",
        label_tr: "blur",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "pillar",
        label_tr: "pillar",
        type: "vec4",
        default: [
          0.2,
          0.17,
          0.15,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/ParallaxPush.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/ParallaxPush.png",
    file_url: "shaders/sksl/ParallaxPush.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "d297f585a7773fd4",
    version: "1.0.0"
  },
  {
    id: "glt_photocopy",
    name_tr: "Photocopy Ge\xE7i\u015Fi",
    description_tr: "Photocopy Ge\xE7i\u015Fi: film greni, ge\xE7i\u015F, karanl\u0131k temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "photocopy",
      "copier",
      "toner",
      "print",
      "grain",
      "generation-loss"
    ],
    keywords_tr: [
      "film greni",
      "ge\xE7i\u015F",
      "karanl\u0131k"
    ],
    keywords_en: [
      "copier",
      "generation-loss",
      "gl-transition",
      "grain",
      "photocopy",
      "print",
      "toner",
      "transition"
    ],
    moods: [
      "karanl\u0131k",
      "nostaljik"
    ],
    purposes: [
      "atmosfer"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Photocopy.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "copies",
        label_tr: "copies",
        type: "float",
        default: 4,
        keyframeable: true,
        min: 2,
        max: 6
      },
      {
        name: "loss",
        label_tr: "loss",
        type: "float",
        default: 0.8,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "toner",
        label_tr: "toner",
        type: "vec4",
        default: [
          0.07,
          0.07,
          0.08,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "lamp",
        label_tr: "lamp",
        type: "vec4",
        default: [
          0.86,
          1,
          0.9,
          0.55
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Photocopy.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Photocopy.png",
    file_url: "shaders/sksl/Photocopy.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "858bbf3a0a8c6e9a",
    version: "1.0.0"
  },
  {
    id: "glt_physarum",
    name_tr: "Physarum Ge\xE7i\u015Fi",
    description_tr: "Physarum Ge\xE7i\u015Fi: ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "nature",
      "organic",
      "growth",
      "reveal"
    ],
    keywords_tr: [
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "gl-transition",
      "growth",
      "nature",
      "organic",
      "reveal",
      "transition"
    ],
    moods: [
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Physarum.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "originX",
        label_tr: "originX",
        type: "float",
        default: 0.18,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "originY",
        label_tr: "originY",
        type: "float",
        default: 0.25,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "density",
        label_tr: "density",
        type: "float",
        default: 4,
        keyframeable: true,
        min: 2,
        max: 8
      },
      {
        name: "moldColor",
        label_tr: "moldColor",
        type: "vec4",
        default: [
          1,
          0.84,
          0.22,
          1
        ],
        keyframeable: true,
        min: 2,
        max: 8
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Physarum.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Physarum.png",
    file_url: "shaders/sksl/Physarum.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "55ce865f643195f3",
    version: "1.0.0"
  },
  {
    id: "glt_pinch_lift",
    name_tr: "Pinch Lift Ge\xE7i\u015Fi",
    description_tr: "Pinch Lift Ge\xE7i\u015Fi: ge\xE7i\u015F, katlama temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "fabric",
      "fold",
      "gravity",
      "shadow"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "katlama"
    ],
    keywords_en: [
      "fabric",
      "fold",
      "gl-transition",
      "gravity",
      "shadow",
      "transition"
    ],
    moods: [
      "do\u011Fal"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/PinchLift.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "center",
        label_tr: "center",
        type: "vec2",
        default: [
          0.5,
          0.8
        ],
        keyframeable: true
      },
      {
        name: "pleats",
        label_tr: "pleats",
        type: "float",
        default: 9,
        keyframeable: true,
        min: 4,
        max: 24
      },
      {
        name: "depth",
        label_tr: "depth",
        type: "float",
        default: 0.8,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "swing",
        label_tr: "swing",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "shadow",
        label_tr: "shadow",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/PinchLift.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/PinchLift.png",
    file_url: "shaders/sksl/PinchLift.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "0d0c5a04550dacee",
    version: "1.0.0"
  },
  {
    id: "glt_pixel_stretch",
    name_tr: "Piksel Stretch Ge\xE7i\u015Fi",
    description_tr: "Piksel Stretch Ge\xE7i\u015Fi: ge\xE7i\u015F, renk ayr\u0131m\u0131 temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "smear",
      "streaks",
      "directional",
      "chromatic"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "renk ayr\u0131m\u0131"
    ],
    keywords_en: [
      "chromatic",
      "directional",
      "gl-transition",
      "smear",
      "streaks",
      "transition"
    ],
    moods: [
      "retro"
    ],
    purposes: [
      "atmosfer"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/PixelStretch.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "direction",
        label_tr: "direction",
        type: "vec2",
        default: [
          1,
          0
        ],
        keyframeable: true
      },
      {
        name: "stretch",
        label_tr: "stretch",
        type: "float",
        default: 0.45,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "chroma",
        label_tr: "chroma",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "softness",
        label_tr: "softness",
        type: "float",
        default: 0.03,
        keyframeable: true,
        min: 0,
        max: 0.2
      },
      {
        name: "jitter",
        label_tr: "jitter",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/PixelStretch.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/PixelStretch.png",
    file_url: "shaders/sksl/PixelStretch.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "43162da8b10ad862",
    version: "1.0.0"
  },
  {
    id: "glt_plasma_dissolve",
    name_tr: "Plasma Erime Ge\xE7i\u015Fi",
    description_tr: "Plasma Erime Ge\xE7i\u015Fi: ge\xE7i\u015F, silme temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "wipe",
      "plasma",
      "organic",
      "glow"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "silme"
    ],
    keywords_en: [
      "gl-transition",
      "glow",
      "organic",
      "plasma",
      "transition",
      "wipe"
    ],
    moods: [
      "enerjik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/PlasmaDissolve.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "scale",
        label_tr: "scale",
        type: "float",
        default: 3,
        keyframeable: true,
        min: 0.5,
        max: 10
      },
      {
        name: "smoothness",
        label_tr: "smoothness",
        type: "float",
        default: 0.1,
        keyframeable: true,
        min: 0,
        max: 0.5
      },
      {
        name: "flow",
        label_tr: "flow",
        type: "float",
        default: 1,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "edgeColor",
        label_tr: "edgeColor",
        type: "vec3",
        default: [
          1,
          0.45,
          0.9
        ],
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "edgeStrength",
        label_tr: "edgeStrength",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 2
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/PlasmaDissolve.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/PlasmaDissolve.png",
    file_url: "shaders/sksl/PlasmaDissolve.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "14486164b9706666",
    version: "1.0.0"
  },
  {
    id: "glt_plasma_globe",
    name_tr: "Plasma Globe Ge\xE7i\u015Fi",
    description_tr: "Plasma Globe Ge\xE7i\u015Fi: cam, ge\xE7i\u015F, \u0131\u015F\u0131k temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "electricity",
      "plasma",
      "discharge",
      "glow",
      "light",
      "reveal"
    ],
    keywords_tr: [
      "cam",
      "ge\xE7i\u015F",
      "\u0131\u015F\u0131k"
    ],
    keywords_en: [
      "discharge",
      "electricity",
      "gl-transition",
      "glow",
      "light",
      "plasma",
      "reveal",
      "transition"
    ],
    moods: [
      "parlak",
      "sinematik"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/PlasmaGlobe.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "filaments",
        label_tr: "filaments",
        type: "float",
        default: 7,
        keyframeable: true,
        min: 3,
        max: 12
      },
      {
        name: "writhe",
        label_tr: "writhe",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "plasmaColor",
        label_tr: "plasmaColor",
        type: "vec4",
        default: [
          1,
          0.42,
          0.9,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "glowColor",
        label_tr: "glowColor",
        type: "vec4",
        default: [
          0.45,
          0.35,
          1,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/PlasmaGlobe.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/PlasmaGlobe.png",
    file_url: "shaders/sksl/PlasmaGlobe.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "0e2d661059a6c996",
    version: "1.0.0"
  },
  {
    id: "glt_pop_in",
    name_tr: "Pop In Ge\xE7i\u015Fi",
    description_tr: "Pop In Ge\xE7i\u015Fi: ge\xE7i\u015F, yak\u0131nla\u015Fma temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "pop",
      "scale",
      "zoom",
      "elastic",
      "bounce",
      "shadow"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "yak\u0131nla\u015Fma"
    ],
    keywords_en: [
      "bounce",
      "elastic",
      "gl-transition",
      "pop",
      "scale",
      "shadow",
      "transition",
      "zoom"
    ],
    moods: [
      "enerjik"
    ],
    purposes: [
      "odak"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/PopIn.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "center",
        label_tr: "center",
        type: "vec2",
        default: [
          0.5,
          0.5
        ],
        keyframeable: true
      },
      {
        name: "bounce",
        label_tr: "bounce",
        type: "float",
        default: 1,
        keyframeable: true,
        min: 0,
        max: 1.5
      },
      {
        name: "corner",
        label_tr: "corner",
        type: "float",
        default: 0.12,
        keyframeable: true,
        min: 0,
        max: 0.5
      },
      {
        name: "shadow",
        label_tr: "shadow",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/PopIn.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/PopIn.png",
    file_url: "shaders/sksl/PopIn.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "79aea4475dcba897",
    version: "1.0.0"
  },
  {
    id: "glt_primitives",
    name_tr: "Primitives Ge\xE7i\u015Fi",
    description_tr: "Primitives Ge\xE7i\u015Fi: d\xF6nme, ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "shapes",
      "pop",
      "graphic",
      "motion-design",
      "circles",
      "squares",
      "triangles"
    ],
    keywords_tr: [
      "d\xF6nme",
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "circles",
      "gl-transition",
      "graphic",
      "motion-design",
      "pop",
      "shapes",
      "squares",
      "transition",
      "triangles"
    ],
    moods: [
      "enerjik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Primitives.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "lag",
        label_tr: "lag",
        type: "float",
        default: 0.07,
        keyframeable: true,
        min: 0,
        max: 0.2
      },
      {
        name: "color1",
        label_tr: "color1",
        type: "vec4",
        default: [
          0.91,
          0.27,
          0.2,
          1
        ],
        keyframeable: true
      },
      {
        name: "color2",
        label_tr: "color2",
        type: "vec4",
        default: [
          0.98,
          0.76,
          0.18,
          1
        ],
        keyframeable: true
      },
      {
        name: "color3",
        label_tr: "color3",
        type: "vec4",
        default: [
          0.13,
          0.27,
          0.66,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Primitives.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Primitives.png",
    file_url: "shaders/sksl/Primitives.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "39b10bc66344b9ec",
    version: "1.0.0"
  },
  {
    id: "glt_prisms",
    name_tr: "Prisms Ge\xE7i\u015Fi",
    description_tr: "Prisms Ge\xE7i\u015Fi: 3 boyut, d\xF6nd\xFCrme, ge\xE7i\u015F, \u015Ferit temal\u0131 ge\xE7i\u015F; 6 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "3d",
      "rotate",
      "stripes"
    ],
    keywords_tr: [
      "3 boyut",
      "d\xF6nd\xFCrme",
      "ge\xE7i\u015F",
      "\u015Ferit"
    ],
    keywords_en: [
      "3d",
      "gl-transition",
      "rotate",
      "stripes",
      "transition"
    ],
    moods: [
      "enerjik",
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Prisms.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "slats",
        label_tr: "slats",
        type: "int",
        default: 8,
        keyframeable: true,
        min: 2,
        max: 40
      },
      {
        name: "stagger",
        label_tr: "stagger",
        type: "float",
        default: 0.45,
        keyframeable: true,
        min: 0,
        max: 0.9
      },
      {
        name: "perspective",
        label_tr: "perspective",
        type: "float",
        default: 1,
        keyframeable: true,
        min: 0,
        max: 4
      },
      {
        name: "shading",
        label_tr: "shading",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "horizontal",
        label_tr: "horizontal",
        type: "bool",
        default: false,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "backColor",
        label_tr: "backColor",
        type: "vec4",
        default: [
          0,
          0,
          0,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Prisms.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Prisms.png",
    file_url: "shaders/sksl/Prisms.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "1f57f95bc4dc021c",
    version: "1.0.0"
  },
  {
    id: "glt_pupil",
    name_tr: "Pupil Ge\xE7i\u015Fi",
    description_tr: "Pupil Ge\xE7i\u015Fi: ge\xE7i\u015F, yak\u0131nla\u015Fma temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "eye",
      "zoom",
      "surreal",
      "organic",
      "macro"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "yak\u0131nla\u015Fma"
    ],
    keywords_en: [
      "eye",
      "gl-transition",
      "macro",
      "organic",
      "surreal",
      "transition",
      "zoom"
    ],
    moods: [
      "enerjik"
    ],
    purposes: [
      "odak"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Pupil.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "size",
        label_tr: "size",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0.4,
        max: 0.8
      },
      {
        name: "pinpoint",
        label_tr: "pinpoint",
        type: "float",
        default: 0.1,
        keyframeable: true,
        min: 0.04,
        max: 0.2
      },
      {
        name: "fibers",
        label_tr: "fibers",
        type: "float",
        default: 0.8,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "sclera",
        label_tr: "sclera",
        type: "vec4",
        default: [
          0.93,
          0.92,
          0.91,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "heavy",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Pupil.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Pupil.png",
    file_url: "shaders/sksl/Pupil.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "28c924b868e6ff06",
    version: "1.0.0"
  },
  {
    id: "glt_puzzle_cube",
    name_tr: "Puzzle K\xFCp Ge\xE7i\u015Fi",
    description_tr: "Puzzle K\xFCp Ge\xE7i\u015Fi: 3 boyut, d\xF6nd\xFCrme, ge\xE7i\u015F, karanl\u0131k temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "3d",
      "rotate",
      "grid"
    ],
    keywords_tr: [
      "3 boyut",
      "d\xF6nd\xFCrme",
      "ge\xE7i\u015F",
      "karanl\u0131k",
      "k\xFCp"
    ],
    keywords_en: [
      "3d",
      "gl-transition",
      "grid",
      "rotate",
      "transition"
    ],
    moods: [
      "enerjik",
      "karanl\u0131k",
      "sinematik"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/PuzzleCube.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "size",
        label_tr: "size",
        type: "int",
        default: 3,
        keyframeable: true,
        min: 2,
        max: 8
      },
      {
        name: "gap",
        label_tr: "gap",
        type: "float",
        default: 0.012,
        keyframeable: true,
        min: 0,
        max: 0.05
      },
      {
        name: "shading",
        label_tr: "shading",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "background",
        label_tr: "background",
        type: "vec4",
        default: [
          0.04,
          0.04,
          0.05,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/PuzzleCube.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/PuzzleCube.png",
    file_url: "shaders/sksl/PuzzleCube.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "a86bb671e3bbbb46",
    version: "1.0.0"
  },
  {
    id: "glt_quad_turn",
    name_tr: "Quad Turn Ge\xE7i\u015Fi",
    description_tr: "Quad Turn Ge\xE7i\u015Fi: dalga, d\xF6nd\xFCrme, ge\xE7i\u015F, karo temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "tiles",
      "rotate",
      "puzzle",
      "shuffle",
      "flip",
      "mechanical"
    ],
    keywords_tr: [
      "dalga",
      "d\xF6nd\xFCrme",
      "ge\xE7i\u015F",
      "karo"
    ],
    keywords_en: [
      "flip",
      "gl-transition",
      "mechanical",
      "puzzle",
      "rotate",
      "shuffle",
      "tiles",
      "transition"
    ],
    moods: [
      "enerjik",
      "retro",
      "sakin"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/QuadTurn.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "tiles",
        label_tr: "tiles",
        type: "int",
        default: 4,
        keyframeable: true,
        min: 3,
        max: 8
      },
      {
        name: "stagger",
        label_tr: "stagger",
        type: "float",
        default: 0.4,
        keyframeable: true,
        min: 0,
        max: 0.8
      },
      {
        name: "shadow",
        label_tr: "shadow",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "backColor",
        label_tr: "backColor",
        type: "vec4",
        default: [
          0.12,
          0.12,
          0.13,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "heavy",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/QuadTurn.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/QuadTurn.png",
    file_url: "shaders/sksl/QuadTurn.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "b5d91897e1de8892",
    version: "1.0.0"
  },
  {
    id: "glt_rainbow_lanes",
    name_tr: "Rainbow Lanes Ge\xE7i\u015Fi",
    description_tr: "Rainbow Lanes Ge\xE7i\u015Fi: ge\xE7i\u015F, \u015Ferit temal\u0131 ge\xE7i\u015F; 8 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "rainbow",
      "colorful",
      "arc",
      "stripes",
      "paint",
      "playful",
      "reveal"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "\u015Ferit"
    ],
    keywords_en: [
      "arc",
      "colorful",
      "gl-transition",
      "paint",
      "playful",
      "rainbow",
      "reveal",
      "stripes",
      "transition"
    ],
    moods: [
      "enerjik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/RainbowLanes.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "stagger",
        label_tr: "stagger",
        type: "float",
        default: 0.45,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "streak",
        label_tr: "streak",
        type: "float",
        default: 0.8,
        keyframeable: true,
        min: 0.1,
        max: 1.5
      },
      {
        name: "lanes",
        label_tr: "lanes",
        type: "float",
        default: 9,
        keyframeable: true,
        min: 3,
        max: 21
      },
      {
        name: "violet",
        label_tr: "violet",
        type: "vec4",
        default: [
          0.46,
          0.13,
          0.83,
          1
        ],
        keyframeable: true,
        min: 3,
        max: 21
      },
      {
        name: "blue",
        label_tr: "blue",
        type: "vec4",
        default: [
          0.1,
          0.68,
          0.94,
          1
        ],
        keyframeable: true
      },
      {
        name: "green",
        label_tr: "green",
        type: "vec4",
        default: [
          0.2,
          0.76,
          0.36,
          1
        ],
        keyframeable: true
      },
      {
        name: "yellow",
        label_tr: "yellow",
        type: "vec4",
        default: [
          1,
          0.84,
          0.16,
          1
        ],
        keyframeable: true
      },
      {
        name: "red",
        label_tr: "red",
        type: "vec4",
        default: [
          0.94,
          0.17,
          0.24,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/RainbowLanes.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/RainbowLanes.png",
    file_url: "shaders/sksl/RainbowLanes.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "f08657d400e60be6",
    version: "1.0.0"
  },
  {
    id: "glt_reassemble",
    name_tr: "Reassemble Ge\xE7i\u015Fi",
    description_tr: "Reassemble Ge\xE7i\u015Fi: 3 boyut, ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "3d",
      "shards",
      "flip",
      "explode"
    ],
    keywords_tr: [
      "3 boyut",
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "3d",
      "explode",
      "flip",
      "gl-transition",
      "shards",
      "transition"
    ],
    moods: [
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Reassemble.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "rows",
        label_tr: "rows",
        type: "int",
        default: 4,
        keyframeable: true,
        min: 2,
        max: 8
      },
      {
        name: "depth",
        label_tr: "depth",
        type: "float",
        default: 0.8,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "spread",
        label_tr: "spread",
        type: "float",
        default: 0.05,
        keyframeable: true,
        min: 0,
        max: 0.5
      },
      {
        name: "backColor",
        label_tr: "backColor",
        type: "vec4",
        default: [
          0.04,
          0.04,
          0.05,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 0.5
      }
    ],
    requires_textures: [],
    performance: "heavy",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Reassemble.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Reassemble.png",
    file_url: "shaders/sksl/Reassemble.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "77cbe6fbfe72b21d",
    version: "1.0.0"
  },
  {
    id: "glt_reeded_glass",
    name_tr: "Reeded Glass Ge\xE7i\u015Fi",
    description_tr: "Reeded Glass Ge\xE7i\u015Fi: cam, ge\xE7i\u015F, silme, \u015Ferit temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "glass",
      "refraction",
      "stripes",
      "wipe"
    ],
    keywords_tr: [
      "cam",
      "ge\xE7i\u015F",
      "silme",
      "\u015Ferit"
    ],
    keywords_en: [
      "gl-transition",
      "glass",
      "refraction",
      "stripes",
      "transition",
      "wipe"
    ],
    moods: [
      "enerjik",
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/ReededGlass.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "paneWidth",
        label_tr: "paneWidth",
        type: "float",
        default: 0.55,
        keyframeable: true,
        min: 0.1,
        max: 1
      },
      {
        name: "ribs",
        label_tr: "ribs",
        type: "float",
        default: 20,
        keyframeable: true,
        min: 4,
        max: 60
      },
      {
        name: "strength",
        label_tr: "strength",
        type: "float",
        default: 1,
        keyframeable: true,
        min: 0,
        max: 2
      },
      {
        name: "shine",
        label_tr: "shine",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/ReededGlass.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/ReededGlass.png",
    file_url: "shaders/sksl/ReededGlass.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "3de239c259b25b03",
    version: "1.0.0"
  },
  {
    id: "glt_reentry",
    name_tr: "Reentry Ge\xE7i\u015Fi",
    description_tr: "Reentry Ge\xE7i\u015Fi: ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "space",
      "plasma",
      "fire",
      "streaks"
    ],
    keywords_tr: [
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "fire",
      "gl-transition",
      "plasma",
      "space",
      "streaks",
      "transition"
    ],
    moods: [
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Reentry.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "angle",
        label_tr: "angle",
        type: "float",
        default: -24,
        keyframeable: true,
        min: -60,
        max: 60
      },
      {
        name: "heat",
        label_tr: "heat",
        type: "float",
        default: 1,
        keyframeable: true,
        min: 0.3,
        max: 2
      },
      {
        name: "coreColor",
        label_tr: "coreColor",
        type: "vec4",
        default: [
          1,
          0.98,
          0.9,
          1
        ],
        keyframeable: true,
        min: 0.3,
        max: 2
      },
      {
        name: "hotColor",
        label_tr: "hotColor",
        type: "vec4",
        default: [
          1,
          0.72,
          0.28,
          1
        ],
        keyframeable: true
      },
      {
        name: "coolColor",
        label_tr: "coolColor",
        type: "vec4",
        default: [
          0.86,
          0.2,
          0.5,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Reentry.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Reentry.png",
    file_url: "shaders/sksl/Reentry.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "08d4fecee4a6d888",
    version: "1.0.0"
  },
  {
    id: "glt_refraction",
    name_tr: "Refraction Ge\xE7i\u015Fi",
    description_tr: "Refraction Ge\xE7i\u015Fi: cam, ge\xE7i\u015F, renk ayr\u0131m\u0131 temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "distortion",
      "refraction",
      "chromatic-aberration",
      "glow"
    ],
    keywords_tr: [
      "cam",
      "ge\xE7i\u015F",
      "renk ayr\u0131m\u0131"
    ],
    keywords_en: [
      "chromatic-aberration",
      "distortion",
      "gl-transition",
      "glow",
      "refraction",
      "transition"
    ],
    moods: [
      "retro",
      "sinematik"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Refraction.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "strength",
        label_tr: "strength",
        type: "float",
        default: 0.15,
        keyframeable: true,
        min: 0,
        max: 0.3
      },
      {
        name: "scale",
        label_tr: "scale",
        type: "float",
        default: 2.5,
        keyframeable: true,
        min: 0.5,
        max: 8
      },
      {
        name: "dispersion",
        label_tr: "dispersion",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "brightness",
        label_tr: "brightness",
        type: "float",
        default: 1,
        keyframeable: true,
        min: 0,
        max: 3
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Refraction.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Refraction.png",
    file_url: "shaders/sksl/Refraction.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "1ec16a78b14796a2",
    version: "1.0.0"
  },
  {
    id: "glt_revolve",
    name_tr: "Revolve Ge\xE7i\u015Fi",
    description_tr: "Revolve Ge\xE7i\u015Fi: bulan\u0131kl\u0131k, d\xF6nd\xFCrme, ge\xE7i\u015F, girdap temal\u0131 ge\xE7i\u015F; 10 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "swirl",
      "zoom",
      "rotate",
      "blur"
    ],
    keywords_tr: [
      "bulan\u0131kl\u0131k",
      "d\xF6nd\xFCrme",
      "ge\xE7i\u015F",
      "girdap",
      "yak\u0131nla\u015Fma"
    ],
    keywords_en: [
      "blur",
      "gl-transition",
      "rotate",
      "swirl",
      "transition",
      "zoom"
    ],
    moods: [
      "enerjik",
      "sakin"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F",
      "odak"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Revolve.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "center",
        label_tr: "center",
        type: "vec2",
        default: [
          0.46,
          0.52
        ],
        keyframeable: true
      },
      {
        name: "direction",
        label_tr: "direction",
        type: "float",
        default: -1,
        keyframeable: true
      },
      {
        name: "maxRotation",
        label_tr: "maxRotation",
        type: "float",
        default: 1.95,
        keyframeable: true
      },
      {
        name: "peakZoom",
        label_tr: "peakZoom",
        type: "float",
        default: 2.22,
        keyframeable: true
      },
      {
        name: "swirl",
        label_tr: "swirl",
        type: "float",
        default: 2.85,
        keyframeable: true
      },
      {
        name: "barrel",
        label_tr: "barrel",
        type: "float",
        default: 0.38,
        keyframeable: true
      },
      {
        name: "motionBlur",
        label_tr: "motionBlur",
        type: "float",
        default: 1,
        keyframeable: true
      },
      {
        name: "switchStart",
        label_tr: "switchStart",
        type: "float",
        default: 0.3,
        keyframeable: true
      },
      {
        name: "switchEnd",
        label_tr: "switchEnd",
        type: "float",
        default: 0.5,
        keyframeable: true
      },
      {
        name: "shadow",
        label_tr: "shadow",
        type: "float",
        default: 0.16,
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Revolve.glsl",
      commit: "938f483",
      author: "bread"
    },
    attribution_required: false,
    preview_url: "previews/Revolve.png",
    file_url: "shaders/sksl/Revolve.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "75d0da62e259ed64",
    version: "1.0.0"
  },
  {
    id: "glt_ribbon_twist",
    name_tr: "Ribbon Twist Ge\xE7i\u015Fi",
    description_tr: "Ribbon Twist Ge\xE7i\u015Fi: 3 boyut, d\xF6nd\xFCrme, ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "3d",
      "flip",
      "rotate"
    ],
    keywords_tr: [
      "3 boyut",
      "d\xF6nd\xFCrme",
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "3d",
      "flip",
      "gl-transition",
      "rotate",
      "transition"
    ],
    moods: [
      "enerjik",
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/RibbonTwist.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "spread",
        label_tr: "spread",
        type: "float",
        default: 0.8,
        keyframeable: true,
        min: 0.1,
        max: 2
      },
      {
        name: "perspective",
        label_tr: "perspective",
        type: "float",
        default: 0.4,
        keyframeable: true,
        min: 0,
        max: 0.8
      },
      {
        name: "shading",
        label_tr: "shading",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "vertical",
        label_tr: "vertical",
        type: "bool",
        default: false,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "backColor",
        label_tr: "backColor",
        type: "vec4",
        default: [
          0,
          0,
          0,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/RibbonTwist.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/RibbonTwist.png",
    file_url: "shaders/sksl/RibbonTwist.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "ef704af5cd333d1a",
    version: "1.0.0"
  },
  {
    id: "glt_ring_spin",
    name_tr: "Ring D\xF6nme Ge\xE7i\u015Fi",
    description_tr: "Ring D\xF6nme Ge\xE7i\u015Fi: bulan\u0131kl\u0131k, daire, d\xF6nd\xFCrme, d\xF6nme temal\u0131 ge\xE7i\u015F; 7 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "rotate",
      "circle",
      "rings",
      "motion-blur"
    ],
    keywords_tr: [
      "bulan\u0131kl\u0131k",
      "daire",
      "d\xF6nd\xFCrme",
      "d\xF6nme",
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "circle",
      "gl-transition",
      "motion-blur",
      "rings",
      "rotate",
      "transition"
    ],
    moods: [
      "enerjik",
      "sakin"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/RingSpin.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "rings",
        label_tr: "rings",
        type: "int",
        default: 6,
        keyframeable: true,
        min: 2,
        max: 12
      },
      {
        name: "square",
        label_tr: "square",
        type: "bool",
        default: false,
        keyframeable: true,
        min: 2,
        max: 12
      },
      {
        name: "turns",
        label_tr: "turns",
        type: "int",
        default: 1,
        keyframeable: true,
        min: 1,
        max: 3
      },
      {
        name: "stagger",
        label_tr: "stagger",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 0.8
      },
      {
        name: "blur",
        label_tr: "blur",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "settle",
        label_tr: "settle",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "center",
        label_tr: "center",
        type: "vec2",
        default: [
          0.5,
          0.5
        ],
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/RingSpin.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/RingSpin.png",
    file_url: "shaders/sksl/RingSpin.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "b14a1be89305887f",
    version: "1.0.0"
  },
  {
    id: "glt_rings_wipe",
    name_tr: "Rings Silme Ge\xE7i\u015Fi",
    description_tr: "Rings Silme Ge\xE7i\u015Fi: daire, dairesel, dalgalanma, ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 7 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "wipe",
      "circle",
      "radial",
      "rings",
      "clock"
    ],
    keywords_tr: [
      "daire",
      "dairesel",
      "dalgalanma",
      "ge\xE7i\u015F",
      "silme"
    ],
    keywords_en: [
      "circle",
      "clock",
      "gl-transition",
      "radial",
      "rings",
      "transition",
      "wipe"
    ],
    moods: [
      "enerjik",
      "sakin"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/RingsWipe.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "count",
        label_tr: "count",
        type: "int",
        default: 6,
        keyframeable: true,
        min: 1,
        max: 20
      },
      {
        name: "center",
        label_tr: "center",
        type: "vec2",
        default: [
          0.5,
          0.5
        ],
        keyframeable: true,
        min: 1,
        max: 20
      },
      {
        name: "stagger",
        label_tr: "stagger",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "radial",
        label_tr: "radial",
        type: "bool",
        default: false,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "borderWidth",
        label_tr: "borderWidth",
        type: "float",
        default: 8e-3,
        keyframeable: true,
        min: 0,
        max: 0.05
      },
      {
        name: "borderColor",
        label_tr: "borderColor",
        type: "vec4",
        default: [
          1,
          1,
          1,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 0.05
      },
      {
        name: "smoothness",
        label_tr: "smoothness",
        type: "float",
        default: 4e-3,
        keyframeable: true,
        min: 0,
        max: 0.1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/RingsWipe.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/RingsWipe.png",
    file_url: "shaders/sksl/RingsWipe.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "c0782de9efc5becb",
    version: "1.0.0"
  },
  {
    id: "glt_rod_coils",
    name_tr: "Rod Coils Ge\xE7i\u015Fi",
    description_tr: "Rod Coils Ge\xE7i\u015Fi: ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "metal",
      "wire",
      "glow",
      "heat",
      "loops",
      "reveal"
    ],
    keywords_tr: [
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "gl-transition",
      "glow",
      "heat",
      "loops",
      "metal",
      "reveal",
      "transition",
      "wire"
    ],
    moods: [
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/RodCoils.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "loops",
        label_tr: "loops",
        type: "float",
        default: 34,
        keyframeable: true,
        min: 12,
        max: 60
      },
      {
        name: "glow",
        label_tr: "glow",
        type: "float",
        default: 1,
        keyframeable: true,
        min: 0,
        max: 2
      },
      {
        name: "hotColor",
        label_tr: "hotColor",
        type: "vec4",
        default: [
          1,
          0.36,
          0.06,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 2
      },
      {
        name: "coreColor",
        label_tr: "coreColor",
        type: "vec4",
        default: [
          1,
          0.75,
          0.35,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/RodCoils.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/RodCoils.png",
    file_url: "shaders/sksl/RodCoils.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "9d3a78c0dd2759bb",
    version: "1.0.0"
  },
  {
    id: "glt_rotate_scale_fade",
    name_tr: "Rotate Scale Solma Ge\xE7i\u015Fi",
    description_tr: "Rotate Scale Solma Ge\xE7i\u015Fi: d\xF6nd\xFCrme, ge\xE7i\u015F, solma, yak\u0131nla\u015Fma temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "rotate",
      "zoom",
      "fade"
    ],
    keywords_tr: [
      "d\xF6nd\xFCrme",
      "ge\xE7i\u015F",
      "solma",
      "yak\u0131nla\u015Fma"
    ],
    keywords_en: [
      "fade",
      "gl-transition",
      "rotate",
      "transition",
      "zoom"
    ],
    moods: [
      "enerjik",
      "sakin"
    ],
    purposes: [
      "ge\xE7i\u015F",
      "giri\u015F",
      "odak"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/RotateScaleFade.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "center",
        label_tr: "center",
        type: "vec2",
        default: [
          0.5,
          0.5
        ],
        keyframeable: true
      },
      {
        name: "rotations",
        label_tr: "rotations",
        type: "float",
        default: 1,
        keyframeable: true
      },
      {
        name: "scale",
        label_tr: "scale",
        type: "float",
        default: 8,
        keyframeable: true
      },
      {
        name: "backColor",
        label_tr: "backColor",
        type: "vec4",
        default: [
          0.15,
          0.15,
          0.15,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/RotateScaleFade.glsl",
      commit: "938f483",
      author: "Fernando Kuteken"
    },
    attribution_required: false,
    preview_url: "previews/RotateScaleFade.png",
    file_url: "shaders/sksl/RotateScaleFade.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "e15afbf677c6ebbd",
    version: "1.0.0"
  },
  {
    id: "glt_sand_drift",
    name_tr: "Sand Drift Ge\xE7i\u015Fi",
    description_tr: "Sand Drift Ge\xE7i\u015Fi: erime, ge\xE7i\u015F, r\xFCzg\xE2r, \u0131\u015F\u0131k temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "sand",
      "wind",
      "particles",
      "organic",
      "dissolve"
    ],
    keywords_tr: [
      "erime",
      "ge\xE7i\u015F",
      "r\xFCzg\xE2r",
      "\u0131\u015F\u0131k"
    ],
    keywords_en: [
      "dissolve",
      "gl-transition",
      "organic",
      "particles",
      "sand",
      "transition",
      "wind"
    ],
    moods: [
      "do\u011Fal",
      "parlak",
      "sakin"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/SandDrift.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "light",
        label_tr: "light",
        type: "vec4",
        default: [
          1,
          0.78,
          0.42,
          1
        ],
        keyframeable: true
      },
      {
        name: "sand",
        label_tr: "sand",
        type: "vec4",
        default: [
          0.2,
          0.11,
          0.05,
          1
        ],
        keyframeable: true
      },
      {
        name: "drift",
        label_tr: "drift",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "swirl",
        label_tr: "swirl",
        type: "float",
        default: 1,
        keyframeable: true,
        min: 0,
        max: 2
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/SandDrift.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/SandDrift.png",
    file_url: "shaders/sksl/SandDrift.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "b6dd923ecba66e31",
    version: "1.0.0"
  },
  {
    id: "glt_sandblast",
    name_tr: "Sandblast Ge\xE7i\u015Fi",
    description_tr: "Sandblast Ge\xE7i\u015Fi: ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "sand",
      "abrasion",
      "texture",
      "craft",
      "reveal"
    ],
    keywords_tr: [
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "abrasion",
      "craft",
      "gl-transition",
      "reveal",
      "sand",
      "texture",
      "transition"
    ],
    moods: [
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Sandblast.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "sand",
        label_tr: "sand",
        type: "float",
        default: 0.7,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "frost",
        label_tr: "frost",
        type: "float",
        default: 0.7,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "pits",
        label_tr: "pits",
        type: "float",
        default: 14,
        keyframeable: true,
        min: 6,
        max: 30
      },
      {
        name: "sandColor",
        label_tr: "sandColor",
        type: "vec4",
        default: [
          0.9,
          0.76,
          0.54,
          1
        ],
        keyframeable: true,
        min: 6,
        max: 30
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Sandblast.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Sandblast.png",
    file_url: "shaders/sksl/Sandblast.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "68de28d2d11e2280",
    version: "1.0.0"
  },
  {
    id: "glt_sawtooth_wipe",
    name_tr: "Sawtooth Silme Ge\xE7i\u015Fi",
    description_tr: "Sawtooth Silme Ge\xE7i\u015Fi: ge\xE7i\u015F, silme temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "wipe",
      "shape",
      "directional",
      "zigzag"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "silme"
    ],
    keywords_en: [
      "directional",
      "gl-transition",
      "shape",
      "transition",
      "wipe",
      "zigzag"
    ],
    moods: [
      "enerjik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/SawtoothWipe.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "direction",
        label_tr: "direction",
        type: "vec2",
        default: [
          1,
          0
        ],
        keyframeable: true
      },
      {
        name: "teeth",
        label_tr: "teeth",
        type: "int",
        default: 8,
        keyframeable: true,
        min: 1,
        max: 40
      },
      {
        name: "depth",
        label_tr: "depth",
        type: "float",
        default: 1,
        keyframeable: true,
        min: 0,
        max: 3
      },
      {
        name: "jaws",
        label_tr: "jaws",
        type: "bool",
        default: false,
        keyframeable: true,
        min: 0,
        max: 3
      },
      {
        name: "smoothness",
        label_tr: "smoothness",
        type: "float",
        default: 4e-3,
        keyframeable: true,
        min: 0,
        max: 0.1
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/SawtoothWipe.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/SawtoothWipe.png",
    file_url: "shaders/sksl/SawtoothWipe.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "a0955e7f5aa1941c",
    version: "1.0.0"
  },
  {
    id: "glt_scroll_waves",
    name_tr: "Scroll Waves Ge\xE7i\u015Fi",
    description_tr: "Scroll Waves Ge\xE7i\u015Fi: dalga, ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "waves",
      "sea",
      "scroll",
      "ornament",
      "graphic",
      "colorful"
    ],
    keywords_tr: [
      "dalga",
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "colorful",
      "gl-transition",
      "graphic",
      "ornament",
      "scroll",
      "sea",
      "transition",
      "waves"
    ],
    moods: [
      "sakin"
    ],
    purposes: [
      "atmosfer"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/ScrollWaves.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "rows",
        label_tr: "rows",
        type: "float",
        default: 1.8,
        keyframeable: true,
        min: 1.5,
        max: 4
      },
      {
        name: "roll",
        label_tr: "roll",
        type: "float",
        default: 5.5,
        keyframeable: true,
        min: 2,
        max: 9
      },
      {
        name: "foam",
        label_tr: "foam",
        type: "vec4",
        default: [
          1,
          0.97,
          0.9,
          1
        ],
        keyframeable: true,
        min: 2,
        max: 9
      },
      {
        name: "deep",
        label_tr: "deep",
        type: "vec4",
        default: [
          0.08,
          0.2,
          0.52,
          1
        ],
        keyframeable: true
      },
      {
        name: "shallow",
        label_tr: "shallow",
        type: "vec4",
        default: [
          0.1,
          0.66,
          0.72,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/ScrollWaves.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/ScrollWaves.png",
    file_url: "shaders/sksl/ScrollWaves.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "8aae75cafa7460b5",
    version: "1.0.0"
  },
  {
    id: "glt_shard_push",
    name_tr: "Shard Push Ge\xE7i\u015Fi",
    description_tr: "Shard Push Ge\xE7i\u015Fi: ge\xE7i\u015F, itme, kayd\u0131rma, mozaik temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "push",
      "slide",
      "triangle",
      "geometric",
      "mosaic"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "itme",
      "kayd\u0131rma",
      "mozaik"
    ],
    keywords_en: [
      "geometric",
      "gl-transition",
      "mosaic",
      "push",
      "slide",
      "transition",
      "triangle"
    ],
    moods: [
      "enerjik",
      "retro"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/ShardPush.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "size",
        label_tr: "size",
        type: "float",
        default: 0.62,
        keyframeable: true,
        min: 0.25,
        max: 1
      },
      {
        name: "angle",
        label_tr: "angle",
        type: "float",
        default: 14,
        keyframeable: true,
        min: 0,
        max: 90
      },
      {
        name: "stagger",
        label_tr: "stagger",
        type: "float",
        default: 0.4,
        keyframeable: true,
        min: 0,
        max: 0.7
      },
      {
        name: "shadow",
        label_tr: "shadow",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/ShardPush.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/ShardPush.png",
    file_url: "shaders/sksl/ShardPush.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "709789b57fd35dff",
    version: "1.0.0"
  },
  {
    id: "glt_shatter",
    name_tr: "Shatter Ge\xE7i\u015Fi",
    description_tr: "Shatter Ge\xE7i\u015Fi: 3 boyut, cam, ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "shatter",
      "fragments",
      "glass",
      "3d"
    ],
    keywords_tr: [
      "3 boyut",
      "cam",
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "3d",
      "fragments",
      "gl-transition",
      "glass",
      "shatter",
      "transition"
    ],
    moods: [
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Shatter.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "center",
        label_tr: "center",
        type: "vec2",
        default: [
          0.5,
          0.5
        ],
        keyframeable: true
      },
      {
        name: "shards",
        label_tr: "shards",
        type: "float",
        default: 6,
        keyframeable: true,
        min: 3,
        max: 8
      },
      {
        name: "gravity",
        label_tr: "gravity",
        type: "float",
        default: 1,
        keyframeable: true,
        min: 0.5,
        max: 3
      },
      {
        name: "seed",
        label_tr: "seed",
        type: "float",
        default: 0,
        keyframeable: true,
        min: 0.5,
        max: 3
      }
    ],
    requires_textures: [],
    performance: "heavy",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Shatter.glsl",
      commit: "938f483",
      author: "lbl"
    },
    attribution_required: false,
    preview_url: "previews/Shatter.png",
    file_url: "shaders/sksl/Shatter.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "49c260c1d0557f4d",
    version: "1.0.0"
  },
  {
    id: "glt_shockwave",
    name_tr: "\u015Eok Dalgas\u0131 Ge\xE7i\u015Fi",
    description_tr: "\u015Eok Dalgas\u0131 Ge\xE7i\u015Fi: b\xF6l\xFCnme, cam, ge\xE7i\u015F, karo temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "diagonal",
      "mosaic",
      "pixel",
      "cascade",
      "glass",
      "prism",
      "chromatic",
      "neon",
      "cinematic"
    ],
    keywords_tr: [
      "b\xF6l\xFCnme",
      "cam",
      "ge\xE7i\u015F",
      "karo",
      "mozaik",
      "neon",
      "piksel",
      "renk ayr\u0131m\u0131"
    ],
    keywords_en: [
      "cascade",
      "chromatic",
      "cinematic",
      "diagonal",
      "gl-transition",
      "glass",
      "mosaic",
      "neon",
      "pixel",
      "prism",
      "transition"
    ],
    moods: [
      "futuristik",
      "retro",
      "sinematik"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F",
      "renk"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Shockwave.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "tileSize",
        label_tr: "tileSize",
        type: "float",
        default: 0.035,
        keyframeable: true,
        min: 0.012,
        max: 0.1
      },
      {
        name: "scatter",
        label_tr: "scatter",
        type: "float",
        default: 0.85,
        keyframeable: true,
        min: 0,
        max: 1.5
      },
      {
        name: "diagonal",
        label_tr: "diagonal",
        type: "float",
        default: 0.9,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "prism",
        label_tr: "prism",
        type: "float",
        default: 0.65,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "glow",
        label_tr: "glow",
        type: "float",
        default: 0.75,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Shockwave.glsl",
      commit: "938f483",
      author: "Gilad Levi, github @Giladx"
    },
    attribution_required: false,
    preview_url: "previews/Shockwave.png",
    file_url: "shaders/sksl/Shockwave.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "d58cbdad8f536df9",
    version: "1.0.0"
  },
  {
    id: "glt_shore_wash",
    name_tr: "Shore Wash Ge\xE7i\u015Fi",
    description_tr: "Shore Wash Ge\xE7i\u015Fi: dalga, ge\xE7i\u015F, su temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "water",
      "foam",
      "beach",
      "liquid",
      "directional",
      "reveal"
    ],
    keywords_tr: [
      "dalga",
      "ge\xE7i\u015F",
      "su"
    ],
    keywords_en: [
      "beach",
      "directional",
      "foam",
      "gl-transition",
      "liquid",
      "reveal",
      "transition",
      "water"
    ],
    moods: [
      "do\u011Fal",
      "sakin"
    ],
    purposes: [
      "atmosfer"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/ShoreWash.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "direction",
        label_tr: "direction",
        type: "vec2",
        default: [
          0,
          1
        ],
        keyframeable: true
      },
      {
        name: "foam",
        label_tr: "foam",
        type: "float",
        default: 0.7,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "refraction",
        label_tr: "refraction",
        type: "float",
        default: 0.02,
        keyframeable: true,
        min: 0,
        max: 0.05
      },
      {
        name: "water",
        label_tr: "water",
        type: "vec4",
        default: [
          0.1,
          0.6,
          0.62,
          0.4
        ],
        keyframeable: true,
        min: 0,
        max: 0.05
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/ShoreWash.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/ShoreWash.png",
    file_url: "shaders/sksl/ShoreWash.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "366378e146d8d30d",
    version: "1.0.0"
  },
  {
    id: "glt_shred",
    name_tr: "Shred Ge\xE7i\u015Fi",
    description_tr: "Shred Ge\xE7i\u015Fi: ge\xE7i\u015F, ka\u011F\u0131t, \u015Ferit temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "slices",
      "stripes",
      "vertical",
      "shadow"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "ka\u011F\u0131t",
      "\u015Ferit"
    ],
    keywords_en: [
      "gl-transition",
      "shadow",
      "slices",
      "stripes",
      "transition",
      "vertical"
    ],
    moods: [
      "enerjik",
      "nostaljik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Shred.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "strips",
        label_tr: "strips",
        type: "int",
        default: 20,
        keyframeable: true,
        min: 4,
        max: 60
      },
      {
        name: "stagger",
        label_tr: "stagger",
        type: "float",
        default: 0.4,
        keyframeable: true,
        min: 0,
        max: 0.8
      },
      {
        name: "tilt",
        label_tr: "tilt",
        type: "float",
        default: 0.1,
        keyframeable: true,
        min: 0,
        max: 0.3
      },
      {
        name: "shadow",
        label_tr: "shadow",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Shred.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Shred.png",
    file_url: "shaders/sksl/Shred.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "a753b1c0218d1fad",
    version: "1.0.0"
  },
  {
    id: "glt_shutter_wipe",
    name_tr: "Deklan\u015F\xF6r Silme Ge\xE7i\u015Fi",
    description_tr: "Deklan\u015F\xF6r Silme Ge\xE7i\u015Fi: deklan\u015F\xF6r, ge\xE7i\u015F, silme temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "camera",
      "shutter",
      "wipe",
      "metal"
    ],
    keywords_tr: [
      "deklan\u015F\xF6r",
      "ge\xE7i\u015F",
      "silme"
    ],
    keywords_en: [
      "camera",
      "gl-transition",
      "metal",
      "shutter",
      "transition",
      "wipe"
    ],
    moods: [
      "enerjik",
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/ShutterWipe.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "blades",
        label_tr: "blades",
        type: "int",
        default: 5,
        keyframeable: true,
        min: 3,
        max: 10
      },
      {
        name: "tilt",
        label_tr: "tilt",
        type: "float",
        default: 0.06,
        keyframeable: true,
        min: 0,
        max: 0.2
      },
      {
        name: "gate",
        label_tr: "gate",
        type: "float",
        default: 0.035,
        keyframeable: true,
        min: 0,
        max: 0.08
      },
      {
        name: "color",
        label_tr: "color",
        type: "vec4",
        default: [
          0.09,
          0.09,
          0.1,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 0.08
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/ShutterWipe.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/ShutterWipe.png",
    file_url: "shaders/sksl/ShutterWipe.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "0d2027211a87c1fd",
    version: "1.0.0"
  },
  {
    id: "glt_sketch_dissolve",
    name_tr: "Sketch Erime Ge\xE7i\u015Fi",
    description_tr: "Sketch Erime Ge\xE7i\u015Fi: erime, ge\xE7i\u015F, ka\u011F\u0131t temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "pencil",
      "drawing",
      "sketch",
      "edges",
      "dissolve"
    ],
    keywords_tr: [
      "erime",
      "ge\xE7i\u015F",
      "ka\u011F\u0131t"
    ],
    keywords_en: [
      "dissolve",
      "drawing",
      "edges",
      "gl-transition",
      "pencil",
      "sketch",
      "transition"
    ],
    moods: [
      "nostaljik",
      "sakin"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/SketchDissolve.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "lineWidth",
        label_tr: "lineWidth",
        type: "float",
        default: 1.5,
        keyframeable: true,
        min: 0.5,
        max: 4
      },
      {
        name: "edges",
        label_tr: "edges",
        type: "float",
        default: 1,
        keyframeable: true,
        min: 0,
        max: 2
      },
      {
        name: "hatching",
        label_tr: "hatching",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "paper",
        label_tr: "paper",
        type: "vec4",
        default: [
          0.96,
          0.94,
          0.89,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "ink",
        label_tr: "ink",
        type: "vec4",
        default: [
          0.16,
          0.16,
          0.2,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/SketchDissolve.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/SketchDissolve.png",
    file_url: "shaders/sksl/SketchDissolve.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "ddf9ca04b222f50a",
    version: "1.0.0"
  },
  {
    id: "glt_ski_tracks",
    name_tr: "Ski Tracks Ge\xE7i\u015Fi",
    description_tr: "Ski Tracks Ge\xE7i\u015Fi: ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "snow",
      "sport",
      "organic",
      "reveal"
    ],
    keywords_tr: [
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "gl-transition",
      "organic",
      "reveal",
      "snow",
      "sport",
      "transition"
    ],
    moods: [
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/SkiTracks.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "spacing",
        label_tr: "spacing",
        type: "float",
        default: 0.26,
        keyframeable: true,
        min: 0.12,
        max: 0.4
      },
      {
        name: "powder",
        label_tr: "powder",
        type: "float",
        default: 0.8,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "snow",
        label_tr: "snow",
        type: "vec4",
        default: [
          0.96,
          0.97,
          1,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "shade",
        label_tr: "shade",
        type: "vec4",
        default: [
          0.55,
          0.64,
          0.82,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/SkiTracks.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/SkiTracks.png",
    file_url: "shaders/sksl/SkiTracks.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "9880718ae4a2ca69",
    version: "1.0.0"
  },
  {
    id: "glt_slash_split",
    name_tr: "Slash B\xF6l\xFCnme Ge\xE7i\u015Fi",
    description_tr: "Slash B\xF6l\xFCnme Ge\xE7i\u015Fi: b\xF6l\xFCnme, ge\xE7i\u015F, kayd\u0131rma, parlama temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "split",
      "slide",
      "flash",
      "shadow"
    ],
    keywords_tr: [
      "b\xF6l\xFCnme",
      "ge\xE7i\u015F",
      "kayd\u0131rma",
      "parlama"
    ],
    keywords_en: [
      "flash",
      "gl-transition",
      "shadow",
      "slide",
      "split",
      "transition"
    ],
    moods: [
      "enerjik",
      "futuristik"
    ],
    purposes: [
      "ge\xE7i\u015F",
      "giri\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/SlashSplit.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "angle",
        label_tr: "angle",
        type: "float",
        default: 25,
        keyframeable: true,
        min: -75,
        max: 75
      },
      {
        name: "separation",
        label_tr: "separation",
        type: "float",
        default: 0.06,
        keyframeable: true,
        min: 0,
        max: 0.3
      },
      {
        name: "flash",
        label_tr: "flash",
        type: "vec4",
        default: [
          1,
          0.96,
          0.88,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 0.3
      },
      {
        name: "shadow",
        label_tr: "shadow",
        type: "vec4",
        default: [
          0,
          0,
          0,
          0.45
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/SlashSplit.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/SlashSplit.png",
    file_url: "shaders/sksl/SlashSplit.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "efb4c6db18134715",
    version: "1.0.0"
  },
  {
    id: "glt_slide_projector",
    name_tr: "Kayd\u0131rma Projector Ge\xE7i\u015Fi",
    description_tr: "Kayd\u0131rma Projector Ge\xE7i\u015Fi: ge\xE7i\u015F, kayd\u0131rma temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "retro",
      "projector",
      "slide",
      "vertical",
      "bounce",
      "focus",
      "flicker"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "kayd\u0131rma"
    ],
    keywords_en: [
      "bounce",
      "flicker",
      "focus",
      "gl-transition",
      "projector",
      "retro",
      "slide",
      "transition",
      "vertical"
    ],
    moods: [
      "enerjik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/SlideProjector.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "bounce",
        label_tr: "bounce",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "defocus",
        label_tr: "defocus",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "flicker",
        label_tr: "flicker",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "lampColor",
        label_tr: "lampColor",
        type: "vec4",
        default: [
          1,
          0.95,
          0.84,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/SlideProjector.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/SlideProjector.png",
    file_url: "shaders/sksl/SlideProjector.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "23ef62ad539e9021",
    version: "1.0.0"
  },
  {
    id: "glt_sliding_grid",
    name_tr: "Sliding Grid Ge\xE7i\u015Fi",
    description_tr: "Sliding Grid Ge\xE7i\u015Fi: ge\xE7i\u015F, kayd\u0131rma temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "grid",
      "lines",
      "panels",
      "flat",
      "palette",
      "abstract",
      "painting"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "kayd\u0131rma"
    ],
    keywords_en: [
      "abstract",
      "flat",
      "gl-transition",
      "grid",
      "lines",
      "painting",
      "palette",
      "panels",
      "transition"
    ],
    moods: [
      "enerjik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/SlidingGrid.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "thickness",
        label_tr: "thickness",
        type: "float",
        default: 0.016,
        keyframeable: true,
        min: 0,
        max: 0.04
      },
      {
        name: "lineColor",
        label_tr: "lineColor",
        type: "vec4",
        default: [
          0.04,
          0.04,
          0.04,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 0.04
      },
      {
        name: "shift",
        label_tr: "shift",
        type: "float",
        default: 0.7,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "vivid",
        label_tr: "vivid",
        type: "float",
        default: 0.8,
        keyframeable: true,
        min: 0,
        max: 2
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/SlidingGrid.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/SlidingGrid.png",
    file_url: "shaders/sksl/SlidingGrid.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "47e19c3129368277",
    version: "1.0.0"
  },
  {
    id: "glt_slit_stretch",
    name_tr: "Slit Stretch Ge\xE7i\u015Fi",
    description_tr: "Slit Stretch Ge\xE7i\u015Fi: 3 boyut, ge\xE7i\u015F, ka\u011F\u0131t temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "paper",
      "stretch",
      "pattern",
      "3d",
      "shadow"
    ],
    keywords_tr: [
      "3 boyut",
      "ge\xE7i\u015F",
      "ka\u011F\u0131t"
    ],
    keywords_en: [
      "3d",
      "gl-transition",
      "paper",
      "pattern",
      "shadow",
      "stretch",
      "transition"
    ],
    moods: [
      "nostaljik",
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/SlitStretch.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "size",
        label_tr: "size",
        type: "float",
        default: 0.16,
        keyframeable: true,
        min: 0.05,
        max: 0.4
      },
      {
        name: "stretch",
        label_tr: "stretch",
        type: "float",
        default: 1.6,
        keyframeable: true,
        min: 0,
        max: 3
      },
      {
        name: "shading",
        label_tr: "shading",
        type: "float",
        default: 0.7,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "neck",
        label_tr: "neck",
        type: "float",
        default: 0.8,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "horizontal",
        label_tr: "horizontal",
        type: "bool",
        default: false,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/SlitStretch.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/SlitStretch.png",
    file_url: "shaders/sksl/SlitStretch.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "2efaabb758ab865e",
    version: "1.0.0"
  },
  {
    id: "glt_slot_reels",
    name_tr: "Slot Reels Ge\xE7i\u015Fi",
    description_tr: "Slot Reels Ge\xE7i\u015Fi: 3 boyut, bulan\u0131kl\u0131k, d\xF6nme, ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "3d",
      "spin",
      "stripes",
      "motion-blur"
    ],
    keywords_tr: [
      "3 boyut",
      "bulan\u0131kl\u0131k",
      "d\xF6nme",
      "ge\xE7i\u015F",
      "\u015Ferit"
    ],
    keywords_en: [
      "3d",
      "gl-transition",
      "motion-blur",
      "spin",
      "stripes",
      "transition"
    ],
    moods: [
      "enerjik",
      "sakin",
      "sinematik"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/SlotReels.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "reels",
        label_tr: "reels",
        type: "int",
        default: 5,
        keyframeable: true,
        min: 1,
        max: 16
      },
      {
        name: "blur",
        label_tr: "blur",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "stagger",
        label_tr: "stagger",
        type: "float",
        default: 0.45,
        keyframeable: true,
        min: 0,
        max: 0.9
      },
      {
        name: "bounce",
        label_tr: "bounce",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "separator",
        label_tr: "separator",
        type: "vec4",
        default: [
          0.04,
          0.04,
          0.05,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/SlotReels.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/SlotReels.png",
    file_url: "shaders/sksl/SlotReels.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "82b4dd9eaa755c46",
    version: "1.0.0"
  },
  {
    id: "glt_smoke_dissolve",
    name_tr: "Smoke Erime Ge\xE7i\u015Fi",
    description_tr: "Smoke Erime Ge\xE7i\u015Fi: ge\xE7i\u015F, g\xFCr\xFClt\xFC temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "smoke",
      "fog",
      "organic",
      "noise",
      "cover"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "g\xFCr\xFClt\xFC"
    ],
    keywords_en: [
      "cover",
      "fog",
      "gl-transition",
      "noise",
      "organic",
      "smoke",
      "transition"
    ],
    moods: [
      "retro"
    ],
    purposes: [
      "atmosfer"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/SmokeDissolve.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "direction",
        label_tr: "direction",
        type: "vec2",
        default: [
          0.5,
          0.1
        ],
        keyframeable: true
      },
      {
        name: "scale",
        label_tr: "scale",
        type: "float",
        default: 2.5,
        keyframeable: true,
        min: 1,
        max: 8
      },
      {
        name: "spread",
        label_tr: "spread",
        type: "float",
        default: 0.4,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "softness",
        label_tr: "softness",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0.05,
        max: 1
      },
      {
        name: "color",
        label_tr: "color",
        type: "vec4",
        default: [
          0.86,
          0.86,
          0.88,
          1
        ],
        keyframeable: true,
        min: 0.05,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/SmokeDissolve.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/SmokeDissolve.png",
    file_url: "shaders/sksl/SmokeDissolve.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "abe023ca603a25ae",
    version: "1.0.0"
  },
  {
    id: "glt_snapshot",
    name_tr: "Snapshot Ge\xE7i\u015Fi",
    description_tr: "Snapshot Ge\xE7i\u015Fi: d\xF6nd\xFCrme, ge\xE7i\u015F, parlama temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "photo",
      "flash",
      "scale",
      "rotate",
      "fall",
      "shadow"
    ],
    keywords_tr: [
      "d\xF6nd\xFCrme",
      "ge\xE7i\u015F",
      "parlama"
    ],
    keywords_en: [
      "fall",
      "flash",
      "gl-transition",
      "photo",
      "rotate",
      "scale",
      "shadow",
      "transition"
    ],
    moods: [
      "enerjik"
    ],
    purposes: [
      "ge\xE7i\u015F",
      "giri\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Snapshot.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "tilt",
        label_tr: "tilt",
        type: "float",
        default: 0.35,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "border",
        label_tr: "border",
        type: "float",
        default: 0.04,
        keyframeable: true,
        min: 0,
        max: 0.15
      },
      {
        name: "flash",
        label_tr: "flash",
        type: "float",
        default: 0.85,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "shadow",
        label_tr: "shadow",
        type: "float",
        default: 0.45,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "borderColor",
        label_tr: "borderColor",
        type: "vec4",
        default: [
          0.96,
          0.94,
          0.89,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Snapshot.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Snapshot.png",
    file_url: "shaders/sksl/Snapshot.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "71ccd4d3ff5c6834",
    version: "1.0.0"
  },
  {
    id: "glt_source_sink",
    name_tr: "Source Sink Ge\xE7i\u015Fi",
    description_tr: "Source Sink Ge\xE7i\u015Fi: b\xFCk\xFClme, ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "conformal",
      "flow",
      "warp",
      "bubble",
      "mobius"
    ],
    keywords_tr: [
      "b\xFCk\xFClme",
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "bubble",
      "conformal",
      "flow",
      "gl-transition",
      "mobius",
      "transition",
      "warp"
    ],
    moods: [
      "futuristik"
    ],
    purposes: [
      "atmosfer"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/SourceSink.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "source",
        label_tr: "source",
        type: "vec2",
        default: [
          0.1,
          0.5
        ],
        keyframeable: true
      },
      {
        name: "sink",
        label_tr: "sink",
        type: "vec2",
        default: [
          0.9,
          0.5
        ],
        keyframeable: true
      },
      {
        name: "flow",
        label_tr: "flow",
        type: "float",
        default: 1.4,
        keyframeable: true,
        min: 0.5,
        max: 4
      },
      {
        name: "swirl",
        label_tr: "swirl",
        type: "float",
        default: 0,
        keyframeable: true,
        min: -2.5,
        max: 2.5
      },
      {
        name: "shading",
        label_tr: "shading",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/SourceSink.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/SourceSink.png",
    file_url: "shaders/sksl/SourceSink.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "e239ce65cefcd275",
    version: "1.0.0"
  },
  {
    id: "glt_spark_curtain",
    name_tr: "Spark Perde Ge\xE7i\u015Fi",
    description_tr: "Spark Perde Ge\xE7i\u015Fi: ge\xE7i\u015F, perde, \u0131\u015F\u0131k temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "fireworks",
      "festival",
      "celebration",
      "sparks",
      "light",
      "reveal"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "perde",
      "\u0131\u015F\u0131k"
    ],
    keywords_en: [
      "celebration",
      "festival",
      "fireworks",
      "gl-transition",
      "light",
      "reveal",
      "sparks",
      "transition"
    ],
    moods: [
      "dramatik",
      "parlak"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/SparkCurtain.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "density",
        label_tr: "density",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "streak",
        label_tr: "streak",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "hotColor",
        label_tr: "hotColor",
        type: "vec4",
        default: [
          1,
          0.9,
          0.62,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "coolColor",
        label_tr: "coolColor",
        type: "vec4",
        default: [
          1,
          0.42,
          0.08,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/SparkCurtain.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/SparkCurtain.png",
    file_url: "shaders/sksl/SparkCurtain.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "9c37b7ececf03e40",
    version: "1.0.0"
  },
  {
    id: "glt_spectral_trails",
    name_tr: "Spectral Trails Ge\xE7i\u015Fi",
    description_tr: "Spectral Trails Ge\xE7i\u015Fi: bulan\u0131kl\u0131k, d\xF6nd\xFCrme, ge\xE7i\u015F, renk ayr\u0131m\u0131 temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "rotate",
      "zoom",
      "rainbow",
      "chromatic",
      "motion-blur"
    ],
    keywords_tr: [
      "bulan\u0131kl\u0131k",
      "d\xF6nd\xFCrme",
      "ge\xE7i\u015F",
      "renk ayr\u0131m\u0131",
      "yak\u0131nla\u015Fma",
      "\u0131\u015F\u0131k"
    ],
    keywords_en: [
      "chromatic",
      "gl-transition",
      "motion-blur",
      "rainbow",
      "rotate",
      "transition",
      "zoom"
    ],
    moods: [
      "enerjik",
      "parlak",
      "retro"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F",
      "odak"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/SpectralTrails.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "lag",
        label_tr: "lag",
        type: "float",
        default: 0.38,
        keyframeable: true,
        min: 0.1,
        max: 0.6
      },
      {
        name: "turn",
        label_tr: "turn",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: -1,
        max: 1
      },
      {
        name: "zoom",
        label_tr: "zoom",
        type: "float",
        default: 1.5,
        keyframeable: true,
        min: 1,
        max: 3
      },
      {
        name: "vividness",
        label_tr: "vividness",
        type: "float",
        default: 0.7,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/SpectralTrails.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/SpectralTrails.png",
    file_url: "shaders/sksl/SpectralTrails.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "79cfd412fd44501f",
    version: "1.0.0"
  },
  {
    id: "glt_speed_lines",
    name_tr: "Speed Lines Ge\xE7i\u015Fi",
    description_tr: "Speed Lines Ge\xE7i\u015Fi: dairesel, ge\xE7i\u015F, yak\u0131nla\u015Fma temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "comic",
      "lines",
      "radial",
      "zoom",
      "stylized"
    ],
    keywords_tr: [
      "dairesel",
      "ge\xE7i\u015F",
      "yak\u0131nla\u015Fma"
    ],
    keywords_en: [
      "comic",
      "gl-transition",
      "lines",
      "radial",
      "stylized",
      "transition",
      "zoom"
    ],
    moods: [
      "enerjik"
    ],
    purposes: [
      "ge\xE7i\u015F",
      "odak"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/SpeedLines.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "center",
        label_tr: "center",
        type: "vec2",
        default: [
          0.5,
          0.5
        ],
        keyframeable: true
      },
      {
        name: "lineColor",
        label_tr: "lineColor",
        type: "vec4",
        default: [
          1,
          1,
          1,
          1
        ],
        keyframeable: true
      },
      {
        name: "density",
        label_tr: "density",
        type: "float",
        default: 110,
        keyframeable: true,
        min: 30,
        max: 240
      },
      {
        name: "focus",
        label_tr: "focus",
        type: "float",
        default: 0.35,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "zoom",
        label_tr: "zoom",
        type: "float",
        default: 0.12,
        keyframeable: true,
        min: 0,
        max: 0.5
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/SpeedLines.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/SpeedLines.png",
    file_url: "shaders/sksl/SpeedLines.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "09a1991a112bb754",
    version: "1.0.0"
  },
  {
    id: "glt_sphere",
    name_tr: "Sphere Ge\xE7i\u015Fi",
    description_tr: "Sphere Ge\xE7i\u015Fi: 3 boyut, ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "3d",
      "sphere",
      "roll",
      "wrap",
      "shape"
    ],
    keywords_tr: [
      "3 boyut",
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "3d",
      "gl-transition",
      "roll",
      "shape",
      "sphere",
      "transition",
      "wrap"
    ],
    moods: [
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Sphere.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "direction",
        label_tr: "direction",
        type: "vec2",
        default: [
          1,
          0
        ],
        keyframeable: true
      },
      {
        name: "size",
        label_tr: "size",
        type: "float",
        default: 0.3,
        keyframeable: true,
        min: 0.1,
        max: 0.5
      },
      {
        name: "shading",
        label_tr: "shading",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "shadow",
        label_tr: "shadow",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Sphere.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Sphere.png",
    file_url: "shaders/sksl/Sphere.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "80103b2ffe9231ea",
    version: "1.0.0"
  },
  {
    id: "glt_spiral_block_wipe",
    name_tr: "Spiral Block Silme Ge\xE7i\u015Fi",
    description_tr: "Spiral Block Silme Ge\xE7i\u015Fi: ge\xE7i\u015F, silme temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "wipe",
      "grid",
      "blocks",
      "spiral"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "silme"
    ],
    keywords_en: [
      "blocks",
      "gl-transition",
      "grid",
      "spiral",
      "transition",
      "wipe"
    ],
    moods: [
      "enerjik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/SpiralBlockWipe.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "grid",
        label_tr: "grid",
        type: "float",
        default: [
          8,
          6
        ],
        keyframeable: true
      },
      {
        name: "inward",
        label_tr: "inward",
        type: "bool",
        default: true,
        keyframeable: true
      },
      {
        name: "clockwise",
        label_tr: "clockwise",
        type: "bool",
        default: true,
        keyframeable: true
      },
      {
        name: "smoothness",
        label_tr: "smoothness",
        type: "float",
        default: 0.05,
        keyframeable: true,
        min: 0,
        max: 0.5
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/SpiralBlockWipe.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/SpiralBlockWipe.png",
    file_url: "shaders/sksl/SpiralBlockWipe.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "06656bbfd93f1eb0",
    version: "1.0.0"
  },
  {
    id: "glt_spiral_lines",
    name_tr: "Spiral Lines Ge\xE7i\u015Fi",
    description_tr: "Spiral Lines Ge\xE7i\u015Fi: ge\xE7i\u015F, ka\u011F\u0131t temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "spiral",
      "line-art",
      "graphic",
      "stylized",
      "math"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "ka\u011F\u0131t"
    ],
    keywords_en: [
      "gl-transition",
      "graphic",
      "line-art",
      "math",
      "spiral",
      "stylized",
      "transition"
    ],
    moods: [
      "nostaljik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/SpiralLines.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "strokes",
        label_tr: "strokes",
        type: "float",
        default: 44,
        keyframeable: true,
        min: 15,
        max: 80
      },
      {
        name: "winding",
        label_tr: "winding",
        type: "float",
        default: 4,
        keyframeable: true,
        min: 0,
        max: 8
      },
      {
        name: "ink",
        label_tr: "ink",
        type: "vec4",
        default: [
          0.09,
          0.1,
          0.17,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 8
      },
      {
        name: "paper",
        label_tr: "paper",
        type: "vec4",
        default: [
          0.96,
          0.94,
          0.89,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/SpiralLines.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/SpiralLines.png",
    file_url: "shaders/sksl/SpiralLines.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "6290e15024295ee9",
    version: "1.0.0"
  },
  {
    id: "glt_spiral_wipe",
    name_tr: "Spiral Silme Ge\xE7i\u015Fi",
    description_tr: "Spiral Silme Ge\xE7i\u015Fi: dairesel, ge\xE7i\u015F, silme temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "shape",
      "wipe",
      "radial"
    ],
    keywords_tr: [
      "dairesel",
      "ge\xE7i\u015F",
      "silme"
    ],
    keywords_en: [
      "gl-transition",
      "radial",
      "shape",
      "transition",
      "wipe"
    ],
    moods: [
      "enerjik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/SpiralWipe.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "turns",
        label_tr: "turns",
        type: "float",
        default: 3,
        keyframeable: true,
        min: 2,
        max: 8
      },
      {
        name: "smoothness",
        label_tr: "smoothness",
        type: "float",
        default: 0.05,
        keyframeable: true,
        min: 0,
        max: 0.5
      },
      {
        name: "clockwise",
        label_tr: "clockwise",
        type: "bool",
        default: true,
        keyframeable: true,
        min: 0,
        max: 0.5
      },
      {
        name: "center",
        label_tr: "center",
        type: "vec2",
        default: [
          0.5,
          0.5
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/SpiralWipe.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/SpiralWipe.png",
    file_url: "shaders/sksl/SpiralWipe.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "ae42e8ade7047387",
    version: "1.0.0"
  },
  {
    id: "glt_splatter_wipe",
    name_tr: "Splatter Silme Ge\xE7i\u015Fi",
    description_tr: "Splatter Silme Ge\xE7i\u015Fi: ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 6 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "paint",
      "splash",
      "organic",
      "reveal"
    ],
    keywords_tr: [
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "gl-transition",
      "organic",
      "paint",
      "reveal",
      "splash",
      "transition"
    ],
    moods: [
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/SplatterWipe.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "splats",
        label_tr: "splats",
        type: "float",
        default: 4,
        keyframeable: true,
        min: 2,
        max: 10
      },
      {
        name: "spikiness",
        label_tr: "spikiness",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "droplets",
        label_tr: "droplets",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "drips",
        label_tr: "drips",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "rim",
        label_tr: "rim",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "seed",
        label_tr: "seed",
        type: "float",
        default: 3,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "heavy",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/SplatterWipe.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/SplatterWipe.png",
    file_url: "shaders/sksl/SplatterWipe.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "d6773ccda965cd86",
    version: "1.0.0"
  },
  {
    id: "glt_split_flap",
    name_tr: "B\xF6l\xFCnme Flap Ge\xE7i\u015Fi",
    description_tr: "B\xF6l\xFCnme Flap Ge\xE7i\u015Fi: 3 boyut, b\xF6l\xFCnme, ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 8 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "3d",
      "flip",
      "grid"
    ],
    keywords_tr: [
      "3 boyut",
      "b\xF6l\xFCnme",
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "3d",
      "flip",
      "gl-transition",
      "grid",
      "transition"
    ],
    moods: [
      "futuristik",
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/SplitFlap.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "size",
        label_tr: "size",
        type: "float",
        default: [
          8,
          6
        ],
        keyframeable: true
      },
      {
        name: "stagger",
        label_tr: "stagger",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 0.9
      },
      {
        name: "randomness",
        label_tr: "randomness",
        type: "float",
        default: 0.3,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "flaps",
        label_tr: "flaps",
        type: "int",
        default: 1,
        keyframeable: true,
        min: 1,
        max: 4
      },
      {
        name: "gap",
        label_tr: "gap",
        type: "float",
        default: 4e-3,
        keyframeable: true,
        min: 0,
        max: 0.05
      },
      {
        name: "perspective",
        label_tr: "perspective",
        type: "float",
        default: 0.35,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "shading",
        label_tr: "shading",
        type: "float",
        default: 0.4,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "background",
        label_tr: "background",
        type: "vec4",
        default: [
          0,
          0,
          0,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/SplitFlap.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/SplitFlap.png",
    file_url: "shaders/sksl/SplitFlap.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "dbed6c4bafe7f5b7",
    version: "1.0.0"
  },
  {
    id: "glt_spotlight_wipe",
    name_tr: "Spotlight Silme Ge\xE7i\u015Fi",
    description_tr: "Spotlight Silme Ge\xE7i\u015Fi: ge\xE7i\u015F, \u0131\u015F\u0131k temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "light",
      "spotlight",
      "stage",
      "iris",
      "reveal"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "\u0131\u015F\u0131k"
    ],
    keywords_en: [
      "gl-transition",
      "iris",
      "light",
      "reveal",
      "spotlight",
      "stage",
      "transition"
    ],
    moods: [
      "parlak"
    ],
    purposes: [
      "atmosfer"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/SpotlightWipe.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "center",
        label_tr: "center",
        type: "vec2",
        default: [
          0.5,
          0.5
        ],
        keyframeable: true
      },
      {
        name: "size",
        label_tr: "size",
        type: "float",
        default: 0.3,
        keyframeable: true,
        min: 0.08,
        max: 0.45
      },
      {
        name: "darkness",
        label_tr: "darkness",
        type: "float",
        default: 0.85,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "warmth",
        label_tr: "warmth",
        type: "vec3",
        default: [
          1,
          0.93,
          0.8
        ],
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/SpotlightWipe.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/SpotlightWipe.png",
    file_url: "shaders/sksl/SpotlightWipe.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "24d08f6bda5aea2a",
    version: "1.0.0"
  },
  {
    id: "glt_star_trails",
    name_tr: "Star Trails Ge\xE7i\u015Fi",
    description_tr: "Star Trails Ge\xE7i\u015Fi: bulan\u0131kl\u0131k, d\xF6nd\xFCrme, ge\xE7i\u015F, \u0131\u015F\u0131k temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "rotate",
      "trails",
      "long-exposure",
      "light",
      "motion-blur",
      "sky"
    ],
    keywords_tr: [
      "bulan\u0131kl\u0131k",
      "d\xF6nd\xFCrme",
      "ge\xE7i\u015F",
      "\u0131\u015F\u0131k"
    ],
    keywords_en: [
      "gl-transition",
      "light",
      "long-exposure",
      "motion-blur",
      "rotate",
      "sky",
      "trails",
      "transition"
    ],
    moods: [
      "enerjik",
      "parlak",
      "sakin"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/StarTrails.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "turn",
        label_tr: "turn",
        type: "float",
        default: 1,
        keyframeable: true,
        min: -2,
        max: 2
      },
      {
        name: "density",
        label_tr: "density",
        type: "float",
        default: 1,
        keyframeable: true,
        min: 0.5,
        max: 2
      },
      {
        name: "glow",
        label_tr: "glow",
        type: "float",
        default: 1,
        keyframeable: true,
        min: 0,
        max: 2
      },
      {
        name: "pole",
        label_tr: "pole",
        type: "vec2",
        default: [
          0.5,
          0.58
        ],
        keyframeable: true,
        min: 0,
        max: 2
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/StarTrails.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/StarTrails.png",
    file_url: "shaders/sksl/StarTrails.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "d896018af11aeac6",
    version: "1.0.0"
  },
  {
    id: "glt_star_wipe",
    name_tr: "Star Silme Ge\xE7i\u015Fi",
    description_tr: "Star Silme Ge\xE7i\u015Fi: ge\xE7i\u015F, silme, y\u0131ld\u0131z temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "wipe",
      "shape",
      "star"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "silme",
      "y\u0131ld\u0131z"
    ],
    keywords_en: [
      "gl-transition",
      "shape",
      "star",
      "transition",
      "wipe"
    ],
    moods: [
      "enerjik",
      "parlak"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/StarWipe.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "border_thickness",
        label_tr: "border thickness",
        type: "float",
        default: 0.01,
        keyframeable: true
      },
      {
        name: "star_rotation",
        label_tr: "star rotation",
        type: "float",
        default: 0.75,
        keyframeable: true
      },
      {
        name: "border_color",
        label_tr: "border color",
        type: "vec4",
        default: [
          1,
          1,
          1,
          1
        ],
        keyframeable: true
      },
      {
        name: "star_center",
        label_tr: "star center",
        type: "vec2",
        default: [
          0.5,
          0.5
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/StarWipe.glsl",
      commit: "938f483",
      author: "Ben Lucas"
    },
    attribution_required: false,
    preview_url: "previews/StarWipe.png",
    file_url: "shaders/sksl/StarWipe.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "725d47a1c3b8fc6a",
    version: "1.0.0"
  },
  {
    id: "glt_sticky_split",
    name_tr: "Sticky B\xF6l\xFCnme Ge\xE7i\u015Fi",
    description_tr: "Sticky B\xF6l\xFCnme Ge\xE7i\u015Fi: b\xF6l\xFCnme, ge\xE7i\u015F, kayd\u0131rma temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "split",
      "sticky",
      "organic",
      "horizontal",
      "stretch"
    ],
    keywords_tr: [
      "b\xF6l\xFCnme",
      "ge\xE7i\u015F",
      "kayd\u0131rma"
    ],
    keywords_en: [
      "gl-transition",
      "horizontal",
      "organic",
      "split",
      "sticky",
      "stretch",
      "transition"
    ],
    moods: [
      "enerjik",
      "futuristik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/StickySplit.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "strings",
        label_tr: "strings",
        type: "float",
        default: 20,
        keyframeable: true,
        min: 4,
        max: 32
      },
      {
        name: "sag",
        label_tr: "sag",
        type: "float",
        default: 0.7,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "gloss",
        label_tr: "gloss",
        type: "float",
        default: 0.7,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "seed",
        label_tr: "seed",
        type: "float",
        default: 0,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/StickySplit.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/StickySplit.png",
    file_url: "shaders/sksl/StickySplit.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "5243b4377e7c4961",
    version: "1.0.0"
  },
  {
    id: "glt_stop_motion",
    name_tr: "Stop Motion Ge\xE7i\u015Fi",
    description_tr: "Stop Motion Ge\xE7i\u015Fi: ge\xE7i\u015F, kayd\u0131rma, ka\u011F\u0131t temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "stop-motion",
      "paper",
      "cutout",
      "slide",
      "shadow",
      "choppy"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "kayd\u0131rma",
      "ka\u011F\u0131t"
    ],
    keywords_en: [
      "choppy",
      "cutout",
      "gl-transition",
      "paper",
      "shadow",
      "slide",
      "stop-motion",
      "transition"
    ],
    moods: [
      "enerjik",
      "nostaljik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/StopMotion.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "steps",
        label_tr: "steps",
        type: "int",
        default: 12,
        keyframeable: true,
        min: 6,
        max: 30
      },
      {
        name: "jitter",
        label_tr: "jitter",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "shadow",
        label_tr: "shadow",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "backColor",
        label_tr: "backColor",
        type: "vec4",
        default: [
          0.8,
          0.71,
          0.56,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "rimColor",
        label_tr: "rimColor",
        type: "vec4",
        default: [
          0.97,
          0.96,
          0.93,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/StopMotion.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/StopMotion.png",
    file_url: "shaders/sksl/StopMotion.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "755afc6158cefb6e",
    version: "1.0.0"
  },
  {
    id: "glt_strip_datamosh_glitch",
    name_tr: "Strip Datamosh Bozulma Ge\xE7i\u015Fi",
    description_tr: "Strip Datamosh Bozulma Ge\xE7i\u015Fi: bozulma, ge\xE7i\u015F, g\xFCr\xFClt\xFC, renk ayr\u0131m\u0131 temal\u0131 ge\xE7i\u015F; 9 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "glitch",
      "datamosh",
      "chromatic"
    ],
    keywords_tr: [
      "bozulma",
      "ge\xE7i\u015F",
      "g\xFCr\xFClt\xFC",
      "renk ayr\u0131m\u0131"
    ],
    keywords_en: [
      "chromatic",
      "datamosh",
      "gl-transition",
      "glitch",
      "transition"
    ],
    moods: [
      "futuristik",
      "retro"
    ],
    purposes: [
      "atmosfer"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/StripDatamoshGlitch.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "strength",
        label_tr: "strength",
        type: "float",
        default: 1,
        keyframeable: true
      },
      {
        name: "horizontalBars",
        label_tr: "horizontalBars",
        type: "float",
        default: 42,
        keyframeable: true
      },
      {
        name: "verticalSlits",
        label_tr: "verticalSlits",
        type: "float",
        default: 18,
        keyframeable: true
      },
      {
        name: "tear",
        label_tr: "tear",
        type: "float",
        default: 0.18,
        keyframeable: true
      },
      {
        name: "chroma",
        label_tr: "chroma",
        type: "float",
        default: 0.032,
        keyframeable: true
      },
      {
        name: "residue",
        label_tr: "residue",
        type: "float",
        default: 0.62,
        keyframeable: true
      },
      {
        name: "noiseAmount",
        label_tr: "noiseAmount",
        type: "float",
        default: 0.16,
        keyframeable: true
      },
      {
        name: "scanAmount",
        label_tr: "scanAmount",
        type: "float",
        default: 0.13,
        keyframeable: true
      },
      {
        name: "flashAmount",
        label_tr: "flashAmount",
        type: "float",
        default: 0.2,
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/StripDatamoshGlitch.glsl",
      commit: "938f483",
      author: "bread"
    },
    attribution_required: false,
    preview_url: "previews/StripDatamoshGlitch.png",
    file_url: "shaders/sksl/StripDatamoshGlitch.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "eb1a943d688623e6",
    version: "1.0.0"
  },
  {
    id: "glt_strobe_toss",
    name_tr: "Strobe Toss Ge\xE7i\u015Fi",
    description_tr: "Strobe Toss Ge\xE7i\u015Fi: ge\xE7i\u015F, parlama temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "strobe",
      "multiple-exposure",
      "card",
      "toss"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "parlama"
    ],
    keywords_en: [
      "card",
      "gl-transition",
      "multiple-exposure",
      "strobe",
      "toss",
      "transition"
    ],
    moods: [
      "enerjik"
    ],
    purposes: [
      "giri\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/StrobeToss.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "flashes",
        label_tr: "flashes",
        type: "int",
        default: 7,
        keyframeable: true,
        min: 2,
        max: 10
      },
      {
        name: "pop",
        label_tr: "pop",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "dim",
        label_tr: "dim",
        type: "float",
        default: 0.35,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "border",
        label_tr: "border",
        type: "vec4",
        default: [
          0.96,
          0.95,
          0.92,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/StrobeToss.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/StrobeToss.png",
    file_url: "shaders/sksl/StrobeToss.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "8193bb0e2e82b843",
    version: "1.0.0"
  },
  {
    id: "glt_swim",
    name_tr: "Swim Ge\xE7i\u015Fi",
    description_tr: "Swim Ge\xE7i\u015Fi: dalga, ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "organic",
      "swim",
      "wave",
      "bend",
      "directional",
      "shadow"
    ],
    keywords_tr: [
      "dalga",
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "bend",
      "directional",
      "gl-transition",
      "organic",
      "shadow",
      "swim",
      "transition",
      "wave"
    ],
    moods: [
      "sakin"
    ],
    purposes: [
      "atmosfer"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Swim.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "swing",
        label_tr: "swing",
        type: "float",
        default: 0.12,
        keyframeable: true,
        min: 0,
        max: 0.25
      },
      {
        name: "beats",
        label_tr: "beats",
        type: "float",
        default: 2.5,
        keyframeable: true,
        min: 1,
        max: 4
      },
      {
        name: "taper",
        label_tr: "taper",
        type: "float",
        default: 0.65,
        keyframeable: true,
        min: 0,
        max: 0.9
      },
      {
        name: "shading",
        label_tr: "shading",
        type: "float",
        default: 0.7,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Swim.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Swim.png",
    file_url: "shaders/sksl/Swim.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "e04faf862a57c91d",
    version: "1.0.0"
  },
  {
    id: "glt_tile_blast",
    name_tr: "Tile Blast Ge\xE7i\u015Fi",
    description_tr: "Tile Blast Ge\xE7i\u015Fi: 3 boyut, ge\xE7i\u015F, karo temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "3d",
      "tiles",
      "explode",
      "fragments"
    ],
    keywords_tr: [
      "3 boyut",
      "ge\xE7i\u015F",
      "karo"
    ],
    keywords_en: [
      "3d",
      "explode",
      "fragments",
      "gl-transition",
      "tiles",
      "transition"
    ],
    moods: [
      "retro",
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/TileBlast.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "rows",
        label_tr: "rows",
        type: "int",
        default: 6,
        keyframeable: true,
        min: 3,
        max: 12
      },
      {
        name: "center",
        label_tr: "center",
        type: "vec2",
        default: [
          0.5,
          0.5
        ],
        keyframeable: true,
        min: 3,
        max: 12
      },
      {
        name: "spin",
        label_tr: "spin",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "shading",
        label_tr: "shading",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "heavy",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/TileBlast.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/TileBlast.png",
    file_url: "shaders/sksl/TileBlast.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "a593e862f4ad64b3",
    version: "1.0.0"
  },
  {
    id: "glt_tile_conveyor",
    name_tr: "Tile Conveyor Ge\xE7i\u015Fi",
    description_tr: "Tile Conveyor Ge\xE7i\u015Fi: ge\xE7i\u015F, karo, kayd\u0131rma, r\xFCzg\xE2r temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "grid",
      "tiles",
      "geometric",
      "slide"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "karo",
      "kayd\u0131rma",
      "r\xFCzg\xE2r"
    ],
    keywords_en: [
      "geometric",
      "gl-transition",
      "grid",
      "slide",
      "tiles",
      "transition"
    ],
    moods: [
      "do\u011Fal",
      "enerjik",
      "retro"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/TileConveyor.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "order",
        label_tr: "order",
        type: "int",
        default: 2,
        keyframeable: true,
        min: 1,
        max: 3
      },
      {
        name: "gap",
        label_tr: "gap",
        type: "float",
        default: 0.26,
        keyframeable: true,
        min: 0.05,
        max: 0.4
      },
      {
        name: "shading",
        label_tr: "shading",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "tray",
        label_tr: "tray",
        type: "vec4",
        default: [
          0.11,
          0.11,
          0.13,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "track",
        label_tr: "track",
        type: "vec4",
        default: [
          0.62,
          0.6,
          0.55,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/TileConveyor.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/TileConveyor.png",
    file_url: "shaders/sksl/TileConveyor.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "66ce8d3b1a8acc47",
    version: "1.0.0"
  },
  {
    id: "glt_tile_rings",
    name_tr: "Tile Rings Ge\xE7i\u015Fi",
    description_tr: "Tile Rings Ge\xE7i\u015Fi: dalgalanma, d\xF6nd\xFCrme, ge\xE7i\u015F, karo temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "tiles",
      "rings",
      "rotate",
      "flip",
      "puzzle",
      "mechanical"
    ],
    keywords_tr: [
      "dalgalanma",
      "d\xF6nd\xFCrme",
      "ge\xE7i\u015F",
      "karo"
    ],
    keywords_en: [
      "flip",
      "gl-transition",
      "mechanical",
      "puzzle",
      "rings",
      "rotate",
      "tiles",
      "transition"
    ],
    moods: [
      "enerjik",
      "retro",
      "sakin"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/TileRings.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "rings",
        label_tr: "rings",
        type: "int",
        default: 3,
        keyframeable: true,
        min: 2,
        max: 4
      },
      {
        name: "stagger",
        label_tr: "stagger",
        type: "float",
        default: 0.15,
        keyframeable: true,
        min: 0,
        max: 0.4
      },
      {
        name: "shadow",
        label_tr: "shadow",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "backColor",
        label_tr: "backColor",
        type: "vec4",
        default: [
          0.1,
          0.1,
          0.11,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/TileRings.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/TileRings.png",
    file_url: "shaders/sksl/TileRings.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "c74b67ce781b485c",
    version: "1.0.0"
  },
  {
    id: "glt_tile_shuffle",
    name_tr: "Tile Shuffle Ge\xE7i\u015Fi",
    description_tr: "Tile Shuffle Ge\xE7i\u015Fi: ge\xE7i\u015F, karo, kayd\u0131rma temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "tiles",
      "grid",
      "shuffle",
      "swap",
      "slide",
      "puzzle",
      "shadow"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "karo",
      "kayd\u0131rma"
    ],
    keywords_en: [
      "gl-transition",
      "grid",
      "puzzle",
      "shadow",
      "shuffle",
      "slide",
      "swap",
      "tiles",
      "transition"
    ],
    moods: [
      "enerjik",
      "retro"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/TileShuffle.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "tiles",
        label_tr: "tiles",
        type: "int",
        default: 5,
        keyframeable: true,
        min: 2,
        max: 8
      },
      {
        name: "gap",
        label_tr: "gap",
        type: "float",
        default: 0.05,
        keyframeable: true,
        min: 0,
        max: 0.15
      },
      {
        name: "shadow",
        label_tr: "shadow",
        type: "float",
        default: 0.55,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "tray",
        label_tr: "tray",
        type: "vec4",
        default: [
          0.07,
          0.07,
          0.08,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "heavy",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/TileShuffle.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/TileShuffle.png",
    file_url: "shaders/sksl/TileShuffle.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "b742960aa43f7f6c",
    version: "1.0.0"
  },
  {
    id: "glt_tone_burst",
    name_tr: "Tone Burst Ge\xE7i\u015Fi",
    description_tr: "Tone Burst Ge\xE7i\u015Fi: ge\xE7i\u015F, karanl\u0131k, \u0131\u015F\u0131k temal\u0131 ge\xE7i\u015F; 7 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "color",
      "flat",
      "poster",
      "pop",
      "luminance",
      "contour",
      "abstract"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "karanl\u0131k",
      "\u0131\u015F\u0131k"
    ],
    keywords_en: [
      "abstract",
      "color",
      "contour",
      "flat",
      "gl-transition",
      "luminance",
      "pop",
      "poster",
      "transition"
    ],
    moods: [
      "karanl\u0131k",
      "parlak"
    ],
    purposes: [
      "atmosfer"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/ToneBurst.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "color1",
        label_tr: "color1",
        type: "vec4",
        default: [
          1,
          0.86,
          0.3,
          1
        ],
        keyframeable: true
      },
      {
        name: "color2",
        label_tr: "color2",
        type: "vec4",
        default: [
          1,
          0.42,
          0.3,
          1
        ],
        keyframeable: true
      },
      {
        name: "color3",
        label_tr: "color3",
        type: "vec4",
        default: [
          0.86,
          0.16,
          0.5,
          1
        ],
        keyframeable: true
      },
      {
        name: "color4",
        label_tr: "color4",
        type: "vec4",
        default: [
          0.36,
          0.16,
          0.62,
          1
        ],
        keyframeable: true
      },
      {
        name: "color5",
        label_tr: "color5",
        type: "vec4",
        default: [
          0.1,
          0.5,
          0.75,
          1
        ],
        keyframeable: true
      },
      {
        name: "spread",
        label_tr: "spread",
        type: "float",
        default: 0.3,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "softness",
        label_tr: "softness",
        type: "float",
        default: 0.03,
        keyframeable: true,
        min: 0,
        max: 0.06
      }
    ],
    requires_textures: [],
    performance: "heavy",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/ToneBurst.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/ToneBurst.png",
    file_url: "shaders/sksl/ToneBurst.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "745f64cedf31a6ac",
    version: "1.0.0"
  },
  {
    id: "glt_triangle_flip",
    name_tr: "Triangle Flip Ge\xE7i\u015Fi",
    description_tr: "Triangle Flip Ge\xE7i\u015Fi: 3 boyut, dalga, ge\xE7i\u015F, karo temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "triangles",
      "tiles",
      "flip",
      "3d",
      "wave",
      "geometric"
    ],
    keywords_tr: [
      "3 boyut",
      "dalga",
      "ge\xE7i\u015F",
      "karo",
      "mozaik",
      "\u0131\u015F\u0131k"
    ],
    keywords_en: [
      "3d",
      "flip",
      "geometric",
      "gl-transition",
      "tiles",
      "transition",
      "triangles",
      "wave"
    ],
    moods: [
      "parlak",
      "retro",
      "sakin"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/TriangleFlip.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "rows",
        label_tr: "rows",
        type: "int",
        default: 6,
        keyframeable: true,
        min: 2,
        max: 20
      },
      {
        name: "center",
        label_tr: "center",
        type: "vec2",
        default: [
          0,
          1
        ],
        keyframeable: true,
        min: 2,
        max: 20
      },
      {
        name: "stagger",
        label_tr: "stagger",
        type: "float",
        default: 0.75,
        keyframeable: true,
        min: 0,
        max: 0.9
      },
      {
        name: "shading",
        label_tr: "shading",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/TriangleFlip.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/TriangleFlip.png",
    file_url: "shaders/sksl/TriangleFlip.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "bfea056e9dde0e0a",
    version: "1.0.0"
  },
  {
    id: "glt_tumble",
    name_tr: "Tumble Ge\xE7i\u015Fi",
    description_tr: "Tumble Ge\xE7i\u015Fi: 3 boyut, d\xF6nd\xFCrme, d\xF6nme, ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "3d",
      "rotate",
      "flip",
      "card",
      "perspective"
    ],
    keywords_tr: [
      "3 boyut",
      "d\xF6nd\xFCrme",
      "d\xF6nme",
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "3d",
      "card",
      "flip",
      "gl-transition",
      "perspective",
      "rotate",
      "transition"
    ],
    moods: [
      "enerjik",
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Tumble.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "flips",
        label_tr: "flips",
        type: "float",
        default: 2,
        keyframeable: true,
        min: -4,
        max: 4
      },
      {
        name: "spin",
        label_tr: "spin",
        type: "float",
        default: 0.15,
        keyframeable: true,
        min: -1,
        max: 1
      },
      {
        name: "direction",
        label_tr: "direction",
        type: "vec2",
        default: [
          0,
          0.3
        ],
        keyframeable: true,
        min: -1,
        max: 1
      },
      {
        name: "perspective",
        label_tr: "perspective",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0.1,
        max: 1
      },
      {
        name: "shading",
        label_tr: "shading",
        type: "float",
        default: 0.7,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Tumble.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Tumble.png",
    file_url: "shaders/sksl/Tumble.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "509a8a8f84491c78",
    version: "1.0.0"
  },
  {
    id: "glt_umbrella",
    name_tr: "Umbrella Ge\xE7i\u015Fi",
    description_tr: "Umbrella Ge\xE7i\u015Fi: 3 boyut, ge\xE7i\u015F, y\u0131ld\u0131z temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "umbrella",
      "open",
      "3d",
      "object",
      "playful"
    ],
    keywords_tr: [
      "3 boyut",
      "ge\xE7i\u015F",
      "y\u0131ld\u0131z"
    ],
    keywords_en: [
      "3d",
      "gl-transition",
      "object",
      "open",
      "playful",
      "transition",
      "umbrella"
    ],
    moods: [
      "parlak",
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Umbrella.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "ribs",
        label_tr: "ribs",
        type: "int",
        default: 8,
        keyframeable: true,
        min: 5,
        max: 12
      },
      {
        name: "shading",
        label_tr: "shading",
        type: "float",
        default: 0.7,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "spin",
        label_tr: "spin",
        type: "float",
        default: 1.6,
        keyframeable: true,
        min: 0,
        max: 3
      },
      {
        name: "metal",
        label_tr: "metal",
        type: "vec4",
        default: [
          0.8,
          0.78,
          0.74,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 3
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Umbrella.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Umbrella.png",
    file_url: "shaders/sksl/Umbrella.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "6924a8718db7e5bf",
    version: "1.0.0"
  },
  {
    id: "glt_unbox",
    name_tr: "Unbox Ge\xE7i\u015Fi",
    description_tr: "Unbox Ge\xE7i\u015Fi: 3 boyut, ge\xE7i\u015F, ka\u011F\u0131t temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "3d",
      "box",
      "unfold",
      "paper",
      "shadow"
    ],
    keywords_tr: [
      "3 boyut",
      "ge\xE7i\u015F",
      "ka\u011F\u0131t"
    ],
    keywords_en: [
      "3d",
      "box",
      "gl-transition",
      "paper",
      "shadow",
      "transition",
      "unfold"
    ],
    moods: [
      "nostaljik",
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Unbox.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "depth",
        label_tr: "depth",
        type: "float",
        default: 0.22,
        keyframeable: true,
        min: 0.1,
        max: 0.35
      },
      {
        name: "perspective",
        label_tr: "perspective",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "shading",
        label_tr: "shading",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "paper",
        label_tr: "paper",
        type: "vec4",
        default: [
          0.93,
          0.91,
          0.86,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "heavy",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Unbox.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Unbox.png",
    file_url: "shaders/sksl/Unbox.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "80cdb789b370b47b",
    version: "1.0.0"
  },
  {
    id: "glt_vaporize",
    name_tr: "Vaporize Ge\xE7i\u015Fi",
    description_tr: "Vaporize Ge\xE7i\u015Fi: ge\xE7i\u015F, g\xFCr\xFClt\xFC temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "smoke",
      "organic",
      "noise",
      "directional",
      "reveal"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "g\xFCr\xFClt\xFC"
    ],
    keywords_en: [
      "directional",
      "gl-transition",
      "noise",
      "organic",
      "reveal",
      "smoke",
      "transition"
    ],
    moods: [
      "retro"
    ],
    purposes: [
      "atmosfer"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Vaporize.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "direction",
        label_tr: "direction",
        type: "vec2",
        default: [
          0,
          1
        ],
        keyframeable: true
      },
      {
        name: "rise",
        label_tr: "rise",
        type: "float",
        default: 0.4,
        keyframeable: true,
        min: 0.1,
        max: 0.6
      },
      {
        name: "swirl",
        label_tr: "swirl",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "color",
        label_tr: "color",
        type: "vec4",
        default: [
          0.92,
          0.92,
          0.94,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Vaporize.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Vaporize.png",
    file_url: "shaders/sksl/Vaporize.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "d5c6256f1d86f1fe",
    version: "1.0.0"
  },
  {
    id: "glt_venn",
    name_tr: "Venn Ge\xE7i\u015Fi",
    description_tr: "Venn Ge\xE7i\u015Fi: daire, ge\xE7i\u015F, kayd\u0131rma, lens temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "circle",
      "shape",
      "color",
      "graphic",
      "reveal"
    ],
    keywords_tr: [
      "daire",
      "ge\xE7i\u015F",
      "kayd\u0131rma",
      "lens"
    ],
    keywords_en: [
      "circle",
      "color",
      "gl-transition",
      "graphic",
      "reveal",
      "shape",
      "transition"
    ],
    moods: [
      "enerjik",
      "sakin",
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F",
      "odak"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Venn.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "tint",
        label_tr: "tint",
        type: "float",
        default: 0.65,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "color1",
        label_tr: "color1",
        type: "vec4",
        default: [
          1,
          0.25,
          0.6,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "color2",
        label_tr: "color2",
        type: "vec4",
        default: [
          0.2,
          0.95,
          0.5,
          1
        ],
        keyframeable: true
      },
      {
        name: "color3",
        label_tr: "color3",
        type: "vec4",
        default: [
          0.3,
          0.45,
          1,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Venn.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Venn.png",
    file_url: "shaders/sksl/Venn.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "8df69975b05d8af7",
    version: "1.0.0"
  },
  {
    id: "glt_vhs_tracking",
    name_tr: "Vhs Tracking Ge\xE7i\u015Fi",
    description_tr: "Vhs Tracking Ge\xE7i\u015Fi: bozulma, ge\xE7i\u015F, g\xFCr\xFClt\xFC, parlama temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "retro",
      "glitch",
      "noise",
      "tape",
      "scanlines"
    ],
    keywords_tr: [
      "bozulma",
      "ge\xE7i\u015F",
      "g\xFCr\xFClt\xFC",
      "parlama"
    ],
    keywords_en: [
      "gl-transition",
      "glitch",
      "noise",
      "retro",
      "scanlines",
      "tape",
      "transition"
    ],
    moods: [
      "enerjik",
      "futuristik",
      "retro"
    ],
    purposes: [
      "atmosfer",
      "giri\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/VhsTracking.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "bands",
        label_tr: "bands",
        type: "int",
        default: 3,
        keyframeable: true,
        min: 1,
        max: 4
      },
      {
        name: "noise",
        label_tr: "noise",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "bleed",
        label_tr: "bleed",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "wobble",
        label_tr: "wobble",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/VhsTracking.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/VhsTracking.png",
    file_url: "shaders/sksl/VhsTracking.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "847afb4c6fa9e5a1",
    version: "1.0.0"
  },
  {
    id: "glt_vortex",
    name_tr: "Vortex Ge\xE7i\u015Fi",
    description_tr: "Vortex Ge\xE7i\u015Fi: ge\xE7i\u015F, karo temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "tiles",
      "spiral",
      "rotation",
      "shatter"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "karo"
    ],
    keywords_en: [
      "gl-transition",
      "rotation",
      "shatter",
      "spiral",
      "tiles",
      "transition"
    ],
    moods: [
      "retro"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Vortex.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "grid",
        label_tr: "grid",
        type: "int",
        default: 24,
        keyframeable: true,
        min: 4,
        max: 40
      },
      {
        name: "center",
        label_tr: "center",
        type: "vec2",
        default: [
          0.5,
          0.5
        ],
        keyframeable: true,
        min: 4,
        max: 40
      },
      {
        name: "spin",
        label_tr: "spin",
        type: "float",
        default: 1,
        keyframeable: true,
        min: -4,
        max: 4
      },
      {
        name: "randomness",
        label_tr: "randomness",
        type: "float",
        default: 0.2,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Vortex.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Vortex.png",
    file_url: "shaders/sksl/Vortex.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "cc520e16ca788667",
    version: "1.0.0"
  },
  {
    id: "glt_wall_flyby",
    name_tr: "Wall Flyby Ge\xE7i\u015Fi",
    description_tr: "Wall Flyby Ge\xE7i\u015Fi: 3 boyut, ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "3d",
      "camera",
      "grid",
      "cards",
      "perspective"
    ],
    keywords_tr: [
      "3 boyut",
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "3d",
      "camera",
      "cards",
      "gl-transition",
      "grid",
      "perspective",
      "transition"
    ],
    moods: [
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/WallFlyby.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "tilt",
        label_tr: "tilt",
        type: "float",
        default: 22,
        keyframeable: true,
        min: 0,
        max: 45
      },
      {
        name: "pullBack",
        label_tr: "pullBack",
        type: "float",
        default: 2.3,
        keyframeable: true,
        min: 1,
        max: 4
      },
      {
        name: "gutter",
        label_tr: "gutter",
        type: "float",
        default: 0.05,
        keyframeable: true,
        min: 0,
        max: 0.12
      },
      {
        name: "wallColor",
        label_tr: "wallColor",
        type: "vec4",
        default: [
          0.93,
          0.92,
          0.89,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 0.12
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/WallFlyby.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/WallFlyby.png",
    file_url: "shaders/sksl/WallFlyby.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "ff9c7a4de9081e40",
    version: "1.0.0"
  },
  {
    id: "glt_warp_speed",
    name_tr: "B\xFCk\xFClme Speed Ge\xE7i\u015Fi",
    description_tr: "B\xFCk\xFClme Speed Ge\xE7i\u015Fi: bulan\u0131kl\u0131k, dairesel, ge\xE7i\u015F, parlama temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "zoom",
      "radial",
      "light",
      "motion-blur",
      "space"
    ],
    keywords_tr: [
      "bulan\u0131kl\u0131k",
      "dairesel",
      "ge\xE7i\u015F",
      "parlama",
      "yak\u0131nla\u015Fma",
      "y\u0131ld\u0131z",
      "\u0131\u015F\u0131k"
    ],
    keywords_en: [
      "gl-transition",
      "light",
      "motion-blur",
      "radial",
      "space",
      "transition",
      "zoom"
    ],
    moods: [
      "enerjik",
      "parlak",
      "sakin"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F",
      "giri\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/WarpSpeed.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "center",
        label_tr: "center",
        type: "vec2",
        default: [
          0.5,
          0.5
        ],
        keyframeable: true
      },
      {
        name: "streaks",
        label_tr: "streaks",
        type: "float",
        default: 160,
        keyframeable: true,
        min: 20,
        max: 400
      },
      {
        name: "streakColor",
        label_tr: "streakColor",
        type: "vec4",
        default: [
          0.78,
          0.88,
          1,
          1
        ],
        keyframeable: true,
        min: 20,
        max: 400
      },
      {
        name: "strength",
        label_tr: "strength",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "flash",
        label_tr: "flash",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/WarpSpeed.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/WarpSpeed.png",
    file_url: "shaders/sksl/WarpSpeed.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "58be066648d0b608",
    version: "1.0.0"
  },
  {
    id: "glt_water_drop",
    name_tr: "Su Drop Ge\xE7i\u015Fi",
    description_tr: "Su Drop Ge\xE7i\u015Fi: daire, dalgalanma, ge\xE7i\u015F, su temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "ripple",
      "water",
      "refraction",
      "circle"
    ],
    keywords_tr: [
      "daire",
      "dalgalanma",
      "ge\xE7i\u015F",
      "su"
    ],
    keywords_en: [
      "circle",
      "gl-transition",
      "refraction",
      "ripple",
      "transition",
      "water"
    ],
    moods: [
      "do\u011Fal",
      "sakin"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/WaterDrop.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "amplitude",
        label_tr: "amplitude",
        type: "float",
        default: 30,
        keyframeable: true,
        min: 10,
        max: 80
      },
      {
        name: "speed",
        label_tr: "speed",
        type: "float",
        default: 30,
        keyframeable: true,
        min: 0,
        max: 80
      },
      {
        name: "center",
        label_tr: "center",
        type: "vec2",
        default: [
          0.5,
          0.5
        ],
        keyframeable: true,
        min: 0,
        max: 80
      },
      {
        name: "refraction",
        label_tr: "refraction",
        type: "float",
        default: 0.015,
        keyframeable: true,
        min: 0,
        max: 0.08
      },
      {
        name: "highlight",
        label_tr: "highlight",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/WaterDrop.glsl",
      commit: "938f483",
      author: "Pawe\u0142 P\u0142\xF3ciennik"
    },
    attribution_required: false,
    preview_url: "previews/WaterDrop.png",
    file_url: "shaders/sksl/WaterDrop.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "3d4a604d90de4edd",
    version: "1.0.0"
  },
  {
    id: "glt_watercolor_dissolve",
    name_tr: "Watercolor Erime Ge\xE7i\u015Fi",
    description_tr: "Watercolor Erime Ge\xE7i\u015Fi: erime, ge\xE7i\u015F, ka\u011F\u0131t temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "watercolor",
      "paint",
      "paper",
      "organic",
      "dissolve"
    ],
    keywords_tr: [
      "erime",
      "ge\xE7i\u015F",
      "ka\u011F\u0131t"
    ],
    keywords_en: [
      "dissolve",
      "gl-transition",
      "organic",
      "paint",
      "paper",
      "transition",
      "watercolor"
    ],
    moods: [
      "nostaljik",
      "sakin"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/WatercolorDissolve.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "edges",
        label_tr: "edges",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "blooms",
        label_tr: "blooms",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "granulation",
        label_tr: "granulation",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "paper",
        label_tr: "paper",
        type: "vec4",
        default: [
          0.98,
          0.96,
          0.92,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "heavy",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/WatercolorDissolve.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/WatercolorDissolve.png",
    file_url: "shaders/sksl/WatercolorDissolve.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "6734da6efb4e5a61",
    version: "1.0.0"
  },
  {
    id: "glt_waterfall_wipe",
    name_tr: "Waterfall Silme Ge\xE7i\u015Fi",
    description_tr: "Waterfall Silme Ge\xE7i\u015Fi: ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "blocks",
      "grid",
      "fall",
      "cascade",
      "stack",
      "gravity",
      "shadow"
    ],
    keywords_tr: [
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "blocks",
      "cascade",
      "fall",
      "gl-transition",
      "gravity",
      "grid",
      "shadow",
      "stack",
      "transition"
    ],
    moods: [
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/WaterfallWipe.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "columns",
        label_tr: "columns",
        type: "int",
        default: 10,
        keyframeable: true,
        min: 2,
        max: 40
      },
      {
        name: "stagger",
        label_tr: "stagger",
        type: "float",
        default: 0.45,
        keyframeable: true,
        min: 0,
        max: 0.8
      },
      {
        name: "bounce",
        label_tr: "bounce",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "shadow",
        label_tr: "shadow",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "reverse",
        label_tr: "reverse",
        type: "bool",
        default: false,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/WaterfallWipe.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/WaterfallWipe.png",
    file_url: "shaders/sksl/WaterfallWipe.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "808c5b631531cdbb",
    version: "1.0.0"
  },
  {
    id: "glt_wave_wipe",
    name_tr: "Dalga Silme Ge\xE7i\u015Fi",
    description_tr: "Dalga Silme Ge\xE7i\u015Fi: dalga, ge\xE7i\u015F, su temal\u0131 ge\xE7i\u015F; 6 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "water",
      "wave",
      "ocean",
      "foam",
      "directional",
      "reveal"
    ],
    keywords_tr: [
      "dalga",
      "ge\xE7i\u015F",
      "su"
    ],
    keywords_en: [
      "directional",
      "foam",
      "gl-transition",
      "ocean",
      "reveal",
      "transition",
      "water",
      "wave"
    ],
    moods: [
      "do\u011Fal",
      "sakin"
    ],
    purposes: [
      "atmosfer"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/WaveWipe.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "direction",
        label_tr: "direction",
        type: "vec2",
        default: [
          1,
          0
        ],
        keyframeable: true
      },
      {
        name: "curl",
        label_tr: "curl",
        type: "float",
        default: 0.3,
        keyframeable: true,
        min: 0.1,
        max: 0.45
      },
      {
        name: "foam",
        label_tr: "foam",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "refraction",
        label_tr: "refraction",
        type: "float",
        default: 0.04,
        keyframeable: true,
        min: 0,
        max: 0.1
      },
      {
        name: "water",
        label_tr: "water",
        type: "vec4",
        default: [
          0.05,
          0.36,
          0.46,
          0.75
        ],
        keyframeable: true,
        min: 0,
        max: 0.1
      },
      {
        name: "foamColor",
        label_tr: "foamColor",
        type: "vec4",
        default: [
          1,
          1,
          1,
          1
        ],
        keyframeable: true
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/WaveWipe.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/WaveWipe.png",
    file_url: "shaders/sksl/WaveWipe.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "52f9bc539062dba6",
    version: "1.0.0"
  },
  {
    id: "glt_whip_spin",
    name_tr: "Whip D\xF6nme Ge\xE7i\u015Fi",
    description_tr: "Whip D\xF6nme Ge\xE7i\u015Fi: bulan\u0131kl\u0131k, d\xF6nd\xFCrme, d\xF6nme, ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 5 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "rotate",
      "motion-blur",
      "spin"
    ],
    keywords_tr: [
      "bulan\u0131kl\u0131k",
      "d\xF6nd\xFCrme",
      "d\xF6nme",
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "gl-transition",
      "motion-blur",
      "rotate",
      "spin",
      "transition"
    ],
    moods: [
      "enerjik",
      "sakin"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/WhipSpin.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "turns",
        label_tr: "turns",
        type: "float",
        default: 1,
        keyframeable: true,
        min: -3,
        max: 3
      },
      {
        name: "blur",
        label_tr: "blur",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "chroma",
        label_tr: "chroma",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "zoom",
        label_tr: "zoom",
        type: "float",
        default: 0.25,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "center",
        label_tr: "center",
        type: "vec2",
        default: [
          0.5,
          0.5
        ],
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/WhipSpin.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/WhipSpin.png",
    file_url: "shaders/sksl/WhipSpin.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "1f4329a45026444b",
    version: "1.0.0"
  },
  {
    id: "glt_whip_tilt",
    name_tr: "Whip Tilt Ge\xE7i\u015Fi",
    description_tr: "Whip Tilt Ge\xE7i\u015Fi: 3 boyut, bulan\u0131kl\u0131k, d\xF6nd\xFCrme, ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 4 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "3d",
      "rotate",
      "motion-blur",
      "vertical"
    ],
    keywords_tr: [
      "3 boyut",
      "bulan\u0131kl\u0131k",
      "d\xF6nd\xFCrme",
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "3d",
      "gl-transition",
      "motion-blur",
      "rotate",
      "transition",
      "vertical"
    ],
    moods: [
      "enerjik",
      "sakin",
      "sinematik"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/WhipTilt.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "down",
        label_tr: "down",
        type: "bool",
        default: false,
        keyframeable: true
      },
      {
        name: "blur",
        label_tr: "blur",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "chroma",
        label_tr: "chroma",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "perspective",
        label_tr: "perspective",
        type: "float",
        default: 0.7,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/WhipTilt.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/WhipTilt.png",
    file_url: "shaders/sksl/WhipTilt.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "18b4ea36051ab44d",
    version: "1.0.0"
  },
  {
    id: "glt_aperture_wipe",
    name_tr: "Aperture Silme Ge\xE7i\u015Fi",
    description_tr: "Aperture Silme Ge\xE7i\u015Fi: d\xF6nd\xFCrme, ge\xE7i\u015F, silme temal\u0131 ge\xE7i\u015F; 3 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "shape",
      "wipe",
      "iris",
      "rotate"
    ],
    keywords_tr: [
      "d\xF6nd\xFCrme",
      "ge\xE7i\u015F",
      "silme"
    ],
    keywords_en: [
      "gl-transition",
      "iris",
      "rotate",
      "shape",
      "transition",
      "wipe"
    ],
    moods: [
      "enerjik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/ApertureWipe.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "blades",
        label_tr: "blades",
        type: "int",
        default: 6,
        keyframeable: true,
        min: 3,
        max: 12
      },
      {
        name: "rotation",
        label_tr: "rotation",
        type: "float",
        default: 60,
        keyframeable: true,
        min: -180,
        max: 180
      },
      {
        name: "shadow",
        label_tr: "shadow",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/ApertureWipe.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/ApertureWipe.png",
    file_url: "shaders/sksl/ApertureWipe.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "aedaca599ef10246",
    version: "1.0.0"
  },
  {
    id: "glt_arcing",
    name_tr: "Arcing Ge\xE7i\u015Fi",
    description_tr: "Arcing Ge\xE7i\u015Fi: ge\xE7i\u015F, \u0131\u015F\u0131k temal\u0131 ge\xE7i\u015F; 3 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "electricity",
      "arc",
      "discharge",
      "crackle",
      "light",
      "reveal"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "\u0131\u015F\u0131k"
    ],
    keywords_en: [
      "arc",
      "crackle",
      "discharge",
      "electricity",
      "gl-transition",
      "light",
      "reveal",
      "transition"
    ],
    moods: [
      "parlak"
    ],
    purposes: [
      "atmosfer"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Arcing.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "gap",
        label_tr: "gap",
        type: "float",
        default: 0.26,
        keyframeable: true,
        min: 0.12,
        max: 0.5
      },
      {
        name: "crackle",
        label_tr: "crackle",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "glowColor",
        label_tr: "glowColor",
        type: "vec4",
        default: [
          0.55,
          0.5,
          1,
          1
        ],
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Arcing.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Arcing.png",
    file_url: "shaders/sksl/Arcing.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "ceb75506ed16ef2f",
    version: "1.0.0"
  },
  {
    id: "glt_bead_up",
    name_tr: "Bead Up Ge\xE7i\u015Fi",
    description_tr: "Bead Up Ge\xE7i\u015Fi: cam, ge\xE7i\u015F, su temal\u0131 ge\xE7i\u015F; 3 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "liquid",
      "water",
      "surface-tension",
      "refraction",
      "organic"
    ],
    keywords_tr: [
      "cam",
      "ge\xE7i\u015F",
      "su"
    ],
    keywords_en: [
      "gl-transition",
      "liquid",
      "organic",
      "refraction",
      "surface-tension",
      "transition",
      "water"
    ],
    moods: [
      "do\u011Fal",
      "sinematik"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/BeadUp.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "holes",
        label_tr: "holes",
        type: "float",
        default: 2.5,
        keyframeable: true,
        min: 2,
        max: 6
      },
      {
        name: "rim",
        label_tr: "rim",
        type: "float",
        default: 0.026,
        keyframeable: true,
        min: 0.01,
        max: 0.06
      },
      {
        name: "gloss",
        label_tr: "gloss",
        type: "float",
        default: 0.7,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/BeadUp.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/BeadUp.png",
    file_url: "shaders/sksl/BeadUp.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "e1f6034d8369476c",
    version: "1.0.0"
  },
  {
    id: "glt_bite",
    name_tr: "Bite Ge\xE7i\u015Fi",
    description_tr: "Bite Ge\xE7i\u015Fi: ge\xE7i\u015F, karanl\u0131k temal\u0131 ge\xE7i\u015F; 3 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "bite",
      "eat",
      "cookie",
      "crumbs",
      "playful"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "karanl\u0131k"
    ],
    keywords_en: [
      "bite",
      "cookie",
      "crumbs",
      "eat",
      "gl-transition",
      "playful",
      "transition"
    ],
    moods: [
      "karanl\u0131k"
    ],
    purposes: [
      "atmosfer"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Bite.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "bites",
        label_tr: "bites",
        type: "int",
        default: 6,
        keyframeable: true,
        min: 1,
        max: 9
      },
      {
        name: "jolt",
        label_tr: "jolt",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "shading",
        label_tr: "shading",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Bite.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Bite.png",
    file_url: "shaders/sksl/Bite.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "eb76a39b66b6cdb5",
    version: "1.0.0"
  },
  {
    id: "glt_book_flip",
    name_tr: "Book Flip Ge\xE7i\u015Fi",
    description_tr: "Book Flip Ge\xE7i\u015Fi: 3 boyut, ge\xE7i\u015F, sayfa temal\u0131 ge\xE7i\u015F; 3 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "page",
      "flip",
      "3d"
    ],
    keywords_tr: [
      "3 boyut",
      "ge\xE7i\u015F",
      "sayfa"
    ],
    keywords_en: [
      "3d",
      "flip",
      "gl-transition",
      "page",
      "transition"
    ],
    moods: [
      "nostaljik",
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/BookFlip.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "perspective",
        label_tr: "perspective",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "shading",
        label_tr: "shading",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "curl",
        label_tr: "curl",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/BookFlip.glsl",
      commit: "938f483",
      author: "hong"
    },
    attribution_required: false,
    preview_url: "previews/BookFlip.png",
    file_url: "shaders/sksl/BookFlip.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "17c1f9cff36e9326",
    version: "1.0.0"
  },
  {
    id: "glt_bottleneck",
    name_tr: "Bottleneck Ge\xE7i\u015Fi",
    description_tr: "Bottleneck Ge\xE7i\u015Fi: bozulma, ge\xE7i\u015F, s\u0131k\u0131\u015Ft\u0131rma temal\u0131 ge\xE7i\u015F; 3 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "distort",
      "squeeze",
      "vertical",
      "shadow"
    ],
    keywords_tr: [
      "bozulma",
      "ge\xE7i\u015F",
      "s\u0131k\u0131\u015Ft\u0131rma"
    ],
    keywords_en: [
      "distort",
      "gl-transition",
      "shadow",
      "squeeze",
      "transition",
      "vertical"
    ],
    moods: [
      "enerjik",
      "futuristik"
    ],
    purposes: [
      "atmosfer",
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Bottleneck.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "depth",
        label_tr: "depth",
        type: "float",
        default: 0.88,
        keyframeable: true,
        min: 0.3,
        max: 0.97
      },
      {
        name: "neck",
        label_tr: "neck",
        type: "float",
        default: 0.2,
        keyframeable: true,
        min: 0.05,
        max: 0.5
      },
      {
        name: "background",
        label_tr: "background",
        type: "vec4",
        default: [
          0.09,
          0.09,
          0.11,
          1
        ],
        keyframeable: true,
        min: 0.05,
        max: 0.5
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Bottleneck.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Bottleneck.png",
    file_url: "shaders/sksl/Bottleneck.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "1f1dcc7b9dfb2328",
    version: "1.0.0"
  },
  {
    id: "glt_bounce",
    name_tr: "S\u0131\xE7rama Ge\xE7i\u015Fi",
    description_tr: "S\u0131\xE7rama Ge\xE7i\u015Fi: ge\xE7i\u015F, kayd\u0131rma temal\u0131 ge\xE7i\u015F; 3 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "bounce",
      "slide",
      "vertical",
      "shadow"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "kayd\u0131rma"
    ],
    keywords_en: [
      "bounce",
      "gl-transition",
      "shadow",
      "slide",
      "transition",
      "vertical"
    ],
    moods: [
      "enerjik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Bounce.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "shadow_colour",
        label_tr: "shadow colour",
        type: "vec4",
        default: [
          0,
          0,
          0,
          0.6
        ],
        keyframeable: true
      },
      {
        name: "shadow_height",
        label_tr: "shadow height",
        type: "float",
        default: 0.075,
        keyframeable: true,
        min: 0.01,
        max: 0.5
      },
      {
        name: "bounces",
        label_tr: "bounces",
        type: "float",
        default: 3,
        keyframeable: true,
        min: 1,
        max: 10
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Bounce.glsl",
      commit: "938f483",
      author: "Adrian Purser"
    },
    attribution_required: false,
    preview_url: "previews/Bounce.png",
    file_url: "shaders/sksl/Bounce.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "a8024e3475d774b9",
    version: "1.0.0"
  },
  {
    id: "glt_box_close",
    name_tr: "Box Close Ge\xE7i\u015Fi",
    description_tr: "Box Close Ge\xE7i\u015Fi: ge\xE7i\u015F, solma temal\u0131 ge\xE7i\u015F; 3 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "grid",
      "pen",
      "game",
      "boxes",
      "drawing",
      "squares"
    ],
    keywords_tr: [
      "ge\xE7i\u015F",
      "solma"
    ],
    keywords_en: [
      "boxes",
      "drawing",
      "game",
      "gl-transition",
      "grid",
      "pen",
      "squares",
      "transition"
    ],
    moods: [
      "sakin"
    ],
    purposes: [
      "giri\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/BoxClose.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "boxes",
        label_tr: "boxes",
        type: "float",
        default: 5,
        keyframeable: true,
        min: 3,
        max: 12
      },
      {
        name: "thickness",
        label_tr: "thickness",
        type: "float",
        default: 0.012,
        keyframeable: true,
        min: 3e-3,
        max: 0.03
      },
      {
        name: "pen",
        label_tr: "pen",
        type: "vec4",
        default: [
          0.08,
          0.08,
          0.1,
          1
        ],
        keyframeable: true,
        min: 3e-3,
        max: 0.03
      }
    ],
    requires_textures: [],
    performance: "light",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/BoxClose.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/BoxClose.png",
    file_url: "shaders/sksl/BoxClose.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "938c537405e3494b",
    version: "1.0.0"
  },
  {
    id: "glt_brick_collapse",
    name_tr: "Brick Collapse Ge\xE7i\u015Fi",
    description_tr: "Brick Collapse Ge\xE7i\u015Fi: ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 3 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "bricks",
      "wall",
      "collapse",
      "fall",
      "gravity",
      "physical"
    ],
    keywords_tr: [
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "bricks",
      "collapse",
      "fall",
      "gl-transition",
      "gravity",
      "physical",
      "transition",
      "wall"
    ],
    moods: [
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/BrickCollapse.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "rows",
        label_tr: "rows",
        type: "int",
        default: 7,
        keyframeable: true,
        min: 3,
        max: 12
      },
      {
        name: "origin",
        label_tr: "origin",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "shading",
        label_tr: "shading",
        type: "float",
        default: 0.6,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/BrickCollapse.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/BrickCollapse.png",
    file_url: "shaders/sksl/BrickCollapse.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "2b2caa8f53d3f6a4",
    version: "1.0.0"
  },
  {
    id: "glt_bullseyes",
    name_tr: "Bullseyes Ge\xE7i\u015Fi",
    description_tr: "Bullseyes Ge\xE7i\u015Fi: ge\xE7i\u015F temal\u0131 ge\xE7i\u015F; 3 ayarlanabilir parametre, Skia/SkSL ile cihazda \xE7al\u0131\u015F\u0131r.",
    category: "transition",
    type: "transition_between",
    tags: [
      "geometric",
      "rings",
      "squares",
      "grid",
      "pattern",
      "colorful"
    ],
    keywords_tr: [
      "ge\xE7i\u015F"
    ],
    keywords_en: [
      "colorful",
      "geometric",
      "gl-transition",
      "grid",
      "pattern",
      "rings",
      "squares",
      "transition"
    ],
    moods: [
      "sinematik"
    ],
    purposes: [
      "ge\xE7i\u015F"
    ],
    engine: "sksl",
    engines_available: {
      sksl: "shaders/sksl/Bullseyes.sksl"
    },
    min_sdk: 26,
    params: [
      {
        name: "count",
        label_tr: "count",
        type: "float",
        default: 4,
        keyframeable: true,
        min: 2,
        max: 8
      },
      {
        name: "split",
        label_tr: "split",
        type: "float",
        default: 0.45,
        keyframeable: true,
        min: 0,
        max: 1
      },
      {
        name: "spread",
        label_tr: "spread",
        type: "float",
        default: 0.5,
        keyframeable: true,
        min: 0,
        max: 1
      }
    ],
    requires_textures: [],
    performance: "medium",
    license: {
      spdx: "MIT",
      verified_from_file: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT",
      notice: "master:LICENSE + dosya ba\u015Fl\u0131\u011F\u0131 // License: MIT"
    },
    source: {
      repo: "gl-transitions/gl-transitions",
      file: "transitions/Bullseyes.glsl",
      commit: "938f483",
      author: "gre"
    },
    attribution_required: false,
    preview_url: "previews/Bullseyes.png",
    file_url: "shaders/sksl/Bullseyes.sksl",
    cache_policy: "on_demand",
    dedupe_hash: "3c6958e9f8a3c922",
    version: "1.0.0"
  }
];

// durable_object.js
var json = /* @__PURE__ */ __name((v, status2 = 200) => new Response(JSON.stringify(v), { status: status2, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } }), "json");
var err = /* @__PURE__ */ __name((error, status2 = 400) => json({ error }, status2), "err");
var hash = /* @__PURE__ */ __name(async (value) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value)))].map((b) => b.toString(16).padStart(2, "0")).join(""), "hash");
var canonical = /* @__PURE__ */ __name((v) => v === null ? "null" : Array.isArray(v) ? "[" + v.map(canonical).join(",") + "]" : typeof v === "object" ? "{" + Object.keys(v).sort().map((k) => JSON.stringify(k) + ":" + canonical(v[k])).join(",") + "}" : typeof v === "number" ? Number.isInteger(v) ? String(v) : Number(v.toFixed(6)).toString() : JSON.stringify(v), "canonical");
async function validLog(log) {
  let prev = null;
  for (const entry of log) {
    if (!entry || typeof entry.hash !== "string" || !/^[a-f0-9]{64}$/.test(entry.hash)) return false;
    if (typeof entry.prev_hash !== "string" || !(entry.prev_hash === "genesis" || /^[a-f0-9]{64}$/.test(entry.prev_hash))) return false;
    if (prev !== null && entry.prev_hash !== prev) return false;
    const copy = { ...entry };
    delete copy.hash;
    if (await hash(entry.prev_hash + canonical(copy)) !== entry.hash) return false;
    prev = entry.hash;
  }
  return true;
}
__name(validLog, "validLog");
function bridgeErrorStatus(error) {
  if (error === "PHONE_DISCONNECTED") return 503;
  if (error === "PHONE_TIMEOUT") return 504;
  if (error === "UNAUTHORIZED" || error === "HUMAN_TAKEOVER") return 401;
  if (error === "NOT_FOUND" || error === "TRANSFER_NOT_FOUND" || error === "MEDIA_NOT_FOUND" || error === "DEMO_ASSET" || error === "MEDIA_UNAVAILABLE") return 404;
  if (error === "VERSION_CONFLICT" || error === "PROJECT_MISMATCH" || error === "INVALID_HASH_CHAIN" || error === "TRANSFER_OFFSET" || error === "HASH_MISMATCH") return 409;
  if (error === "PAYLOAD_TOO_LARGE" || error === "MEDIA_TOO_LARGE") return 413;
  if (error === "TRANSFER_EXPIRED") return 410;
  return 400;
}
__name(bridgeErrorStatus, "bridgeErrorStatus");
var SessionHub = class {
  static {
    __name(this, "SessionHub");
  }
  constructor(state, env) {
    this.state = state;
    this.env = env;
    this.pending = /* @__PURE__ */ new Map();
  }
  sockets() {
    return this.state.getWebSockets ? this.state.getWebSockets() : [];
  }
  phone() {
    return this.sockets().find((ws) => ws.readyState === 1);
  }
  attachment(ws) {
    try {
      return ws.deserializeAttachment() || {};
    } catch {
      return {};
    }
  }
  async fetch(request) {
    const url = new URL(request.url), p = url.pathname;
    if (p === "/ws" && request.headers.get("upgrade")?.toLowerCase() === "websocket") {
      const project = request.headers.get("x-project-id") || "";
      const pair = new WebSocketPair(), [client, server] = Object.values(pair);
      for (const old of this.sockets()) {
        try {
          old.close(1e3, "new phone connection");
        } catch {
        }
      }
      this.state.acceptWebSocket(server);
      server.serializeAttachment({ project_id: project, connected_at: Date.now() });
      await this.state.storage.put("last_project", project);
      return new Response(null, { status: 101, webSocket: client });
    }
    if (p === "/status") {
      const ws = this.phone(), attachment = ws ? this.attachment(ws) : {};
      return json({ online: !!ws, pending: this.pending.size, project_id: attachment.project_id || await this.state.storage.get("last_project") || null, connected_at: attachment.connected_at || null, handshakes: await this.state.storage.get("handshakes") || [] });
    }
    if (p === "/handshake" && request.method === "POST") {
      const b = await request.json().catch(() => ({}));
      const list2 = await this.state.storage.get("handshakes") || [];
      list2.push({ project_id: typeof b.project_id === "string" ? b.project_id : "", reason: typeof b.reason === "string" ? b.reason : "", at: Number(b.at) || Date.now() });
      await this.state.storage.put("handshakes", list2.slice(-8));
      return json({ ok: true });
    }
    if (p === "/relay" && request.method === "POST") {
      const b = await request.json(), phone = this.phone();
      if (!phone) return err("PHONE_DISCONNECTED", 503);
      const project = this.attachment(phone).project_id;
      if (b.project_id && project && b.project_id !== project) return err("PROJECT_MISMATCH", 409);
      const correlation = crypto.randomUUID(), timeout = Math.min(6e4, Math.max(1e3, Number(this.env.RELAY_TIMEOUT_MS) || 25e3));
      const result = await new Promise((resolve) => {
        const timer = setTimeout(() => {
          this.pending.delete(correlation);
          resolve({ error: "PHONE_TIMEOUT" });
        }, timeout);
        this.pending.set(correlation, { resolve, timer, phone });
        try {
          phone.send(JSON.stringify({ type: b.type === "op" ? "op" : "request", correlation_id: correlation, action: b.action, payload: b.payload || {} }));
        } catch {
          clearTimeout(timer);
          this.pending.delete(correlation);
          resolve({ error: "PHONE_DISCONNECTED" });
        }
      });
      return json(result, result.error ? bridgeErrorStatus(result.error) : 200);
    }
    if (p === "/backup" && request.method === "POST") {
      const b = await request.json();
      if (!b.project_json || !Number.isInteger(b.version) || b.version < 0) return err("INVALID_BACKUP", 400);
      if (typeof b.project_json !== "string" || new TextEncoder().encode(b.project_json).length > 524288) return err("PAYLOAD_TOO_LARGE", 413);
      let project;
      try {
        project = JSON.parse(b.project_json);
      } catch {
        return err("INVALID_JSON", 400);
      }
      if (project.id !== b.project_id || project.version !== b.version) return err("PROJECT_MISMATCH", 409);
      if (b.op_log !== void 0 && !Array.isArray(b.op_log)) return err("INVALID_OP_LOG", 400);
      if (Array.isArray(b.op_log) && !await validLog(b.op_log)) return err("INVALID_HASH_CHAIN", 409);
      const record = { project_id: b.project_id, project_json: b.project_json, version: b.version, op_log: Array.isArray(b.op_log) ? b.op_log : [], saved_at: Date.now() };
      const latestKey = `backup:${b.project_id}:latest`, latest = await this.state.storage.get(latestKey);
      if (latest && latest.version > b.version) return err("VERSION_CONFLICT", 409);
      await this.state.storage.put(`backup:${b.project_id}:${b.version}`, record);
      await this.state.storage.put(latestKey, record);
      await this.state.storage.put("last_project", b.project_id);
      return json({ saved: true, version: b.version });
    }
    if (p.startsWith("/backup/")) {
      const key = p.slice(8), project = url.searchParams.get("project_id");
      if (!project) return err("INVALID_PROJECT_ID", 400);
      const r = await this.state.storage.get(`backup:${project}:${key}`);
      return r ? json(r) : err("NOT_FOUND", 404);
    }
    return err("NOT_FOUND", 404);
  }
  async webSocketMessage(ws, message) {
    let m;
    try {
      m = JSON.parse(String(message));
    } catch {
      return;
    }
    if (m.type === "ping") {
      try {
        ws.send(JSON.stringify({ type: "pong", ts: Date.now() }));
      } catch {
      }
      return;
    }
    if ((m.type === "op_result" || m.type === "request_result") && this.pending.has(m.correlation_id)) {
      const p = this.pending.get(m.correlation_id);
      if (p.phone !== ws) return;
      this.pending.delete(m.correlation_id);
      clearTimeout(p.timer);
      p.resolve(m.result || { error: "EMPTY_RESULT" });
      return;
    }
  }
  async webSocketClose(ws) {
    for (const [id, p] of this.pending) {
      if (p.phone !== ws) continue;
      clearTimeout(p.timer);
      p.resolve({ error: "PHONE_DISCONNECTED" });
      this.pending.delete(id);
    }
  }
  async webSocketError(ws) {
    await this.webSocketClose(ws);
  }
};

// worker.js
var CORS = { "access-control-allow-origin": "*", "access-control-allow-methods": "GET,POST,OPTIONS", "access-control-allow-headers": "content-type,authorization,mcp-session-id,accept", "access-control-max-age": "86400" };
var json2 = /* @__PURE__ */ __name((value, status2 = 200) => new Response(JSON.stringify(value), { status: status2, headers: { ...CORS, "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } }), "json");
var err2 = /* @__PURE__ */ __name((error, status2 = 400) => json2({ error }, status2), "err");
var idValid = /* @__PURE__ */ __name((value) => typeof value === "string" && /^[a-zA-Z0-9_-]{8,96}$/.test(value), "idValid");
var transferValid = /* @__PURE__ */ __name((value) => typeof value === "string" && /^[a-zA-Z0-9_-]{8,96}$/.test(value), "transferValid");
var hashValid = /* @__PURE__ */ __name((value) => typeof value === "string" && /^[a-fA-F0-9]{64}$/.test(value), "hashValid");
var object = /* @__PURE__ */ __name((value) => value && typeof value === "object" && !Array.isArray(value) ? value : {}, "object");
var limit = /* @__PURE__ */ __name((env) => Math.min(1048576, Math.max(131072, Number(env.MAX_OP_PAYLOAD_BYTES) || 524288)), "limit");
var hub = /* @__PURE__ */ __name((env) => {
  if (!env.SESSION_HUB) throw Object.assign(new Error("SESSION_HUB_MISSING"), { status: 503 });
  return env.SESSION_HUB.get(env.SESSION_HUB.idFromName("clipmcp-primary"));
}, "hub");
var internal = /* @__PURE__ */ __name((stub, path, body) => stub.fetch(`https://hub${path}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) }), "internal");
var asResponse = /* @__PURE__ */ __name(async (response) => json2(await response.json(), response.status), "asResponse");
var configured = /* @__PURE__ */ __name((env) => typeof env.CLIPMCP_BRIDGE_TOKEN === "string" && env.CLIPMCP_BRIDGE_TOKEN.length > 0 && env.CLIPMCP_BRIDGE_TOKEN.length <= 256 && !/[\s\u0000-\u001f\u007f]/.test(env.CLIPMCP_BRIDGE_TOKEN), "configured");
function authorized(request, env) {
  if (!configured(env)) return 503;
  const match = /^Bearer ([^\s]+)$/i.exec(request.headers.get("authorization") || "");
  if (!match || match[1].length > 256) return 401;
  const a = new TextEncoder().encode(match[1]), b = new TextEncoder().encode(env.CLIPMCP_BRIDGE_TOKEN);
  if (a.length !== b.length) return 401;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff ? 401 : 200;
}
__name(authorized, "authorized");
function authError(request, env) {
  const status2 = authorized(request, env);
  return status2 === 200 ? null : err2(status2 === 503 ? "BRIDGE_TOKEN_NOT_CONFIGURED" : "UNAUTHORIZED", status2);
}
__name(authError, "authError");
async function read(request, max = 524288) {
  const declared = Number(request.headers.get("content-length") || 0);
  if (declared > max) throw Object.assign(new Error("PAYLOAD_TOO_LARGE"), { status: 413 });
  if (!request.body) return {};
  const reader = request.body.getReader(), chunks = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > max) {
      await reader.cancel();
      throw Object.assign(new Error("PAYLOAD_TOO_LARGE"), { status: 413 });
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(size);
  let pos = 0;
  for (const c of chunks) {
    bytes.set(c, pos);
    pos += c.byteLength;
  }
  try {
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    throw Object.assign(new Error("INVALID_JSON"), { status: 400 });
  }
}
__name(read, "read");
function facets() {
  const count = /* @__PURE__ */ __name((key) => Object.entries(manifests_default.reduce((a, m) => {
    const v = m[key];
    if (v) a[v] = (a[v] || 0) + 1;
    return a;
  }, {})).map(([value, n]) => ({ [key]: value, n })), "count");
  return { category: count("category"), performance: count("performance"), mood: Object.entries(manifests_default.flatMap((m) => m.moods || []).reduce((a, v) => (a[v] = (a[v] || 0) + 1, a), {})).map(([mood, n]) => ({ mood, n })) };
}
__name(facets, "facets");
function list(params) {
  const q = (params.get("q") || "").toLocaleLowerCase("tr").trim(), cat = params.get("category"), perf = params.get("performance"), mood = params.get("mood");
  const effects = manifests_default.filter((m) => (!cat || m.category === cat) && (!perf || m.performance === perf) && (!mood || (m.moods || []).includes(mood)) && (!q || [m.name_tr, m.description_tr, ...m.keywords_tr || [], ...m.keywords_en || [], ...m.tags || []].join(" ").toLocaleLowerCase("tr").includes(q))).slice(0, 100);
  return { effects, facets: facets(), total: effects.length };
}
__name(list, "list");
var projectProperty = { type: "string", description: "\u0130ste\u011Fe ba\u011Fl\u0131; tek aktif proje i\xE7in gerekmez." };
var transferProperty = { type: "string", description: "Telefonun d\xF6nd\xFCrd\xFC\u011F\xFC transfer_id." };
var mediaMode = { type: "string", enum: ["preview", "metadata", "raw"], default: "preview" };
var tool = /* @__PURE__ */ __name((name, description, properties = {}, required = []) => ({ name, description, inputSchema: { type: "object", properties, required, additionalProperties: false } }), "tool");
var tools = [
  tool("search_effects", "Katalogda metin ve facet aramas\u0131", { q: { type: "string" }, category: { type: "string" }, performance: { type: "string" }, mood: { type: "string" } }),
  tool("get_effect", "Tek efekt manifesti", { id: { type: "string" } }, ["id"]),
  tool("list_facets", "Kategori, performans ve ruh hali say\u0131lar\u0131"),
  tool("get_bridge_status", "Tek telefonun \xE7evrimi\xE7i durumunu ve aktif proje ID\u2019sini getirir"),
  tool("get_project", "Aktif projenin tamam\u0131n\u0131 telefondan talep eder", { project_id: projectProperty }),
  tool("get_op_log", "Telefonun i\u015Flem g\xFCnl\xFC\u011F\xFCn\xFC getirir", { limit: { type: "integer", minimum: 1, maximum: 200, default: 25 }, project_id: projectProperty }),
  tool("get_capabilities", "Motor, s\xFCr\xFCm, hash ve cihaz yeteneklerini getirir", { project_id: projectProperty }),
  tool("get_frames", "Proje karelerini telefondan getirir; en fazla 4 kare ve 640 piksel", { times: { type: "array", items: { type: "integer", minimum: 0 }, minItems: 1, maxItems: 4 }, max_size: { type: "integer", minimum: 64, maximum: 640, default: 480 }, format: { type: "string", enum: ["jpeg", "png"], default: "jpeg" }, project_id: projectProperty }, ["times"]),
  tool("verify_parity", "\xD6nizleme ve export paritesini \xF6l\xE7er", { times: { type: "array", items: { type: "integer", minimum: 0 }, minItems: 1, maxItems: 4 }, project_id: projectProperty }, ["times"]),
  tool("list_media", "Yaln\u0131zca projeye eklenmi\u015F medya varl\u0131klar\u0131n\u0131 listeler", { project_id: projectProperty }),
  tool("get_media", "Medya \xF6nizlemesi (varsay\u0131lan), metadata veya a\xE7\u0131k\xE7a istenen ham dosya transferi", { asset_id: { type: "string" }, mode: mediaMode, time_ms: { type: "integer", minimum: 0 }, max_size: { type: "integer", minimum: 64, maximum: 640, default: 480 }, project_id: projectProperty }, ["asset_id"]),
  tool("get_media_chunk", "Ham medya par\xE7as\u0131 getirir; 64 KiB, offset bayt cinsinden", { transfer_id: transferProperty, offset: { type: "integer", minimum: 0 }, length: { type: "integer", minimum: 1, maximum: 65536, default: 65536 } }, ["transfer_id", "offset"]),
  tool("upload_media", "D\u0131\u015Far\u0131dan g\xF6rsel/video g\xF6nderir. 64 KiB\u2019a kadar content_base64 ile tek ad\u0131m; daha b\xFCy\xFCk dosyalar i\xE7in chunk kullan\u0131l\u0131r. Varsay\u0131lan 100 MB.", { name: { type: "string" }, mime_type: { type: "string" }, size_bytes: { type: "integer", minimum: 1, maximum: 104857600 }, sha256: { type: "string" }, add_to_timeline: { type: "boolean", default: true }, content_base64: { type: "string" }, project_id: projectProperty }, ["name"]),
  tool("upload_media_chunk", "D\u0131\u015Far\u0131dan gelen ham medya par\xE7as\u0131n\u0131 telefona yazar; s\u0131ral\u0131 offset kullan\u0131n", { transfer_id: transferProperty, offset: { type: "integer", minimum: 0 }, data_base64: { type: "string" } }, ["transfer_id", "offset", "data_base64"]),
  tool("finish_media_upload", "Aktar\u0131m\u0131 do\u011Frular ve medyay\u0131 uygulama i\xE7i proje alan\u0131na kaydeder", { transfer_id: transferProperty }, ["transfer_id"]),
  tool("cancel_media_transfer", "Yar\u0131m kalan veya tamamlanan ge\xE7ici transferi temizler", { transfer_id: transferProperty }, ["transfer_id"]),
  tool("relay_ops", "Telefona s\xFCr\xFCml\xFC op paketi g\xF6nderir; delete ve apply_project_patch i\xE7in telefon onay\u0131 yoktur", { base_version: { type: "integer", minimum: 0 }, ops: { type: "array", maxItems: 100, items: { type: "object" } }, summary_tr: { type: "string" }, project_id: projectProperty }, ["base_version", "ops"]),
  tool("undo", "Son i\u015Flemi geri al\u0131r", { project_id: projectProperty }),
  tool("redo", "Geri al\u0131nan i\u015Flemi yeniden uygular", { project_id: projectProperty }),
  tool("start_export", "Telefonda MP4 export ba\u015Flat\u0131r", { fps: { type: "integer", minimum: 1, maximum: 60, default: 24 }, project_id: projectProperty }),
  tool("get_export_status", "Export i\u015Finin durumunu getirir", { job_id: { type: "string" } }, ["job_id"]),
  tool("cancel_export", "Export i\u015Fini iptal eder", { job_id: { type: "string" } }, ["job_id"]),
  tool("backup_project", "Yaln\u0131zca a\xE7\u0131k\xE7a \xE7a\u011Fr\u0131ld\u0131\u011F\u0131nda proje JSON ve op log yedekler; medya yedeklenmez", { limit: { type: "integer", minimum: 1, maximum: 200, default: 25 }, project_id: projectProperty }),
  tool("get_backup", "A\xE7\u0131k\xE7a al\u0131nm\u0131\u015F proje yede\u011Fini getirir", { version: { type: ["integer", "string"], default: "latest" }, project_id: projectProperty })
];
var actionNames = /* @__PURE__ */ new Set(["get_project", "get_op_log", "get_capabilities", "get_frames", "verify_parity", "list_media", "get_media", "get_media_chunk", "upload_media", "upload_media_chunk", "finish_media_upload", "cancel_media_transfer", "undo", "redo", "start_export", "get_export_status", "cancel_export", "backup_project"]);
function base64Bytes(value) {
  if (typeof value !== "string" || value.length % 4 !== 0 || !/^[A-Za-z0-9+/]*={0,2}$/.test(value)) return -1;
  const n = value.length / 4 * 3 - (value.endsWith("==") ? 2 : value.endsWith("=") ? 1 : 0);
  try {
    if (btoa(atob(value)) !== value) return -1;
  } catch {
    return -1;
  }
  return n;
}
__name(base64Bytes, "base64Bytes");
function validate(action, b) {
  if (b.project_id !== void 0 && !idValid(b.project_id)) return "INVALID_PROJECT_ID";
  if (action === "relay_ops" && (!Number.isInteger(b.base_version) || b.base_version < 0 || !Array.isArray(b.ops) || b.ops.length > 100 || b.ops.some((x) => !x || typeof x !== "object" || typeof x.type !== "string") || b.summary_tr !== void 0 && (typeof b.summary_tr !== "string" || b.summary_tr.length > 1e3))) return "INVALID_OP_PAYLOAD";
  if (action === "get_op_log" || action === "backup_project") {
    if (b.limit !== void 0 && (!Number.isInteger(b.limit) || b.limit < 1 || b.limit > 200)) return "INVALID_LIMIT";
  }
  if (action === "get_frames" || action === "verify_parity") {
    if (!Array.isArray(b.times) || b.times.length < 1 || b.times.length > 4 || b.times.some((t) => !Number.isInteger(t) || t < 0 || t > 864e5)) return "INVALID_TIMES";
  }
  if (action === "get_frames" || action === "get_media") {
    if (b.max_size !== void 0 && (!Number.isInteger(b.max_size) || b.max_size < 64 || b.max_size > 640)) return "INVALID_SIZE";
  }
  if (action === "get_frames" && b.format !== void 0 && !["jpeg", "png"].includes(b.format)) return "INVALID_FORMAT";
  if (action === "get_media") {
    if (typeof b.asset_id !== "string" || !b.asset_id || b.asset_id.length > 128 || b.mode !== void 0 && !["preview", "metadata", "raw"].includes(b.mode) || b.time_ms !== void 0 && (!Number.isInteger(b.time_ms) || b.time_ms < 0)) return "INVALID_MEDIA";
  }
  if (action === "list_media" || action === "get_project" || action === "get_capabilities" || action === "undo" || action === "redo") return null;
  if (action === "get_media_chunk" || action === "upload_media_chunk" || action === "finish_media_upload" || action === "cancel_media_transfer") {
    if (!transferValid(b.transfer_id)) return "INVALID_TRANSFER";
  }
  if (action === "get_media_chunk" || action === "upload_media_chunk") {
    if (!Number.isInteger(b.offset) || b.offset < 0 || b.offset > 104857600) return "INVALID_OFFSET";
  }
  if (action === "get_media_chunk" && b.length !== void 0 && (!Number.isInteger(b.length) || b.length < 1 || b.length > 65536)) return "INVALID_CHUNK";
  if (action === "upload_media_chunk") {
    const n = base64Bytes(b.data_base64);
    if (n < 0 || n > 65536 || n === 0) return "INVALID_CHUNK";
  }
  if (action === "upload_media") {
    if (typeof b.name !== "string" || !b.name.trim() || b.name.length > 255 || b.mime_type !== void 0 && (typeof b.mime_type !== "string" || b.mime_type.length > 100) || b.sha256 !== void 0 && !hashValid(b.sha256) || b.add_to_timeline !== void 0 && typeof b.add_to_timeline !== "boolean") return "INVALID_MEDIA";
    if (b.content_base64 !== void 0) {
      const n = base64Bytes(b.content_base64);
      if (n <= 0 || n > 65536 || b.size_bytes !== void 0 && b.size_bytes !== n) return "INVALID_CHUNK";
    } else if (!Number.isInteger(b.size_bytes) || b.size_bytes < 1 || b.size_bytes > 104857600) return "INVALID_SIZE";
  }
  if (action === "start_export" && b.fps !== void 0 && (!Number.isInteger(b.fps) || b.fps < 1 || b.fps > 60)) return "INVALID_FPS";
  if ((action === "get_export_status" || action === "cancel_export") && (typeof b.job_id !== "string" || !b.job_id || b.job_id.length > 128)) return "INVALID_JOB";
  return null;
}
__name(validate, "validate");
async function relayAction(request, env, action, args) {
  const denied = authError(request, env);
  if (denied) return denied;
  const b = object(args), invalid = validate(action, b);
  if (invalid) return err2(invalid, invalid === "INVALID_SIZE" && action === "upload_media" ? 413 : 400);
  const payload = { ...b };
  if (action === "get_op_log" || action === "backup_project") payload.limit ??= 25;
  if (action === "get_frames") {
    payload.max_size ??= 480;
    payload.format ??= "jpeg";
  }
  if (action === "get_media") {
    payload.mode ??= "preview";
    payload.max_size ??= 480;
    payload.time_ms ??= 0;
  }
  if (action === "get_media_chunk") payload.length ??= 65536;
  if (action === "upload_media") {
    payload.add_to_timeline ??= true;
    if (payload.content_base64 !== void 0) payload.size_bytes = base64Bytes(payload.content_base64);
  }
  if (action === "start_export") payload.fps ??= 24;
  const response = await internal(hub(env), "/relay", { type: action === "relay_ops" ? "op" : "request", action, project_id: b.project_id, payload });
  if (action === "backup_project" && response.ok) {
    const snapshot = await response.json();
    return backup(request, env, snapshot);
  }
  return asResponse(response);
}
__name(relayAction, "relayAction");
async function status(request, env) {
  const denied = authError(request, env);
  if (denied) return denied;
  return asResponse(await hub(env).fetch("https://hub/status"));
}
__name(status, "status");
async function backup(request, env, body) {
  const denied = authError(request, env);
  if (denied) return denied;
  const b = object(body);
  if (!idValid(b.project_id)) return err2("INVALID_PROJECT_ID", 400);
  return asResponse(await internal(hub(env), "/backup", b));
}
__name(backup, "backup");
async function getBackup(request, env, project, version = "latest") {
  const denied = authError(request, env);
  if (denied) return denied;
  if (project === void 0 || project === null || project === "") {
    const r = await hub(env).fetch("https://hub/status");
    project = (await r.json()).project_id;
  }
  if (!idValid(project)) return err2("NOT_FOUND", 404);
  if (!/^latest$|^\d{1,9}$/.test(String(version))) return err2("INVALID_VERSION", 400);
  return asResponse(await hub(env).fetch(`https://hub/backup/${version}?project_id=${encodeURIComponent(project)}`));
}
__name(getBackup, "getBackup");
async function toolCall(name, args, request, env) {
  const a = object(args);
  if (name === "search_effects") return list(new URLSearchParams(Object.entries(a).filter(([, v]) => typeof v === "string")));
  if (name === "get_effect") {
    const m = manifests_default.find((x) => x.id === a.id);
    return m || { error: "NOT_FOUND", status: 404 };
  }
  if (name === "list_facets") return facets();
  if (name === "get_bridge_status") {
    const r = await status(request, env);
    return { status: r.status, ...await r.json() };
  }
  if (name === "get_backup") {
    const r = await getBackup(request, env, a.project_id, a.version ?? "latest");
    return { status: r.status, ...await r.json() };
  }
  if (name === "relay_ops" || actionNames.has(name)) {
    const r = await relayAction(request, env, name, a), data = await r.json();
    return { status: r.status, ...Array.isArray(data) ? { items: data } : data };
  }
  return { error: "UNKNOWN_TOOL", status: 400 };
}
__name(toolCall, "toolCall");
var landing = '<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>ClipMcp K\xF6pr\xFCs\xFC</title><body style="font:16px system-ui;background:#0b1020;color:#edf5ff;padding:32px"><h1>ClipMcp K\xF6pr\xFCs\xFC</h1><p>Cloudflare yaln\u0131zca telefona y\xF6nlendirir; AI Arena ajan\u0131d\u0131r.</p><p><a style="color:#62e3ff" href="/health">K\xF6pr\xFC durumu</a> \xB7 <a style="color:#62e3ff" href="/mcp">MCP</a></p></body></html>';
var worker_default = { async fetch(request, env = {}) {
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
  const url = new URL(request.url), p = url.pathname;
  try {
    if (p === "/health" && request.method === "GET") return json2({ service: "clipmcp-bridge", status: "ok", version: "1.0.0", catalog: manifests_default.length, token_configured: configured(env), durable_object_configured: !!env.SESSION_HUB });
    if (["/pair", "/exchange", "/revoke"].includes(p)) return err2(p === "/revoke" ? "TOKEN_MANAGED_IN_DASHBOARD" : "PAIRING_DISABLED", 410);
    if (p === "/ws" && request.headers.get("upgrade")?.toLowerCase() === "websocket") {
      const project = url.searchParams.get("project_id");
      const denied = authError(request, env);
      let reason = null;
      if (denied) reason = denied.status === 503 ? "BRIDGE_TOKEN_NOT_CONFIGURED" : "UNAUTHORIZED";
      else if (!idValid(project)) reason = "INVALID_PROJECT_ID";
      if (reason) {
        try {
          await internal(hub(env), "/handshake", { project_id: project || "", reason, at: Date.now() });
        } catch {
        }
        return reason === "INVALID_PROJECT_ID" ? err2("INVALID_PROJECT_ID", 400) : denied;
      }
      return hub(env).fetch(new Request("https://hub/ws", { headers: { upgrade: "websocket", "x-project-id": project } }));
    }
    if (p === "/status" && request.method === "GET") {
      const project = url.searchParams.get("project_id");
      if (project && !idValid(project)) return err2("INVALID_PROJECT_ID", 400);
      const r = await status(request, env);
      if (project && r.ok) {
        const data = await r.json();
        if (data.project_id && data.project_id !== project) return err2("PROJECT_MISMATCH", 409);
        return json2(data);
      }
      return r;
    }
    if (p === "/relay" && request.method === "POST") {
      const b = await read(request, limit(env));
      if (b?.action && actionNames.has(b.action)) return relayAction(request, env, b.action, { ...b.payload || b, ...b.project_id ? { project_id: b.project_id } : {} });
      return relayAction(request, env, "relay_ops", b);
    }
    if (p === "/project" && request.method === "GET") return relayAction(request, env, "get_project", { project_id: url.searchParams.get("project_id") || void 0 });
    if (p === "/op-log" && request.method === "GET") return relayAction(request, env, "get_op_log", { limit: url.searchParams.has("limit") ? Number(url.searchParams.get("limit")) : void 0 });
    if (p === "/capabilities" && request.method === "GET") return relayAction(request, env, "get_capabilities", {});
    if (p === "/frames" && request.method === "POST") return relayAction(request, env, "get_frames", await read(request, limit(env)));
    if (p === "/media" && request.method === "GET") return relayAction(request, env, "list_media", {});
    if (p === "/media/chunk" && request.method === "POST") return relayAction(request, env, "get_media_chunk", await read(request, limit(env)));
    if (p === "/media/upload" && request.method === "POST") return relayAction(request, env, "upload_media", await read(request, limit(env)));
    if (p === "/media/upload/chunk" && request.method === "POST") return relayAction(request, env, "upload_media_chunk", await read(request, limit(env)));
    if (p === "/media/upload/finish" && request.method === "POST") return relayAction(request, env, "finish_media_upload", await read(request, limit(env)));
    if (p === "/media/transfer/cancel" && request.method === "POST") return relayAction(request, env, "cancel_media_transfer", await read(request, limit(env)));
    if (p.startsWith("/media/") && request.method === "GET") return relayAction(request, env, "get_media", { asset_id: decodeURIComponent(p.slice(7)), mode: url.searchParams.get("mode") || void 0, time_ms: url.searchParams.has("time_ms") ? Number(url.searchParams.get("time_ms")) : void 0, max_size: url.searchParams.has("max_size") ? Number(url.searchParams.get("max_size")) : void 0 });
    if (p === "/backup" && request.method === "POST") return backup(request, env, await read(request, limit(env)));
    if (p === "/backup" && request.method === "GET") return getBackup(request, env, url.searchParams.get("project_id") || void 0, url.searchParams.get("version") || "latest");
    if (p.startsWith("/backup/") && request.method === "GET") {
      const parts = p.slice(8).split("/");
      return getBackup(request, env, parts[0], parts[1] || "latest");
    }
    if (p === "/effects" && request.method === "GET") return json2(list(url.searchParams));
    if (p === "/facets" && request.method === "GET") return json2(facets());
    if (p.startsWith("/effects/") && request.method === "GET") {
      const m = manifests_default.find((x) => x.id === decodeURIComponent(p.slice(9)));
      return m ? json2(m) : err2("NOT_FOUND", 404);
    }
    if (p === "/mcp" && request.method === "GET") return json2({ service: "clipmcp", transport: "streamable-http", endpoint: "/mcp", protocolVersion: "2025-03-26", authentication: "Authorization: Bearer <CLIPMCP_BRIDGE_TOKEN>", phone_required: true });
    if (p === "/mcp" && request.method === "POST") {
      const m = object(await read(request, limit(env))), id = m.id ?? null;
      if (m.method === "initialize") return json2({ jsonrpc: "2.0", id, result: { protocolVersion: "2025-03-26", capabilities: { tools: {} }, serverInfo: { name: "ClipMcp", version: "1.0.0" } } });
      if (m.method === "notifications/initialized") return new Response(null, { status: 202, headers: CORS });
      if (m.method === "tools/list") return json2({ jsonrpc: "2.0", id, result: { tools } });
      if (m.method === "tools/call") {
        const result = await toolCall(m.params?.name, m.params?.arguments, request, env);
        return json2({ jsonrpc: "2.0", id, result: { content: [{ type: "text", text: JSON.stringify(result) }], isError: !!result.error } });
      }
      return json2({ jsonrpc: "2.0", id, error: { code: -32601, message: "Method not found" } }, 400);
    }
    if (p === "/catalog" && request.method === "GET") return json2({ manifests: manifests_default.length, all: "/catalog/all_manifests.json", schema: "/catalog/manifest.schema.json", shaders: "/catalog/sksl/" });
    if (p === "/catalog/manifests.json" && request.method === "GET") return json2(manifests_default);
    if (p.startsWith("/catalog/") && env.ASSETS) return env.ASSETS.fetch(request);
    if (p === "/" && env.ASSETS) return env.ASSETS.fetch(request);
    if (p === "/" && request.method === "GET") return new Response(landing, { headers: { ...CORS, "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
    if (p === "/clipmcp-icon.png" && env.ASSETS) return env.ASSETS.fetch(request);
    return err2("NOT_FOUND", 404);
  } catch (e) {
    return err2(["PAYLOAD_TOO_LARGE", "INVALID_JSON", "SESSION_HUB_MISSING"].includes(e.message) ? e.message : "INTERNAL_ERROR", e.status || 500);
  }
} };
export {
  SessionHub,
  worker_default as default
};
