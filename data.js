/* ─── COMPLETE FOOD DATABASE (200+ foods) ──────────────────────────────────── */

const FOODS = [

  /* ── FRUITS ── */
  { id:"apple",         label:"Apple",              icon:"🍎", category:"Fruits",      cal:52,  pro:0.3, fat:0.2, carb:14,  fiber:2.4, sugar:10.0, sodium:1,   vit_c:4.6,  potassium:107, iron:0.1, calcium:6   },
  { id:"banana",        label:"Banana",             icon:"🍌", category:"Fruits",      cal:89,  pro:1.1, fat:0.3, carb:23,  fiber:2.6, sugar:12.0, sodium:1,   vit_c:8.7,  potassium:358, iron:0.3, calcium:5   },
  { id:"orange",        label:"Orange",             icon:"🍊", category:"Fruits",      cal:47,  pro:0.9, fat:0.1, carb:12,  fiber:2.4, sugar:9.4,  sodium:0,   vit_c:53.2, potassium:181, iron:0.1, calcium:40  },
  { id:"mango",         label:"Mango",              icon:"🥭", category:"Fruits",      cal:60,  pro:0.8, fat:0.4, carb:15,  fiber:1.6, sugar:13.7, sodium:1,   vit_c:36.4, potassium:168, iron:0.2, calcium:11  },
  { id:"grapes",        label:"Grapes",             icon:"🍇", category:"Fruits",      cal:69,  pro:0.7, fat:0.2, carb:18,  fiber:0.9, sugar:15.5, sodium:2,   vit_c:3.2,  potassium:191, iron:0.4, calcium:10  },
  { id:"strawberry",    label:"Strawberry",         icon:"🍓", category:"Fruits",      cal:32,  pro:0.7, fat:0.3, carb:8,   fiber:2.0, sugar:4.9,  sodium:1,   vit_c:58.8, potassium:153, iron:0.4, calcium:16  },
  { id:"watermelon",    label:"Watermelon",         icon:"🍉", category:"Fruits",      cal:30,  pro:0.6, fat:0.2, carb:8,   fiber:0.4, sugar:6.2,  sodium:1,   vit_c:8.1,  potassium:112, iron:0.2, calcium:7   },
  { id:"pineapple",     label:"Pineapple",          icon:"🍍", category:"Fruits",      cal:50,  pro:0.5, fat:0.1, carb:13,  fiber:1.4, sugar:9.9,  sodium:1,   vit_c:47.8, potassium:109, iron:0.3, calcium:13  },
  { id:"papaya",        label:"Papaya",             icon:"🫐", category:"Fruits",      cal:43,  pro:0.5, fat:0.3, carb:11,  fiber:1.7, sugar:7.8,  sodium:8,   vit_c:60.9, potassium:182, iron:0.3, calcium:20  },
  { id:"pomegranate",   label:"Pomegranate",        icon:"🍎", category:"Fruits",      cal:83,  pro:1.7, fat:1.2, carb:19,  fiber:4.0, sugar:13.7, sodium:3,   vit_c:10.2, potassium:236, iron:0.3, calcium:10  },
  { id:"kiwi",          label:"Kiwi",               icon:"🥝", category:"Fruits",      cal:61,  pro:1.1, fat:0.5, carb:15,  fiber:3.0, sugar:9.0,  sodium:3,   vit_c:92.7, potassium:312, iron:0.3, calcium:34  },
  { id:"pear",          label:"Pear",               icon:"🍐", category:"Fruits",      cal:57,  pro:0.4, fat:0.1, carb:15,  fiber:3.1, sugar:9.8,  sodium:1,   vit_c:4.3,  potassium:116, iron:0.2, calcium:9   },
  { id:"peach",         label:"Peach",              icon:"🍑", category:"Fruits",      cal:39,  pro:0.9, fat:0.3, carb:10,  fiber:1.5, sugar:8.4,  sodium:0,   vit_c:6.6,  potassium:190, iron:0.3, calcium:6   },
  { id:"cherry",        label:"Cherry",             icon:"🍒", category:"Fruits",      cal:63,  pro:1.1, fat:0.2, carb:16,  fiber:2.1, sugar:12.8, sodium:0,   vit_c:7.0,  potassium:222, iron:0.4, calcium:13  },
  { id:"blueberry",     label:"Blueberry",          icon:"🫐", category:"Fruits",      cal:57,  pro:0.7, fat:0.3, carb:14,  fiber:2.4, sugar:10.0, sodium:1,   vit_c:9.7,  potassium:77,  iron:0.3, calcium:6   },
  { id:"lemon",         label:"Lemon",              icon:"🍋", category:"Fruits",      cal:29,  pro:1.1, fat:0.3, carb:9,   fiber:2.8, sugar:2.5,  sodium:2,   vit_c:53.0, potassium:138, iron:0.6, calcium:26  },
  { id:"avocado",       label:"Avocado",            icon:"🥑", category:"Fruits",      cal:160, pro:2.0, fat:15,  carb:9,   fiber:6.7, sugar:0.7,  sodium:7,   vit_c:10.0, potassium:485, iron:0.6, calcium:12  },
  { id:"guava",         label:"Guava",              icon:"🍈", category:"Fruits",      cal:68,  pro:2.6, fat:1.0, carb:14,  fiber:5.4, sugar:8.9,  sodium:2,   vit_c:228.3,potassium:417, iron:0.3, calcium:18  },
  { id:"coconut",       label:"Coconut (fresh)",    icon:"🥥", category:"Fruits",      cal:354, pro:3.3, fat:33,  carb:15,  fiber:9.0, sugar:6.2,  sodium:20,  vit_c:3.3,  potassium:356, iron:2.4, calcium:14  },
  { id:"dates",         label:"Dates",              icon:"🌴", category:"Fruits",      cal:282, pro:2.5, fat:0.4, carb:75,  fiber:8.0, sugar:63.4, sodium:2,   vit_c:0.4,  potassium:696, iron:1.0, calcium:39  },

  /* ── VEGETABLES ── */
  { id:"broccoli",      label:"Broccoli",           icon:"🥦", category:"Vegetables",  cal:34,  pro:2.8, fat:0.4, carb:7,   fiber:2.6, sugar:1.7,  sodium:33,  vit_c:89.2, potassium:316, iron:0.7, calcium:47  },
  { id:"spinach",       label:"Spinach",            icon:"🥬", category:"Vegetables",  cal:23,  pro:2.9, fat:0.4, carb:3.6, fiber:2.2, sugar:0.4,  sodium:79,  vit_c:28.1, potassium:558, iron:2.7, calcium:99  },
  { id:"carrot",        label:"Carrot",             icon:"🥕", category:"Vegetables",  cal:41,  pro:0.9, fat:0.2, carb:10,  fiber:2.8, sugar:4.7,  sodium:69,  vit_c:5.9,  potassium:320, iron:0.3, calcium:33  },
  { id:"tomato",        label:"Tomato",             icon:"🍅", category:"Vegetables",  cal:18,  pro:0.9, fat:0.2, carb:3.9, fiber:1.2, sugar:2.6,  sodium:5,   vit_c:13.7, potassium:237, iron:0.3, calcium:10  },
  { id:"potato",        label:"Potato",             icon:"🥔", category:"Vegetables",  cal:77,  pro:2.0, fat:0.1, carb:17,  fiber:2.2, sugar:0.8,  sodium:6,   vit_c:19.7, potassium:421, iron:0.8, calcium:12  },
  { id:"sweet_potato",  label:"Sweet Potato",       icon:"🍠", category:"Vegetables",  cal:86,  pro:1.6, fat:0.1, carb:20,  fiber:3.0, sugar:4.2,  sodium:55,  vit_c:2.4,  potassium:337, iron:0.6, calcium:30  },
  { id:"onion",         label:"Onion",              icon:"🧅", category:"Vegetables",  cal:40,  pro:1.1, fat:0.1, carb:9,   fiber:1.7, sugar:4.2,  sodium:4,   vit_c:7.4,  potassium:146, iron:0.2, calcium:23  },
  { id:"garlic",        label:"Garlic",             icon:"🧄", category:"Vegetables",  cal:149, pro:6.4, fat:0.5, carb:33,  fiber:2.1, sugar:1.0,  sodium:17,  vit_c:31.2, potassium:401, iron:1.7, calcium:181 },
  { id:"cucumber",      label:"Cucumber",           icon:"🥒", category:"Vegetables",  cal:15,  pro:0.7, fat:0.1, carb:3.6, fiber:0.5, sugar:1.7,  sodium:2,   vit_c:2.8,  potassium:147, iron:0.3, calcium:16  },
  { id:"capsicum",      label:"Bell Pepper",        icon:"🫑", category:"Vegetables",  cal:31,  pro:1.0, fat:0.3, carb:6,   fiber:2.1, sugar:4.2,  sodium:4,   vit_c:127.7,potassium:211, iron:0.4, calcium:7   },
  { id:"cauliflower",   label:"Cauliflower",        icon:"🥦", category:"Vegetables",  cal:25,  pro:1.9, fat:0.3, carb:5,   fiber:2.0, sugar:1.9,  sodium:30,  vit_c:48.2, potassium:299, iron:0.4, calcium:22  },
  { id:"cabbage",       label:"Cabbage",            icon:"🥬", category:"Vegetables",  cal:25,  pro:1.3, fat:0.1, carb:6,   fiber:2.5, sugar:3.2,  sodium:18,  vit_c:36.6, potassium:170, iron:0.5, calcium:40  },
  { id:"mushroom",      label:"Mushroom",           icon:"🍄", category:"Vegetables",  cal:22,  pro:3.1, fat:0.3, carb:3.3, fiber:1.0, sugar:2.0,  sodium:5,   vit_c:2.1,  potassium:318, iron:0.5, calcium:3   },
  { id:"corn",          label:"Corn",               icon:"🌽", category:"Vegetables",  cal:96,  pro:3.4, fat:1.5, carb:21,  fiber:2.4, sugar:4.5,  sodium:15,  vit_c:6.8,  potassium:270, iron:0.5, calcium:2   },
  { id:"peas",          label:"Green Peas",         icon:"🫛", category:"Vegetables",  cal:81,  pro:5.4, fat:0.4, carb:14,  fiber:5.7, sugar:5.7,  sodium:5,   vit_c:40.0, potassium:244, iron:1.5, calcium:25  },
  { id:"beetroot",      label:"Beetroot",           icon:"🫐", category:"Vegetables",  cal:43,  pro:1.6, fat:0.2, carb:10,  fiber:2.8, sugar:6.8,  sodium:78,  vit_c:4.9,  potassium:325, iron:0.8, calcium:16  },
  { id:"radish",        label:"Radish",             icon:"🌱", category:"Vegetables",  cal:16,  pro:0.7, fat:0.1, carb:3.4, fiber:1.6, sugar:1.9,  sodium:39,  vit_c:14.8, potassium:233, iron:0.3, calcium:25  },
  { id:"ladyfinger",    label:"Okra / Ladyfinger",  icon:"🫛", category:"Vegetables",  cal:33,  pro:1.9, fat:0.2, carb:7,   fiber:3.2, sugar:1.5,  sodium:7,   vit_c:23.0, potassium:299, iron:0.6, calcium:82  },
  { id:"kale",          label:"Kale",               icon:"🥬", category:"Vegetables",  cal:49,  pro:4.3, fat:0.9, carb:9,   fiber:3.6, sugar:2.3,  sodium:38,  vit_c:120.0,potassium:491, iron:1.5, calcium:150 },
  { id:"lettuce",       label:"Lettuce",            icon:"🥗", category:"Vegetables",  cal:15,  pro:1.4, fat:0.2, carb:2.9, fiber:1.3, sugar:1.2,  sodium:28,  vit_c:9.2,  potassium:194, iron:0.9, calcium:36  },
  { id:"asparagus",     label:"Asparagus",          icon:"🌿", category:"Vegetables",  cal:20,  pro:2.2, fat:0.1, carb:3.9, fiber:2.1, sugar:1.9,  sodium:2,   vit_c:5.6,  potassium:202, iron:2.1, calcium:24  },
  { id:"eggplant",      label:"Eggplant / Brinjal", icon:"🍆", category:"Vegetables",  cal:25,  pro:1.0, fat:0.2, carb:6,   fiber:3.0, sugar:3.5,  sodium:2,   vit_c:2.2,  potassium:229, iron:0.2, calcium:9   },
  { id:"zucchini",      label:"Zucchini",           icon:"🥒", category:"Vegetables",  cal:17,  pro:1.2, fat:0.3, carb:3.1, fiber:1.0, sugar:2.5,  sodium:8,   vit_c:17.9, potassium:261, iron:0.4, calcium:16  },

  /* ── GRAINS & CEREALS ── */
  { id:"rice",          label:"White Rice",         icon:"🍚", category:"Grains",      cal:130, pro:2.7, fat:0.3, carb:28,  fiber:0.4, sugar:0.0,  sodium:1,   vit_c:0.0,  potassium:35,  iron:0.2, calcium:10  },
  { id:"brown_rice",    label:"Brown Rice",         icon:"🍚", category:"Grains",      cal:123, pro:2.7, fat:0.9, carb:26,  fiber:1.8, sugar:0.4,  sodium:4,   vit_c:0.0,  potassium:79,  iron:0.5, calcium:10  },
  { id:"oats",          label:"Oats",               icon:"🌾", category:"Grains",      cal:389, pro:17,  fat:7,   carb:66,  fiber:10.6,sugar:1.0,  sodium:2,   vit_c:0.0,  potassium:429, iron:4.7, calcium:54  },
  { id:"bread",         label:"Whole Wheat Bread",  icon:"🍞", category:"Grains",      cal:247, pro:13,  fat:3.4, carb:41,  fiber:7.0, sugar:6.0,  sodium:400, vit_c:0.0,  potassium:250, iron:3.6, calcium:73  },
  { id:"white_bread",   label:"White Bread",        icon:"🍞", category:"Grains",      cal:265, pro:9.0, fat:3.2, carb:49,  fiber:2.7, sugar:5.0,  sodium:491, vit_c:0.0,  potassium:115, iron:3.6, calcium:151 },
  { id:"pasta",         label:"Pasta (cooked)",     icon:"🍝", category:"Grains",      cal:131, pro:5.0, fat:1.1, carb:25,  fiber:1.8, sugar:0.6,  sodium:1,   vit_c:0.0,  potassium:44,  iron:1.3, calcium:7   },
  { id:"wheat_flour",   label:"Wheat Flour (atta)", icon:"🌾", category:"Grains",      cal:340, pro:13,  fat:2.5, carb:70,  fiber:12,  sugar:0.4,  sodium:2,   vit_c:0.0,  potassium:405, iron:4.0, calcium:34  },
  { id:"maize",         label:"Maize / Makka",      icon:"🌽", category:"Grains",      cal:365, pro:9.4, fat:4.7, carb:74,  fiber:7.3, sugar:0.6,  sodium:35,  vit_c:0.0,  potassium:315, iron:2.7, calcium:7   },
  { id:"semolina",      label:"Semolina (Suji)",     icon:"🌾", category:"Grains",      cal:360, pro:13,  fat:1.0, carb:73,  fiber:3.9, sugar:0.0,  sodium:1,   vit_c:0.0,  potassium:186, iron:4.3, calcium:17  },
  { id:"quinoa",        label:"Quinoa",             icon:"🌾", category:"Grains",      cal:120, pro:4.4, fat:1.9, carb:22,  fiber:2.8, sugar:0.9,  sodium:7,   vit_c:0.0,  potassium:172, iron:1.5, calcium:17  },
  { id:"millet",        label:"Millet (Bajra)",     icon:"🌾", category:"Grains",      cal:378, pro:11,  fat:4.2, carb:73,  fiber:8.5, sugar:0.0,  sodium:5,   vit_c:0.0,  potassium:195, iron:3.0, calcium:8   },
  { id:"ragi",          label:"Ragi (Finger Millet)",icon:"🌾",category:"Grains",      cal:328, pro:7.3, fat:1.5, carb:72,  fiber:3.6, sugar:0.0,  sodium:11,  vit_c:0.0,  potassium:408, iron:3.9, calcium:344 },
  { id:"jowar",         label:"Jowar (Sorghum)",    icon:"🌾", category:"Grains",      cal:349, pro:10,  fat:3.1, carb:72,  fiber:6.3, sugar:0.0,  sodium:6,   vit_c:0.0,  potassium:350, iron:4.1, calcium:25  },
  { id:"poha",          label:"Poha (Flattened Rice)",icon:"🍚",category:"Grains",     cal:333, pro:5.5, fat:1.2, carb:75,  fiber:2.4, sugar:0.0,  sodium:12,  vit_c:0.0,  potassium:150, iron:20,  calcium:14  },

  /* ── PULSES & LEGUMES ── */
  { id:"lentils",       label:"Lentils (Masoor Dal)",icon:"🫘",category:"Pulses",      cal:116, pro:9.0, fat:0.4, carb:20,  fiber:7.9, sugar:1.8,  sodium:2,   vit_c:1.5,  potassium:369, iron:3.3, calcium:19  },
  { id:"dal",           label:"Lentil Dal",         icon:"🍲", category:"Pulses",      cal:93,  pro:6.5, fat:0.3, carb:16,  fiber:4.0, sugar:1.0,  sodium:8,   vit_c:1.5,  potassium:310, iron:2.5, calcium:24  },
  { id:"chickpea",      label:"Chickpeas (Chana)",  icon:"🫘", category:"Pulses",      cal:164, pro:8.9, fat:2.6, carb:27,  fiber:7.6, sugar:4.8,  sodium:7,   vit_c:1.3,  potassium:291, iron:2.9, calcium:49  },
  { id:"kidney_bean",   label:"Kidney Beans (Rajma)",icon:"🫘",category:"Pulses",      cal:127, pro:8.7, fat:0.5, carb:23,  fiber:6.4, sugar:0.3,  sodium:2,   vit_c:1.2,  potassium:403, iron:2.2, calcium:28  },
  { id:"black_bean",    label:"Black Beans",        icon:"🫘", category:"Pulses",      cal:132, pro:8.9, fat:0.5, carb:24,  fiber:8.7, sugar:0.3,  sodium:1,   vit_c:0.0,  potassium:355, iron:2.1, calcium:27  },
  { id:"moong_dal",     label:"Moong Dal",          icon:"🫘", category:"Pulses",      cal:347, pro:24,  fat:1.2, carb:63,  fiber:16,  sugar:6.6,  sodium:15,  vit_c:4.8,  potassium:1246,iron:6.7, calcium:132 },
  { id:"soybean",       label:"Soybean",            icon:"🫘", category:"Pulses",      cal:173, pro:17,  fat:9.0, carb:10,  fiber:6.0, sugar:3.0,  sodium:1,   vit_c:6.0,  potassium:515, iron:3.6, calcium:175 },
  { id:"peanut",        label:"Peanuts",            icon:"🥜", category:"Pulses",      cal:567, pro:26,  fat:49,  carb:16,  fiber:8.5, sugar:4.7,  sodium:18,  vit_c:0.0,  potassium:705, iron:4.6, calcium:92  },
  { id:"tofu",          label:"Tofu",               icon:"🫘", category:"Pulses",      cal:76,  pro:8.0, fat:4.8, carb:1.9, fiber:0.3, sugar:0.6,  sodium:7,   vit_c:0.1,  potassium:121, iron:1.6, calcium:350 },

  /* ── DAIRY ── */
  { id:"milk",          label:"Whole Milk",         icon:"🥛", category:"Dairy",       cal:61,  pro:3.2, fat:3.3, carb:4.8, fiber:0.0, sugar:5.1,  sodium:43,  vit_c:0.2,  potassium:132, iron:0.1, calcium:113 },
  { id:"skimmed_milk",  label:"Skimmed Milk",       icon:"🥛", category:"Dairy",       cal:34,  pro:3.4, fat:0.1, carb:5.0, fiber:0.0, sugar:5.0,  sodium:52,  vit_c:0.0,  potassium:156, iron:0.1, calcium:122 },
  { id:"yogurt",        label:"Greek Yogurt",       icon:"🥣", category:"Dairy",       cal:59,  pro:10,  fat:0.4, carb:3.6, fiber:0.0, sugar:3.2,  sodium:36,  vit_c:0.0,  potassium:141, iron:0.1, calcium:111 },
  { id:"curd",          label:"Curd (Dahi)",        icon:"🥣", category:"Dairy",       cal:98,  pro:11,  fat:4.3, carb:3.4, fiber:0.0, sugar:3.2,  sodium:364, vit_c:0.0,  potassium:141, iron:0.1, calcium:121 },
  { id:"paneer",        label:"Paneer",             icon:"🧀", category:"Dairy",       cal:265, pro:18,  fat:20,  carb:3.0, fiber:0.0, sugar:2.5,  sodium:320, vit_c:0.0,  potassium:90,  iron:0.3, calcium:480 },
  { id:"cheese",        label:"Cheddar Cheese",     icon:"🧀", category:"Dairy",       cal:402, pro:25,  fat:33,  carb:1.3, fiber:0.0, sugar:0.5,  sodium:621, vit_c:0.0,  potassium:98,  iron:0.7, calcium:721 },
  { id:"butter",        label:"Butter",             icon:"🧈", category:"Dairy",       cal:717, pro:0.9, fat:81,  carb:0.1, fiber:0.0, sugar:0.1,  sodium:11,  vit_c:0.0,  potassium:24,  iron:0.0, calcium:24  },
  { id:"ghee",          label:"Ghee",               icon:"🧈", category:"Dairy",       cal:900, pro:0.0, fat:100, carb:0.0, fiber:0.0, sugar:0.0,  sodium:0,   vit_c:0.0,  potassium:1,   iron:0.0, calcium:1   },
  { id:"cream",         label:"Heavy Cream",        icon:"🥛", category:"Dairy",       cal:340, pro:2.8, fat:36,  carb:2.8, fiber:0.0, sugar:2.8,  sodium:38,  vit_c:0.6,  potassium:101, iron:0.1, calcium:65  },
  { id:"icecream",      label:"Ice Cream",          icon:"🍦", category:"Dairy",       cal:207, pro:3.5, fat:11,  carb:24,  fiber:0.7, sugar:21,   sodium:80,  vit_c:0.6,  potassium:199, iron:0.1, calcium:128 },

  /* ── MEAT & POULTRY ── */
  { id:"chicken",       label:"Chicken Breast",     icon:"🍗", category:"Meat",        cal:165, pro:31,  fat:3.6, carb:0.0, fiber:0.0, sugar:0.0,  sodium:74,  vit_c:0.0,  potassium:256, iron:1.0, calcium:15  },
  { id:"chicken_leg",   label:"Chicken Leg",        icon:"🍗", category:"Meat",        cal:184, pro:26,  fat:8.5, carb:0.0, fiber:0.0, sugar:0.0,  sodium:95,  vit_c:0.0,  potassium:230, iron:1.3, calcium:12  },
  { id:"mutton",        label:"Mutton / Lamb",      icon:"🥩", category:"Meat",        cal:294, pro:25,  fat:21,  carb:0.0, fiber:0.0, sugar:0.0,  sodium:72,  vit_c:0.0,  potassium:310, iron:2.7, calcium:17  },
  { id:"beef",          label:"Beef (lean)",        icon:"🥩", category:"Meat",        cal:250, pro:26,  fat:17,  carb:0.0, fiber:0.0, sugar:0.0,  sodium:72,  vit_c:0.0,  potassium:318, iron:2.6, calcium:18  },
  { id:"pork",          label:"Pork",               icon:"🥩", category:"Meat",        cal:242, pro:27,  fat:14,  carb:0.0, fiber:0.0, sugar:0.0,  sodium:62,  vit_c:0.6,  potassium:423, iron:0.9, calcium:19  },
  { id:"egg",           label:"Egg (whole)",        icon:"🥚", category:"Meat",        cal:155, pro:13,  fat:11,  carb:1.1, fiber:0.0, sugar:1.1,  sodium:124, vit_c:0.0,  potassium:126, iron:1.8, calcium:50  },
  { id:"egg_white",     label:"Egg White",          icon:"🥚", category:"Meat",        cal:52,  pro:11,  fat:0.2, carb:0.7, fiber:0.0, sugar:0.7,  sodium:166, vit_c:0.0,  potassium:163, iron:0.1, calcium:7   },
  { id:"egg_yolk",      label:"Egg Yolk",           icon:"🥚", category:"Meat",        cal:322, pro:16,  fat:27,  carb:3.6, fiber:0.0, sugar:0.6,  sodium:48,  vit_c:0.0,  potassium:109, iron:2.7, calcium:129 },

  /* ── FISH & SEAFOOD ── */
  { id:"salmon",        label:"Salmon",             icon:"🐟", category:"Seafood",     cal:208, pro:20,  fat:13,  carb:0.0, fiber:0.0, sugar:0.0,  sodium:59,  vit_c:3.9,  potassium:363, iron:0.8, calcium:12  },
  { id:"tuna",          label:"Tuna",               icon:"🐠", category:"Seafood",     cal:132, pro:28,  fat:1.3, carb:0.0, fiber:0.0, sugar:0.0,  sodium:45,  vit_c:0.0,  potassium:252, iron:1.3, calcium:8   },
  { id:"sardine",       label:"Sardine",            icon:"🐟", category:"Seafood",     cal:208, pro:25,  fat:11,  carb:0.0, fiber:0.0, sugar:0.0,  sodium:307, vit_c:0.0,  potassium:397, iron:2.9, calcium:382 },
  { id:"prawns",        label:"Prawns / Shrimp",    icon:"🦐", category:"Seafood",     cal:99,  pro:24,  fat:0.3, carb:0.2, fiber:0.0, sugar:0.0,  sodium:111, vit_c:0.0,  potassium:259, iron:0.5, calcium:70  },
  { id:"rohu",          label:"Rohu Fish",          icon:"🐟", category:"Seafood",     cal:97,  pro:17,  fat:2.7, carb:0.0, fiber:0.0, sugar:0.0,  sodium:47,  vit_c:0.0,  potassium:270, iron:0.9, calcium:650 },
  { id:"catfish",       label:"Catfish",            icon:"🐟", category:"Seafood",     cal:105, pro:18,  fat:2.8, carb:0.0, fiber:0.0, sugar:0.0,  sodium:50,  vit_c:0.0,  potassium:352, iron:0.3, calcium:14  },
  { id:"crab",          label:"Crab",               icon:"🦀", category:"Seafood",     cal:97,  pro:19,  fat:1.5, carb:0.0, fiber:0.0, sugar:0.0,  sodium:395, vit_c:6.5,  potassium:329, iron:0.7, calcium:89  },

  /* ── NUTS & SEEDS ── */
  { id:"almonds",       label:"Almonds",            icon:"🌰", category:"Nuts",        cal:579, pro:21,  fat:50,  carb:22,  fiber:12.5,sugar:4.4,  sodium:1,   vit_c:0.0,  potassium:733, iron:3.7, calcium:264 },
  { id:"walnuts",       label:"Walnuts",            icon:"🌰", category:"Nuts",        cal:654, pro:15,  fat:65,  carb:14,  fiber:6.7, sugar:2.6,  sodium:2,   vit_c:1.3,  potassium:441, iron:2.9, calcium:98  },
  { id:"cashew",        label:"Cashews",            icon:"🌰", category:"Nuts",        cal:553, pro:18,  fat:44,  carb:30,  fiber:3.3, sugar:5.9,  sodium:12,  vit_c:0.5,  potassium:660, iron:6.7, calcium:37  },
  { id:"pistachio",     label:"Pistachios",         icon:"🌰", category:"Nuts",        cal:562, pro:20,  fat:45,  carb:28,  fiber:10,  sugar:7.7,  sodium:1,   vit_c:5.6,  potassium:1025,iron:4.0, calcium:105 },
  { id:"flaxseed",      label:"Flaxseeds (Alsi)",   icon:"🌱", category:"Nuts",        cal:534, pro:18,  fat:42,  carb:29,  fiber:27,  sugar:1.6,  sodium:30,  vit_c:0.6,  potassium:813, iron:5.7, calcium:255 },
  { id:"chia_seeds",    label:"Chia Seeds",         icon:"🌱", category:"Nuts",        cal:486, pro:17,  fat:31,  carb:42,  fiber:34,  sugar:0.0,  sodium:16,  vit_c:1.6,  potassium:407, iron:7.7, calcium:631 },
  { id:"sunflower",     label:"Sunflower Seeds",    icon:"🌻", category:"Nuts",        cal:584, pro:21,  fat:51,  carb:20,  fiber:8.6, sugar:2.6,  sodium:9,   vit_c:1.4,  potassium:645, iron:5.2, calcium:78  },
  { id:"pumpkin_seeds", label:"Pumpkin Seeds",      icon:"🌱", category:"Nuts",        cal:559, pro:30,  fat:49,  carb:11,  fiber:6.0, sugar:1.4,  sodium:7,   vit_c:1.9,  potassium:809, iron:8.8, calcium:46  },
  { id:"coconut_dried", label:"Desiccated Coconut", icon:"🥥", category:"Nuts",        cal:660, pro:6.9, fat:65,  carb:24,  fiber:16,  sugar:7.0,  sodium:37,  vit_c:1.5,  potassium:543, iron:3.3, calcium:26  },

  /* ── OILS & FATS ── */
  { id:"olive_oil",     label:"Olive Oil",          icon:"🫙", category:"Oils",        cal:884, pro:0.0, fat:100, carb:0.0, fiber:0.0, sugar:0.0,  sodium:2,   vit_c:0.0,  potassium:1,   iron:0.6, calcium:1   },
  { id:"coconut_oil",   label:"Coconut Oil",        icon:"🫙", category:"Oils",        cal:892, pro:0.0, fat:100, carb:0.0, fiber:0.0, sugar:0.0,  sodium:0,   vit_c:0.0,  potassium:0,   iron:0.0, calcium:0   },
  { id:"sunflower_oil", label:"Sunflower Oil",      icon:"🫙", category:"Oils",        cal:884, pro:0.0, fat:100, carb:0.0, fiber:0.0, sugar:0.0,  sodium:0,   vit_c:0.0,  potassium:0,   iron:0.0, calcium:0   },
  { id:"mustard_oil",   label:"Mustard Oil",        icon:"🫙", category:"Oils",        cal:884, pro:0.0, fat:100, carb:0.0, fiber:0.0, sugar:0.0,  sodium:0,   vit_c:0.0,  potassium:0,   iron:0.0, calcium:0   },

  /* ── BEVERAGES ── */
  { id:"green_tea",     label:"Green Tea",          icon:"🍵", category:"Beverages",   cal:1,   pro:0.2, fat:0.0, carb:0.2, fiber:0.0, sugar:0.0,  sodium:1,   vit_c:0.0,  potassium:20,  iron:0.1, calcium:2   },
  { id:"coffee",        label:"Black Coffee",       icon:"☕", category:"Beverages",   cal:2,   pro:0.3, fat:0.0, carb:0.0, fiber:0.0, sugar:0.0,  sodium:5,   vit_c:0.0,  potassium:49,  iron:0.1, calcium:2   },
  { id:"orange_juice",  label:"Orange Juice",       icon:"🍊", category:"Beverages",   cal:45,  pro:0.7, fat:0.2, carb:10,  fiber:0.2, sugar:8.4,  sodium:1,   vit_c:50.0, potassium:200, iron:0.2, calcium:11  },
  { id:"coconut_water", label:"Coconut Water",      icon:"🥥", category:"Beverages",   cal:19,  pro:0.7, fat:0.2, carb:3.7, fiber:1.1, sugar:2.6,  sodium:105, vit_c:2.4,  potassium:250, iron:0.3, calcium:24  },
  { id:"lassi",         label:"Lassi",              icon:"🥛", category:"Beverages",   cal:72,  pro:3.5, fat:3.2, carb:8.1, fiber:0.0, sugar:8.0,  sodium:42,  vit_c:0.0,  potassium:148, iron:0.1, calcium:116 },

  /* ── SWEETS & SNACKS ── */
  { id:"jalebi",        label:"Jalebi",             icon:"🍮", category:"Sweets",      cal:385, pro:2.5, fat:10,  carb:71,  fiber:0.5, sugar:55,   sodium:50,  vit_c:0.0,  potassium:50,  iron:1.0, calcium:20  },
  { id:"gulab_jamun",   label:"Gulab Jamun",        icon:"🍮", category:"Sweets",      cal:387, pro:7.5, fat:17,  carb:52,  fiber:0.5, sugar:47,   sodium:350, vit_c:0.0,  potassium:150, iron:0.8, calcium:80  },
  { id:"halwa",         label:"Halwa (Sooji)",      icon:"🍮", category:"Sweets",      cal:380, pro:5.5, fat:17,  carb:53,  fiber:1.0, sugar:30,   sodium:60,  vit_c:0.0,  potassium:100, iron:2.5, calcium:20  },
  { id:"chocolate",     label:"Dark Chocolate",     icon:"🍫", category:"Sweets",      cal:546, pro:5.0, fat:31,  carb:60,  fiber:7.0, sugar:48,   sodium:20,  vit_c:0.0,  potassium:559, iron:3.3, calcium:56  },
  { id:"biscuit",       label:"Biscuit / Cookie",   icon:"🍪", category:"Sweets",      cal:458, pro:6.5, fat:19,  carb:65,  fiber:1.5, sugar:25,   sodium:350, vit_c:0.0,  potassium:120, iron:2.0, calcium:60  },
  { id:"chips",         label:"Potato Chips",       icon:"🥔", category:"Snacks",      cal:536, pro:7.0, fat:35,  carb:53,  fiber:4.8, sugar:0.5,  sodium:525, vit_c:9.0,  potassium:1642,iron:1.7, calcium:22  },
  { id:"namkeen",       label:"Namkeen / Mixture",  icon:"🥜", category:"Snacks",      cal:480, pro:9.0, fat:24,  carb:59,  fiber:3.0, sugar:2.0,  sodium:800, vit_c:0.0,  potassium:200, iron:3.0, calcium:50  },
  { id:"popcorn",       label:"Popcorn (plain)",    icon:"🍿", category:"Snacks",      cal:375, pro:11,  fat:4.3, carb:74,  fiber:14,  sugar:0.9,  sodium:8,   vit_c:0.0,  potassium:329, iron:3.2, calcium:8   },

  /* ── INDIAN DISHES ── */
  { id:"idli",          label:"Idli",               icon:"🫓", category:"Indian",      cal:58,  pro:2.0, fat:0.1, carb:12,  fiber:0.5, sugar:0.1,  sodium:110, vit_c:0.0,  potassium:40,  iron:0.5, calcium:15  },
  { id:"dosa",          label:"Dosa",               icon:"🫓", category:"Indian",      cal:168, pro:3.9, fat:6.3, carb:24,  fiber:0.8, sugar:0.3,  sodium:200, vit_c:0.0,  potassium:85,  iron:0.7, calcium:18  },
  { id:"roti",          label:"Roti / Chapati",     icon:"🫓", category:"Indian",      cal:104, pro:3.1, fat:0.4, carb:22,  fiber:2.8, sugar:0.2,  sodium:3,   vit_c:0.0,  potassium:80,  iron:1.5, calcium:15  },
  { id:"paratha",       label:"Paratha (plain)",    icon:"🫓", category:"Indian",      cal:260, pro:5.5, fat:11,  carb:36,  fiber:2.5, sugar:0.5,  sodium:300, vit_c:0.0,  potassium:110, iron:1.8, calcium:20  },
  { id:"samosa",        label:"Samosa",             icon:"🥟", category:"Indian",      cal:308, pro:5.6, fat:17,  carb:35,  fiber:2.0, sugar:1.5,  sodium:425, vit_c:5.0,  potassium:200, iron:1.5, calcium:35  },
  { id:"biryani",       label:"Chicken Biryani",    icon:"🍛", category:"Indian",      cal:290, pro:16,  fat:10,  carb:35,  fiber:1.5, sugar:2.0,  sodium:580, vit_c:2.0,  potassium:280, iron:1.5, calcium:40  },
  { id:"dal_rice",      label:"Dal Rice",           icon:"🍛", category:"Indian",      cal:160, pro:7.0, fat:1.5, carb:30,  fiber:3.5, sugar:1.0,  sodium:200, vit_c:1.0,  potassium:250, iron:2.0, calcium:30  },
  { id:"khichdi",       label:"Khichdi",            icon:"🍲", category:"Indian",      cal:133, pro:6.0, fat:2.5, carb:22,  fiber:3.0, sugar:0.5,  sodium:280, vit_c:0.0,  potassium:200, iron:2.2, calcium:35  },
  { id:"upma",          label:"Upma",               icon:"🍲", category:"Indian",      cal:180, pro:4.5, fat:6.0, carb:27,  fiber:1.5, sugar:1.0,  sodium:350, vit_c:2.0,  potassium:120, iron:1.8, calcium:20  },
  { id:"poori",         label:"Poori",              icon:"🫓", category:"Indian",      cal:290, pro:5.0, fat:15,  carb:36,  fiber:1.8, sugar:0.5,  sodium:250, vit_c:0.0,  potassium:90,  iron:2.0, calcium:20  },
  { id:"raita",         label:"Raita",              icon:"🥣", category:"Indian",      cal:55,  pro:3.5, fat:2.5, carb:5.0, fiber:0.3, sugar:4.0,  sodium:180, vit_c:2.5,  potassium:170, iron:0.1, calcium:120 },

  /* ── FAST FOOD ── */
  { id:"burger",        label:"Burger (veg)",       icon:"🍔", category:"Fast Food",   cal:295, pro:8.5, fat:13,  carb:38,  fiber:3.0, sugar:7.0,  sodium:560, vit_c:5.0,  potassium:300, iron:2.5, calcium:80  },
  { id:"pizza",         label:"Pizza (1 slice)",    icon:"🍕", category:"Fast Food",   cal:285, pro:12,  fat:10,  carb:36,  fiber:2.3, sugar:3.6,  sodium:640, vit_c:2.0,  potassium:184, iron:2.5, calcium:188 },
  { id:"noodles",       label:"Noodles (cooked)",   icon:"🍜", category:"Fast Food",   cal:138, pro:4.5, fat:2.0, carb:25,  fiber:1.0, sugar:0.5,  sodium:460, vit_c:0.0,  potassium:45,  iron:1.5, calcium:10  },
  { id:"sandwich",      label:"Veggie Sandwich",    icon:"🥪", category:"Fast Food",   cal:250, pro:8.0, fat:7.0, carb:37,  fiber:3.5, sugar:5.0,  sodium:480, vit_c:8.0,  potassium:250, iron:2.5, calcium:80  },
  { id:"fried_rice",    label:"Fried Rice",         icon:"🍳", category:"Fast Food",   cal:238, pro:4.6, fat:9.1, carb:34,  fiber:1.4, sugar:1.5,  sodium:722, vit_c:0.0,  potassium:93,  iron:1.1, calcium:14  },
];

