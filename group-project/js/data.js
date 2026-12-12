/* ============================================================
   Darlie Botanical Fresh — site data (plain global, no build)
   4 product variants · 5 needs · 3 bundles · bilingual content
   ============================================================ */
(function () {
  "use strict";

  const NEEDS = [
    {
      id: "fresh-breath",
      labelEn: "Fresh breath",
      labelZh: "清新口气",
      blurbEn: "Cool botanical mint for long-lasting freshness after meals.",
      blurbZh: "清凉植物薄荷，餐后持久清新口气。",
      productIds: ["fresh-mint"]
    },
    {
      id: "whitening",
      labelEn: "Whitening",
      labelZh: "美白亮齿",
      blurbEn: "Gentle sea-salt mineral care that lifts surface stains.",
      blurbZh: "温和海盐矿物护理，帮助淡化牙面渍色。",
      productIds: ["sea-salt-whitening"]
    },
    {
      id: "gum-care",
      labelEn: "Gum care",
      labelZh: "牙龈护理",
      blurbEn: "Soft foam and botanical extracts for everyday gum comfort.",
      blurbZh: "绵密泡沫与植物萃取，日常呵护牙龈舒适。",
      productIds: ["sensitive-gum", "fresh-mint"]
    },
    {
      id: "sensitive-relief",
      labelEn: "Sensitive relief",
      labelZh: "敏感舒缓",
      blurbEn: "Low-abrasion formula for teeth that react to cold or sweet.",
      blurbZh: "低摩擦配方，舒缓冷热酸甜带来的牙齿敏感。",
      productIds: ["sensitive-gum"]
    },
    {
      id: "overnight-repair",
      labelEn: "Overnight repair",
      labelZh: "夜间修护",
      blurbEn: "Night-time botanical care that works while you sleep.",
      blurbZh: "夜间植物护理，睡眠期间持续呵护。",
      productIds: ["overnight-repair"]
    }
  ];

  const PRODUCTS = [
    {
      id: "fresh-mint",
      image: "./assets/images/product-fresh-mint.svg",
      accent: "#1F6F5C",
      tint: "#CFE8DD",
      nameEn: "Botanical Fresh Mint",
      nameZh: "植物清新薄荷牙膏",
      tagEn: "Best seller",
      tagZh: "热销款",
      price: 3.90,
      compareAt: 4.90,
      rating: 4.8,
      reviewCount: 1284,
      needs: ["fresh-breath", "gum-care"],
      sizes: [
        { id: "120g", label: "120 g", price: 3.90 },
        { id: "180g", label: "180 g", price: 5.40 },
        { id: "2pack", label: "2-pack · 120 g", price: 7.20 }
      ],
      bundle: { price: 7.20, compareAt: 9.80, labelEn: "2-pack bundle", labelZh: "双支装套餐" },
      shortEn: "Cool botanical mint for long-lasting fresh breath.",
      shortZh: "清凉植物薄荷，带来持久清新口气。",
      descEn: "A crisp mint blend with botanical leaf extracts delivers a clean, cool feeling that lasts. The gentle foam reaches between teeth and leaves breath fresh after coffee, meals and a long day.",
      descZh: "清新薄荷搭配植物叶萃，带来干净清凉的口感，泡沫温和清洁齿缝，咖啡、餐后与忙碌一天后仍保持口气清新。",
      benefits: [
        { icon: "leaf", tEn: "Botanical mint", tZh: "植物薄荷", dEn: "Natural mint oils give a clean, cool finish.", dZh: "天然薄荷精油，清爽净齿。" },
        { icon: "shield", tEn: "Gentle daily care", tZh: "温和日常护理", dEn: "Low-abrasion formula suitable for twice-daily use.", dZh: "低摩擦配方，适合每日两次使用。" },
        { icon: "clock", tEn: "Long-lasting freshness", tZh: "持久清新", dEn: "Fresh feeling stays with you for hours after brushing.", dZh: "刷牙后清新感持续数小时。" }
      ],
      sensitiveNoteEn: "Mint is invigorating. If your gums are easily irritated, try the Sensitive Gum variant.",
      sensitiveNoteZh: "薄荷口感偏清凉；若牙龈容易不适，建议选择敏感牙龈护理款。",
      reviews: [
        { name: "Emma L.", rating: 5, date: "2026-10-02", verified: true, textEn: "The mint is not harsh at all and my breath stays fresh until lunch. The tube looks lovely on the sink.", textZh: "薄荷不刺激，口气能清新到午饭时间，包装放在洗手台也很好看。" },
        { name: "Daniel K.", rating: 5, date: "2026-09-18", verified: true, textEn: "Great value for 120 g. Foam is soft and the green botanical design feels premium.", textZh: "120 克性价比高，泡沫绵密，绿色植物包装很有质感。" },
        { name: "Mei T.", rating: 4, date: "2026-08-30", verified: true, textEn: "Fresh and clean. I wish the cap closed a little tighter, but overall a solid daily toothpaste.", textZh: "清爽干净，希望盖子能再紧一点，整体是靠谱的日常牙膏。" }
      ],
      faqs: [
        { qEn: "Is this toothpaste suitable for daily use?", qZh: "适合每天使用吗？", aEn: "Yes. It is formulated for twice-daily brushing and is gentle enough for regular use.", aZh: "适合。配方面向每日两次刷牙，温和可长期使用。" },
        { qEn: "Does it contain fluoride?", qZh: "含氟吗？", aEn: "Yes, it contains fluoride to help strengthen enamel. Check the full ingredient list on the tube.", aZh: "含氟，有助于坚固牙釉质，完整成分表见管身。" },
        { qEn: "How long does one 120 g tube last?", qZh: "一支 120 克能用多久？", aEn: "With twice-daily brushing, a 120 g tube typically lasts about 6–8 weeks for one person.", aZh: "每人每天刷两次，120 克通常可用约 6–8 周。" }
      ]
    },
    {
      id: "overnight-repair",
      image: "./assets/images/product-overnight-repair.svg",
      accent: "#3D5A80",
      tint: "#DCE6F0",
      nameEn: "Overnight Repair",
      nameZh: "夜间修护牙膏",
      tagEn: "Night care",
      tagZh: "夜间护理",
      price: 4.20,
      compareAt: 5.10,
      rating: 4.6,
      reviewCount: 642,
      needs: ["overnight-repair", "gum-care"],
      sizes: [
        { id: "120g", label: "120 g", price: 4.20 },
        { id: "180g", label: "180 g", price: 5.70 },
        { id: "2pack", label: "2-pack · 120 g", price: 7.80 }
      ],
      bundle: { price: 7.80, compareAt: 10.20, labelEn: "2-pack bundle", labelZh: "双支装套餐" },
      shortEn: "Night-time botanical care that works while you sleep.",
      shortZh: "夜间植物护理，睡眠期间持续呵护。",
      descEn: "A calm, low-mint evening formula with botanical extracts that cleans gently and leaves a protective feel through the night. Use as your last brush before bed.",
      descZh: "沉静低薄荷的晚间配方，植物萃取温和清洁，夜间留下呵护感，适合睡前最后一次刷牙使用。",
      benefits: [
        { icon: "clock", tEn: "Overnight care", tZh: "夜间呵护", dEn: "Designed for the last brush of the day.", dZh: "为一天中最后一次刷牙设计。" },
        { icon: "leaf", tEn: "Calming botanicals", tZh: "舒缓植物", dEn: "Soft herbal notes with a gentle, low-mint taste.", dZh: "柔和草本气息，低薄荷口感。" },
        { icon: "shield", tEn: "Enamel support", tZh: "牙釉质呵护", dEn: "Fluoride and minerals support overnight enamel care.", dZh: "含氟与矿物质，支持夜间牙釉质护理。" }
      ],
      sensitiveNoteEn: "If you prefer no strong mint at night, this low-mint variant is a good place to start.",
      sensitiveNoteZh: "若不喜欢夜间强烈薄荷味，这款低薄荷配方是不错的起点。",
      reviews: [
        { name: "Sofia R.", rating: 5, date: "2026-10-11", verified: true, textEn: "The evening taste is much softer than regular mint. I wake up with a clean mouth.", textZh: "晚间口感比普通薄荷柔和很多，早上口腔很干净。" },
        { name: "Wei H.", rating: 4, date: "2026-09-02", verified: true, textEn: "Good for night use. The blue tube is calm and the foam is fine.", textZh: "适合夜间使用，蓝色管身很安静，泡沫细腻。" },
        { name: "Aisha M.", rating: 5, date: "2026-07-21", verified: true, textEn: "My partner and I use it every night. It does not disturb sleep with strong flavour.", textZh: "我和伴侣每晚都用，味道不冲，不影响入睡。" }
      ],
      faqs: [
        { qEn: "When should I use Overnight Repair?", qZh: "夜间修护什么时候用？", aEn: "Use it for your final brush before bed, then avoid eating or drinking for at least 30 minutes.", aZh: "建议睡前最后一次刷牙使用，刷后至少 30 分钟内不进食饮水。" },
        { qEn: "Is it suitable for sensitive teeth?", qZh: "适合敏感牙吗？", aEn: "It is low-mint and gentle, but for cold-sensitivity we recommend the Sensitive Gum variant.", aZh: "它低薄荷且温和；若有冷热敏感，建议选择敏感牙龈护理款。" },
        { qEn: "Can I use it in the morning too?", qZh: "早上也能用吗？", aEn: "Yes, but the fresh-mint variant is designed for a stronger morning freshness.", aZh: "可以，但清新薄荷款更适合早晨追求强清新感。" }
      ]
    },
    {
      id: "sea-salt-whitening",
      image: "./assets/images/product-sea-salt-whitening.svg",
      accent: "#2E8FA3",
      tint: "#D6ECF1",
      nameEn: "Sea Salt Whitening",
      nameZh: "海盐美白牙膏",
      tagEn: "Whitening",
      tagZh: "美白",
      price: 3.90,
      compareAt: 4.90,
      rating: 4.7,
      reviewCount: 986,
      needs: ["whitening"],
      sizes: [
        { id: "120g", label: "120 g", price: 3.90 },
        { id: "180g", label: "180 g", price: 5.40 },
        { id: "2pack", label: "2-pack · 120 g", price: 7.20 }
      ],
      bundle: { price: 7.20, compareAt: 9.80, labelEn: "2-pack bundle", labelZh: "双支装套餐" },
      shortEn: "Gentle sea-salt mineral care that lifts surface stains.",
      shortZh: "温和海盐矿物护理，帮助淡化牙面渍色。",
      descEn: "Sea-salt minerals and a mild polishing system help remove everyday surface stains from tea, coffee and berries, while botanical mint keeps the mouth fresh. Whitening is gradual and gentle.",
      descZh: "海盐矿物与温和抛光体系帮助去除茶、咖啡与浆果造成的日常牙面渍色，植物薄荷保持口气清新，美白循序渐进、温和不刺激。",
      benefits: [
        { icon: "sparkle", tEn: "Gentle whitening", tZh: "温和美白", dEn: "Mild polishing lifts surface stains without harsh abrasion.", dZh: "轻柔抛光淡化表面渍色，不使用强摩擦剂。" },
        { icon: "leaf", tEn: "Sea-salt minerals", tZh: "海盐矿物", dEn: "Natural mineral care supports a clean, smooth feel.", dZh: "天然矿物护理，带来洁净顺滑口感。" },
        { icon: "shield", tEn: "Enamel friendly", tZh: "呵护牙釉质", dEn: "Formulated for daily use on stained teeth.", dZh: "适合有渍色牙齿的日常使用。" }
      ],
      sensitiveNoteEn: "Whitening formulas can feel sensitive for some people. If you have tooth sensitivity, choose Sensitive Gum instead.",
      sensitiveNoteZh: "美白配方对部分人可能带来敏感感；若牙齿敏感，请选择敏感牙龈护理款。",
      reviews: [
        { name: "Lucy P.", rating: 5, date: "2026-10-08", verified: true, textEn: "After three weeks my coffee stains look lighter and my teeth do not feel rough. Nice mild mint.", textZh: "三周后咖啡渍变淡，牙齿不粗糙，薄荷味温和。" },
        { name: "Tom W.", rating: 4, date: "2026-09-25", verified: true, textEn: "Good whitening toothpaste for the price. I use it alternate days with the sensitive one.", textZh: "这个价位的美白牙膏不错，我隔天与敏感款交替使用。" },
        { name: "Yuki S.", rating: 5, date: "2026-08-14", verified: true, textEn: "The sea-salt taste is subtle and clean. Packaging is beautiful and recyclable-looking.", textZh: "海盐味清淡干净，包装好看且有可回收质感。" }
      ],
      faqs: [
        { qEn: "How soon will I see whitening results?", qZh: "多久能看到美白效果？", aEn: "Most users notice a cleaner look after 2–4 weeks of twice-daily use; results vary with diet and enamel.", aZh: "每天两次使用，多数人 2–4 周后感觉牙齿更洁净，效果因饮食与牙釉质而异。" },
        { qEn: "Does it damage enamel?", qZh: "会损伤牙釉质吗？", aEn: "It uses a mild polishing system and is designed for daily use. Avoid aggressive brushing.", aZh: "采用温和抛光体系，适合日常使用，请避免用力横刷。" },
        { qEn: "Can I use it with a sensitive toothpaste?", qZh: "可以和敏感牙膏搭配吗？", aEn: "Yes. Many customers alternate: whitening in the morning, sensitive care at night.", aZh: "可以。很多顾客早晚交替：早上美白、晚上敏感护理。" }
      ]
    },
    {
      id: "sensitive-gum",
      image: "./assets/images/product-sensitive-gum.svg",
      accent: "#A85B60",
      tint: "#F3E1E2",
      nameEn: "Sensitive Gum Care",
      nameZh: "敏感牙龈护理牙膏",
      tagEn: "Sensitive",
      tagZh: "敏感护理",
      price: 4.10,
      compareAt: 5.00,
      rating: 4.9,
      reviewCount: 1532,
      needs: ["sensitive-relief", "gum-care"],
      sizes: [
        { id: "120g", label: "120 g", price: 4.10 },
        { id: "180g", label: "180 g", price: 5.60 },
        { id: "2pack", label: "2-pack · 120 g", price: 7.60 }
      ],
      bundle: { price: 7.60, compareAt: 10.00, labelEn: "2-pack bundle", labelZh: "双支装套餐" },
      shortEn: "Low-abrasion care for sensitive teeth and gums.",
      shortZh: "低摩擦护理，舒缓敏感牙齿与牙龈。",
      descEn: "A soft, low-abrasion formula with botanical gum-care extracts helps calm sensitivity to cold and sweet while supporting healthy gums. Gentle enough for everyday brushing.",
      descZh: "柔软低摩擦配方搭配植物牙龈护理萃取，帮助舒缓冷热酸甜敏感，同时呵护牙龈健康，适合每日刷牙。",
      benefits: [
        { icon: "shield", tEn: "Sensitivity relief", tZh: "舒缓敏感", dEn: "Helps reduce discomfort from cold, heat and sweet.", dZh: "帮助减轻冷热酸甜带来的不适。" },
        { icon: "leaf", tEn: "Gum-care botanicals", tZh: "牙龈植物萃取", dEn: "Gentle extracts support comfortable gums.", dZh: "温和萃取，呵护牙龈舒适。" },
        { icon: "heart-small", tEn: "Low abrasion", tZh: "低摩擦", dEn: "Soft foam cleans without irritating sensitive areas.", dZh: "绵密泡沫清洁，不刺激敏感部位。" }
      ],
      sensitiveNoteEn: "This variant is our recommended choice for sensitive teeth and tender gums. If pain persists, see a dentist.",
      sensitiveNoteZh: "这款是敏感牙与脆弱牙龈的推荐选择；若疼痛持续，请及时就诊牙医。",
      reviews: [
        { name: "Hannah B.", rating: 5, date: "2026-10-12", verified: true, textEn: "Cold ice cream used to hurt. After a month the sensitivity is much lower and the taste is gentle.", textZh: "以前吃冰淇淋会酸痛，一个月后敏感明显减轻，味道温和。" },
        { name: "Ravi P.", rating: 5, date: "2026-09-09", verified: true, textEn: "My gums feel calmer and it does not sting. The rose-coloured tube is lovely.", textZh: "牙龈更舒服，没有刺痛感，玫瑰色管身很好看。" },
        { name: "Lin Z.", rating: 4, date: "2026-07-30", verified: true, textEn: "Works well for sensitivity. I would love a larger 180 g option, which it does have.", textZh: "对敏感有效，有 180 克大支装很贴心。" }
      ],
      faqs: [
        { qEn: "How long until sensitivity improves?", qZh: "敏感多久能改善？", aEn: "Use twice daily for 2–4 weeks; sensitivity relief is gradual. Persistent pain should be checked by a dentist.", aZh: "每天两次使用 2–4 周，敏感缓解是渐进的；持续疼痛应就医检查。" },
        { qEn: "Does it contain fluoride?", qZh: "含氟吗？", aEn: "Yes. Fluoride helps strengthen exposed enamel and reduce sensitivity.", aZh: "含氟，有助于强化暴露的牙釉质、减轻敏感。" },
        { qEn: "Can children use it?", qZh: "儿童能用吗？", aEn: "For children, follow the age guidance on the tube and use a pea-sized amount under adult supervision.", aZh: "儿童请按管身年龄指引，在成人监督下使用豌豆大小用量。" }
      ]
    }
  ];

  const BUNDLES = [
    {
      id: "family-pack",
      image: "./assets/images/bundle-family.svg",
      nameEn: "Family Pack",
      nameZh: "家庭装",
      price: 12.90,
      compareAt: 15.60,
      badgeEn: "Save 17%",
      badgeZh: "省 17%",
      items: ["fresh-mint", "sensitive-gum"],
      descEn: "Fresh mint for daily freshness plus sensitive care for the whole family.",
      descZh: "清新薄荷日常净齿，搭配敏感护理，全家共享。"
    },
    {
      id: "travel-set",
      image: "./assets/images/bundle-travel.svg",
      nameEn: "Travel Set",
      nameZh: "旅行套装",
      price: 8.90,
      compareAt: 10.70,
      badgeEn: "Save 17%",
      badgeZh: "省 17%",
      items: ["fresh-mint", "sea-salt-whitening"],
      descEn: "Two travel-friendly tubes for fresh breath and gentle whitening away from home.",
      descZh: "两支便携装，出行也能清新口气、温和美白。"
    },
    {
      id: "whitening-duo",
      image: "./assets/images/bundle-whitening-duo.svg",
      nameEn: "Whitening Duo",
      nameZh: "美白双支装",
      price: 9.90,
      compareAt: 11.80,
      badgeEn: "Save 16%",
      badgeZh: "省 16%",
      items: ["sea-salt-whitening", "overnight-repair"],
      descEn: "Sea-salt whitening by day and overnight repair by night for a complete routine.",
      descZh: "白天海盐美白、夜间修护，组成完整护理流程。"
    }
  ];

  window.SITE_DATA = { NEEDS, PRODUCTS, BUNDLES };
})();