/* ─── MICRONUTRIENT CONFIG ──────────────────────────────────────────────────── */
const MICROS = [
  { key:"fiber",     label:"Fiber",      unit:"g",  max:30,   color:"#1D9E75" },
  { key:"sugar",     label:"Sugar",      unit:"g",  max:50,   color:"#EF9F27" },
  { key:"sodium",    label:"Sodium",     unit:"mg", max:2300, color:"#E24B4A" },
  { key:"vit_c",     label:"Vitamin C",  unit:"mg", max:90,   color:"#378ADD" },
  { key:"potassium", label:"Potassium",  unit:"mg", max:4700, color:"#7F77DD" },
  { key:"iron",      label:"Iron",       unit:"mg", max:18,   color:"#D85A30" },
  { key:"calcium",   label:"Calcium",    unit:"mg", max:1000, color:"#1D9E75" },
];

/* ─── FOOD CATEGORIES ───────────────────────────────────────────────────────── */
const CATEGORIES = [
  "All", "Fruits", "Vegetables", "Grains", "Pulses",
  "Dairy", "Meat", "Seafood", "Nuts", "Oils",
  "Beverages", "Sweets", "Snacks", "Indian", "Fast Food"
];

/* ─── EXERCISE DATA ─────────────────────────────────────────────────────────── */
const PROFILES = [
  { id:"beginner",    label:"Beginner",   icon:"🌱", color:"#1D9E75", bg:"#E1F5EE", tip:"Start with 2–3 sessions per week. Focus on form before intensity. Rest days are essential." },
  { id:"intermediate",label:"Intermediate",icon:"⚡",color:"#BA7517", bg:"#FAEEDA", tip:"Train 3–5 days. Add progressive overload weekly. Mix cardio and strength training." },
  { id:"advanced",    label:"Advanced",   icon:"🏆", color:"#993C1D", bg:"#FAECE7", tip:"5–6 sessions. Periodize your training into phases. Prioritize sleep and recovery nutrition." },
  { id:"senior",      label:"Senior 60+", icon:"🧡", color:"#534AB7", bg:"#EEEDFE", tip:"Low-impact movement daily. Balance and flexibility reduce fall risk. Listen to your body." },
  { id:"child",       label:"Kids 6–14",  icon:"🎈", color:"#185FA5", bg:"#E6F1FB", tip:"60 minutes of active play daily. Focus on fun, not performance. Avoid heavy weightlifting." },
  { id:"pregnant",    label:"Prenatal",   icon:"🤱", color:"#993556", bg:"#FBEAF0", tip:"Light-moderate exercise is safe for most. Avoid lying flat after 20 weeks. Stay hydrated." },
];

const EXERCISES = {
  beginner:[
    {name:"Brisk Walking",    desc:"20–30 min daily walk. Burns ~120 kcal.",                  cat:"cardio",      level:"beginner",     sets:"30 min"},
    {name:"Bodyweight Squats",desc:"3 sets of 12 reps. Strengthens quads and glutes.",        cat:"strength",    level:"beginner",     sets:"3 × 12"},
    {name:"Wall Push-ups",    desc:"3 sets of 10. Builds chest and arm strength.",             cat:"strength",    level:"beginner",     sets:"3 × 10"},
    {name:"Seated Leg Raises",desc:"2 sets of 15. Core activation without floor work.",       cat:"strength",    level:"beginner",     sets:"2 × 15"},
    {name:"Full Body Stretch",desc:"10-minute head-to-toe stretch. Reduces soreness.",        cat:"flexibility", level:"beginner",     sets:"10 min"},
    {name:"Swimming",         desc:"Easy freestyle laps. Full body, joint-friendly.",         cat:"cardio",      level:"beginner",     sets:"20 min"},
    {name:"Standing Balance", desc:"One leg 30 sec each side. Core stability.",               cat:"balance",     level:"beginner",     sets:"3 × 30s"},
  ],
  intermediate:[
    {name:"Running",          desc:"Sustained run at conversational pace. 300–400 kcal.",     cat:"cardio",      level:"intermediate", sets:"35 min"},
    {name:"Dumbbell Lunges",  desc:"Step forward, lower back knee. Leg strength and balance.",cat:"strength",    level:"intermediate", sets:"4 × 10"},
    {name:"Push-ups",         desc:"Full range engaging chest, shoulders, triceps.",           cat:"strength",    level:"intermediate", sets:"4 × 20"},
    {name:"Plank Hold",       desc:"Forearms on floor, straight body. Core stability.",       cat:"strength",    level:"intermediate", sets:"3 × 45s"},
    {name:"Cycling",          desc:"Moderate ride. Great cardiovascular endurance.",           cat:"cardio",      level:"intermediate", sets:"45 min"},
    {name:"Yoga Flow",        desc:"Vinyasa linking breath to motion. Flexibility + recovery.",cat:"flexibility", level:"intermediate", sets:"30 min"},
    {name:"Jump Rope",        desc:"Fast-paced skipping. Burns 300 kcal/30 min.",             cat:"cardio",      level:"intermediate", sets:"20 min"},
  ],
  advanced:[
    {name:"HIIT Sprints",     desc:"8 rounds 20s max effort + 10s rest. Burns 400+ kcal.",   cat:"cardio",      level:"advanced",     sets:"8 rounds"},
    {name:"Barbell Deadlift", desc:"Full posterior chain: hamstrings, glutes, back, core.",   cat:"strength",    level:"advanced",     sets:"4 × 6"},
    {name:"Pull-ups",         desc:"Dead-hang to chin over bar. Back width + biceps.",        cat:"strength",    level:"advanced",     sets:"4 × fail"},
    {name:"Box Jumps",        desc:"Explosive jump. Develops lower body power.",              cat:"strength",    level:"advanced",     sets:"3 × 8"},
    {name:"Battle Ropes",     desc:"Full-body conditioning and metabolic blast.",             cat:"cardio",      level:"advanced",     sets:"5 × 30s"},
    {name:"Pistol Squat",     desc:"Single-leg squat. Extreme balance + leg strength.",       cat:"balance",     level:"advanced",     sets:"3 × 5"},
    {name:"Bench Press",      desc:"Chest, anterior deltoid, and tricep strength.",           cat:"strength",    level:"advanced",     sets:"4 × 8"},
  ],
  senior:[
    {name:"Chair Yoga",       desc:"Seated and standing poses. Improves mobility.",           cat:"flexibility", level:"beginner",     sets:"20 min"},
    {name:"Daily Walking",    desc:"30 min comfortable pace. Cardiovascular health.",         cat:"cardio",      level:"beginner",     sets:"30 min"},
    {name:"Resistance Bands", desc:"Seated rows. Safe upper-body strength.",                  cat:"strength",    level:"beginner",     sets:"2 × 12"},
    {name:"Single-leg Stand", desc:"30 sec each side. Prevents falls.",                       cat:"balance",     level:"beginner",     sets:"3 × 30s"},
    {name:"Tai Chi",          desc:"Slow flowing movement. Balance + coordination.",          cat:"balance",     level:"beginner",     sets:"20 min"},
    {name:"Water Aerobics",   desc:"Pool exercises. Excellent for joints.",                   cat:"cardio",      level:"beginner",     sets:"30 min"},
    {name:"Seated Marching",  desc:"Lift knees alternately while seated. Safe cardio.",       cat:"cardio",      level:"beginner",     sets:"3 × 1min"},
  ],
  child:[
    {name:"Jump Rope",        desc:"Coordination, cardiovascular fitness, and timing.",       cat:"cardio",      level:"beginner",     sets:"15 min"},
    {name:"Obstacle Course",  desc:"Crawling, jumping, balance. Agility and team fun.",       cat:"balance",     level:"beginner",     sets:"20 min"},
    {name:"Swimming",         desc:"Life skills and full-body fitness. Low injury risk.",     cat:"cardio",      level:"beginner",     sets:"30 min"},
    {name:"Gymnastics",       desc:"Rolls, cartwheels, handstands. Body awareness.",          cat:"flexibility", level:"beginner",     sets:"30 min"},
    {name:"Bike Riding",      desc:"Leg strength, coordination and cardiovascular health.",   cat:"cardio",      level:"beginner",     sets:"30 min"},
    {name:"Dance / Zumba",    desc:"Music-led movement. Cardio disguised as fun.",            cat:"cardio",      level:"beginner",     sets:"25 min"},
    {name:"Animal Walks",     desc:"Bear crawls, crab walks, frog jumps.",                    cat:"strength",    level:"beginner",     sets:"10 min"},
  ],
  pregnant:[
    {name:"Prenatal Walking", desc:"Easy pace. Safe and mood-boosting.",                      cat:"cardio",      level:"beginner",     sets:"30 min"},
    {name:"Prenatal Yoga",    desc:"Modified poses. Relaxation + breath-work.",               cat:"flexibility", level:"beginner",     sets:"30 min"},
    {name:"Kegel Exercises",  desc:"Pelvic floor: hold 5s, release. Essential for delivery.", cat:"strength",    level:"beginner",     sets:"3 × 10"},
    {name:"Seated Stretches", desc:"Relieves back pain and tension.",                         cat:"flexibility", level:"beginner",     sets:"15 min"},
    {name:"Swimming",         desc:"Relieves joint pressure. Safe all trimesters.",           cat:"cardio",      level:"beginner",     sets:"20 min"},
    {name:"Modified Squats",  desc:"Wall support squat. Strengthens pelvis safely.",          cat:"strength",    level:"beginner",     sets:"2 × 10"},
    {name:"Cat-Cow Stretch",  desc:"Hands and knees spinal stretch. Relieves back pressure.", cat:"flexibility", level:"beginner",     sets:"2 min"},
  ],
};

const WEEKLY_PLANS = {
  beginner:     ["Rest / Light Walk","Squats + Wall Push-ups","Brisk Walking 30 min","Full Body Stretch","Squats + Leg Raises","Swimming","Rest"],
  intermediate: ["Running 35 min","Push-ups + Lunges","Cycling 45 min","Plank + Yoga Flow","Running 30 min","Jump Rope + Stretch","Rest"],
  advanced:     ["Deadlift + Pull-ups","HIIT Sprints","Bench Press + Box Jumps","Rest / Mobility","Battle Ropes + Pistol","Full Body Strength","Active Recovery"],
  senior:       ["Chair Yoga","Walking 30 min","Resistance Bands","Tai Chi","Walking + Balance","Water Aerobics","Rest"],
  child:        ["Bike Riding","Swimming","Jump Rope + Dance","Animal Walks","Obstacle Course","Gymnastics","Free Play"],
  pregnant:     ["Prenatal Walk","Prenatal Yoga","Kegels + Seated Stretch","Swimming","Cat-Cow + Squats","Walk + Yoga","Rest / Light Stretch"],
};
