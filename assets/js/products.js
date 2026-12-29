/* GreenRaw — product data, catalog rendering, order cart and WhatsApp order.
   No prices anywhere on purpose. */
(function () {
  const WA_NUMBER = "201042869292"; // official WhatsApp number (no +, no spaces)
  const IMG = "assets/images/products/";
  const CART_KEY = "greenraw-cart";

  // img: null means no card image yet (shows a Placeholder box)
  const STATIC_PRODUCTS = [
    { id: "oxamyl-24-sl", img: null, cat: "insecticide",
      name: { ar: "أوكساميل 24%", en: "Oxamyl 24%" }, active: "Oxamyl", form: "SL 24%",
      formNote: { ar: "مركز قابل للذوبان (SL)", en: "Soluble concentrate (SL)" },
      size: { ar: "5 لتر : 200 لتر", en: "5 L : 200 L" },
      desc: { ar: "يكافح جميع أنواع النيماتودا (تعقد الجذور والتقزم) والحشرات الثاقبة الماصة (المن، التربس، الذبابة البيضاء). جهازياً يمتص عبر الجذور والأوراق.",
              en: "Controls all nematode types (root knot and stunting) and sucking insects (aphids, thrips, whitefly). Systemic, absorbed through roots and leaves." } },
    { id: "dimethoate-40-ec", img: "product-dimethoate-40-ec.jpg", cat: "insecticide",
      name: { ar: "دايميثويت 40%", en: "Dimethoate 40%" }, active: "Dimethoate", form: "EC 40%",
      formNote: { ar: "مستحلب مركز", en: "Emulsifiable concentrate" },
      size: { ar: "5 لتر : 200 لتر", en: "5 L : 200 L" },
      desc: { ar: "مبيد حشري وأكاروسي فسفوري عضوي جهازي واسع الطيف، لمكافحة الحشرات الثاقبة الماصة (المن، الذبابة البيضاء، البق الدقيقي، التربس، صانعات الأنفاق).",
              en: "Broad-spectrum systemic organophosphate insecticide and acaricide against sucking pests (aphids, whitefly, mealybugs, thrips, leafminers)." } },
    { id: "emamectin-benzoate-5-7-wg", img: "product-emamectin-benzoate-5-7-wg.jpg", cat: "insecticide",
      name: { ar: "إيمامكتين بنزوات 5.7%", en: "Emamectin benzoate 5.7%" }, active: "Emamectin benzoate", form: "WG 5.7%",
      formNote: { ar: "محبب قابل للانتشار", en: "Water-dispersible granules" },
      size: { ar: "25 كجم", en: "25 kg" },
      desc: { ar: "مبيد حشري حيوي واسع الطيف، والتحدي فيه هو فورميوليشن مستقر يحافظ على الأداء والجودة.",
              en: "Broad-spectrum bio-insecticide. The key challenge is a stable formulation that keeps performance and quality." } },
    { id: "pyriproxyfen-10-ec", img: "product-pyriproxyfen-10-ec.jpg", cat: "insecticide",
      name: { ar: "بيريبروكسيفين 10%", en: "Pyriproxyfen 10%" }, active: "Pyriproxyfen", form: "EC 10%",
      formNote: { ar: "ومتاح خام 98% TC", en: "Also available as 98% TC" },
      size: { ar: "5 لتر : 200 لتر", en: "5 L : 200 L" },
      desc: { ar: "منظم نمو حشرات: يمنع تطور الحوريات لحشرات كاملة، يوقف دورة الحياة، ويقلل التكاثر والانتشار.",
              en: "Insect growth regulator: prevents nymphs from becoming adults, breaks the life cycle and reduces reproduction and spread." } },
    { id: "spirotetramat-24-sc", img: "product-spirotetramat-24-sc.jpg", cat: "insecticide",
      name: { ar: "سبيروتترامات 24%", en: "Spirotetramat 24%" }, active: "Spirotetramat", form: "SC 24%",
      formNote: { ar: "ومتاح خام 95% TC", en: "Also available as 95% TC" },
      size: { ar: "5 لتر : 200 لتر", en: "5 L : 200 L" },
      desc: { ar: "مبيد حشري جهازي؛ الكارت يوضح الفرق بين الخام والمنتج النهائي.",
              en: "Systemic insecticide. The card shows the difference between the raw material and the finished product." } },
    { id: "lufenuron-5-ec", img: "product-lufenuron-5-ec.jpg", cat: "insecticide",
      name: { ar: "لوفينورون 5%", en: "Lufenuron 5%" }, active: "Lufenuron", form: "EC 5%",
      formNote: { ar: "ومتاح 10%", en: "Also available at 10%" },
      size: { ar: "5 لتر : 200 لتر", en: "5 L : 200 L" },
      desc: { ar: "مانع انسلاخ: يمنع تكوين الكيتين، فيوقف نمو اليرقات ويمنع تحولها لحشرات كاملة.",
              en: "Molt inhibitor: blocks chitin formation, stopping larval growth and preventing them from becoming adults." } },
    { id: "imidacloprid-35-sc", img: "product-imidacloprid-35-sc.jpg", cat: "insecticide",
      name: { ar: "إيميداكلوبريد 35%", en: "Imidacloprid 35%" }, active: "Imidacloprid", form: "SC 35%",
      formNote: { ar: "ومتاح 70% WG", en: "Also available as 70% WG" },
      size: { ar: "5 لتر : 200 لتر", en: "5 L : 200 L" },
      desc: { ar: "مبيد حشري جهازي واسع الطيف من مجموعة النيونيكوتينويد.",
              en: "Systemic broad-spectrum insecticide from the neonicotinoid group." } },
    { id: "fipronil-10-sc", img: "product-fipronil-10-sc.jpg", cat: "insecticide",
      name: { ar: "فيبرونيل 10%", en: "Fipronil 10%" }, active: "Fipronil", form: "SC 10%",
      formNote: { ar: "ومتاح 20%", en: "Also available at 20%" },
      size: { ar: "5 لتر : 200 لتر", en: "5 L : 200 L" },
      desc: { ar: "يؤثر على الجهاز العصبي للحشرة؛ فعال جدًا ضد النمل والصراصير والنمل الأبيض وبعض الآفات الزراعية.",
              en: "Acts on the insect nervous system; very effective against ants, cockroaches, termites and some field pests." } },
    { id: "cypermethrin-10-ec", img: null, cat: "insecticide",
      name: { ar: "سايبرمثرين 25%", en: "Cypermethrin 25%" }, active: "Cypermethrin", form: "EC 25%",
      formNote: { ar: "", en: "" },
      size: { ar: "5 لتر : 200 لتر", en: "5 L : 200 L" },
      desc: { ar: "يؤثر على قنوات الصوديوم في الأعصاب؛ فعال ضد الحشرات الزاحفة والطائرة (ذباب، بعوض، صراصير).",
              en: "Acts on nerve sodium channels; effective against crawling and flying insects (flies, mosquitoes, cockroaches)." } },
    { id: "deltamethrin-5-ec", img: "product-deltamethrin-5-ec.jpg", cat: "insecticide",
      name: { ar: "دلتا مثرين 5%", en: "Deltamethrin 5%" }, active: "Deltamethrin", form: "EC 5%",
      formNote: { ar: "ومتاح 2.5%", en: "Also available at 2.5%" },
      size: { ar: "5 لتر : 200 لتر", en: "5 L : 200 L" },
      desc: { ar: "تأثير عصبي قوي جدًا، سريع وطويل، ضد نطاق واسع من الحشرات.",
              en: "Very strong nerve action, fast and long-lasting, against a wide range of insects." } },
    { id: "alpha-cypermethrin-10-ec", img: "product-alpha-cypermethrin-10-ec.jpg", cat: "insecticide",
      name: { ar: "ألفاسيبر مثرين 10%", en: "Alpha cypermethrin 10%" }, active: "Alpha cypermethrin", form: "SC / EC 10%",
      formNote: { ar: "", en: "" },
      size: { ar: "5 لتر : 200 لتر", en: "5 L : 200 L" },
      desc: { ar: "تأثير سريع على الحشرات الطائرة والزاحفة: الذباب، البعوض، الصراصير، النمل.",
              en: "Fast action on flying and crawling insects: flies, mosquitoes, cockroaches, ants." } },
    { id: "beta-cyfluthrin-12-5-sc", img: "product-beta-cyfluthrin-12-5-sc.jpg", cat: "insecticide",
      name: { ar: "بيتاسفلوثرين 12.5%", en: "Betacyfluthrin 12.5%" }, active: "Betacyfluthrin", form: "SC 12.5%",
      formNote: { ar: "", en: "" },
      size: { ar: "5 لتر : 200 لتر", en: "5 L : 200 L" },
      desc: { ar: "تأثير قوي على الأعصاب؛ فعال ضد الذباب والبعوض والصراصير والحشرات الطائرة والزاحفة.",
              en: "Strong nerve action; effective against flies, mosquitoes, cockroaches and other flying and crawling insects." } },
    { id: "chlorfenapyr-24-sc", img: "product-chlorfenapyr-24-sc.jpg", cat: "insecticide",
      name: { ar: "كلورفينابير 24%", en: "Chlorfenapyr 24%" }, active: "Chlorfenapyr", form: "SC 24%",
      formNote: { ar: "ومتاح 36%", en: "Also available at 36%" },
      size: { ar: "5 لتر : 200 لتر", en: "5 L : 200 L" },
      desc: { ar: "من مجموعة البيرولات، يعمل بالملامسة وعن طريق المعدة، ويعطل إنتاج الطاقة داخل خلية الحشرة أو الأكاروس.",
              en: "From the pyrrole group, acts by contact and ingestion, disrupting energy production inside insect or mite cells." } },
    { id: "abamectin-1-8-ec", img: "product-abamectin-1-8-ec.jpg", cat: "acaricide",
      name: { ar: "أبامكتين 1.8%", en: "Abamectin 1.8%" }, active: "Abamectin", form: "EC 1.8%",
      formNote: { ar: "ومتاح 3.6% - 5.4% - 10%", en: "Also available at 3.6% - 5.4% - 10%" },
      size: { ar: "5 لتر : 200 لتر", en: "5 L : 200 L" },
      desc: { ar: "مبيد حشري وأكاروسي حيوي مشتق من تخمر بكتيريا Streptomyces avermitilis؛ ضد الأكاروسات (العنكبوت الأحمر) وصانعات الأنفاق وبعض الحشرات.",
              en: "Bio-acaricide and insecticide derived from fermentation of Streptomyces avermitilis; against spider mites, leafminers and some insects." } },
    { id: "pyridaben-20-ec", img: "product-pyridaben-20-ec.jpg", cat: "acaricide",
      name: { ar: "بايريدابين 20%", en: "Pyridaben 20%" }, active: "Pyridaben", form: "EC 20%",
      formNote: { ar: "", en: "" },
      size: { ar: "5 لتر : 200 لتر", en: "5 L : 200 L" },
      desc: { ar: "مبيد أكاروسي متخصص في العديد من المحاصيل، يعمل بالملامسة ويؤثر على التنفس وإنتاج الطاقة داخل خلية الأكاروس.",
              en: "Specialized acaricide for many crops; acts by contact and affects respiration and energy production in mite cells." } },
    { id: "hexythiazox-5-ec", img: "product-hexythiazox-5-ec.jpg", cat: "acaricide",
      name: { ar: "هيكساثيازوكس 5%", en: "Hexythiazox 5%" }, active: "Hexythiazox", form: "EC 5%",
      formNote: { ar: "ومتاح 10%", en: "Also available at 10%" },
      size: { ar: "5 لتر : 200 لتر", en: "5 L : 200 L" },
      desc: { ar: "مبيد أكاروسي متخصص، يعمل أساسًا على البيض والأطوار غير الكاملة، فيمنع الفقس ويعطل نمو الأكاروس.",
              en: "Specialized acaricide acting mainly on eggs and immature stages, preventing hatching and stunting mite growth." } },
    { id: "da-6-98-tc", img: "product-da-6-98-tc.jpg", cat: "pgr", raw: true,
      name: { ar: "DA-6 98% (خام)", en: "DA-6 98% (raw)" }, active: "DA-6", form: "TC 98%",
      formNote: { ar: "عبوة 25 كجم", en: "25 kg pack" },
      size: { ar: "25 كجم", en: "25 kg" },
      desc: { ar: "منظم نمو نباتي خام، عبوة 25 كجم.", en: "Raw plant growth regulator, 25 kg pack." } },
    { id: "cppu-98-tc", img: "product-cppu-98-tc.jpg", cat: "pgr", raw: true,
      name: { ar: "CPPU 98% (خام)", en: "CPPU 98% (raw)" }, active: "CPPU", form: "TC 98%",
      formNote: { ar: "عبوة 25 كجم", en: "25 kg pack" },
      size: { ar: "25 كجم", en: "25 kg" },
      desc: { ar: "سيتوكينين صناعي خام، عبوة 25 كجم.", en: "Raw synthetic cytokinin, 25 kg pack." } },
    // Mentioned in posts only — no card image yet
    { id: "thiophanate-methyl-70-wp", img: "product-thiophanate-methyl-70-wp.jpg", cat: "fungicide",
      name: { ar: "ثيوفانات ميثيل 70%", en: "Thiophanate-methyl 70%" }, active: "Thiophanate-methyl", form: "WP 70%",
      formNote: { ar: "", en: "" },
      size: { ar: "25 كجم", en: "25 kg" },
      desc: { ar: "مبيد فطري جهازي واسع المدى، وقائي وعلاجي وممتد المفعول.",
              en: "Broad-spectrum systemic fungicide with protective, curative and long-lasting action." } },
    { id: "hymexazol-30-sl", img: "product-hymexazol-30-sl.jpg", cat: "fungicide",
      name: { ar: "هيمكسازول 30%", en: "Hymexazol 30%" }, active: "Hymexazol", form: "SL 30%",
      formNote: { ar: "", en: "" },
      size: { ar: "5 لتر : 200 لتر", en: "5 L : 200 L" },
      desc: { ar: "مبيد فطري جهازي للوقاية والعلاج من أمراض التربة وأعفان الجذور.",
              en: "Systemic fungicide for prevention and treatment of soil diseases and root rots." } },
    { id: "propamocarb-72-sl", img: null, cat: "fungicide",
      name: { ar: "بروباموكارب هيدروكلوريد 72%", en: "Propamocarb hydrochloride 72%" }, active: "Propamocarb hydrochloride", form: "SL 72%",
      formNote: { ar: "", en: "" },
      size: { ar: "5 لتر : 200 لتر", en: "5 L : 200 L" },
      desc: { ar: "مبيد فطري جهازي وقائي وعلاجي ضد الفطريات البيضية التي تصيب الجذور والأوراق.",
              en: "Systemic fungicide, protective and curative against oomycete fungi affecting roots and leaves." } },
    { id: "azoxystrobin-difenoconazole-sc", img: null, cat: "fungicide",
      name: { ar: "أزوكسى ستروبين 12.5% + دايفينوكونازول 20%", en: "Azoxystrobin 12.5% + Difenoconazole 20%" },
      active: "Azoxystrobin + Difenoconazole", form: "SC 32.5%",
      formNote: { ar: "", en: "" },
      size: { ar: "5 لتر : 200 لتر", en: "5 L : 200 L" },
      desc: { ar: "مبيد فطري جهازي مزدوج المفعول.", en: "Dual-action systemic fungicide." } },
    { id: "fosetyl-aluminium-80-wp", img: "product-fosetyl-aluminium-80-wp.jpg", cat: "fungicide",
      name: { ar: "فوستيل ألومنيوم 80%", en: "Fosetyl-Aluminium 80%" }, active: "Fosetyl-Aluminium", form: "WP 80%",
      formNote: { ar: "", en: "" },
      size: { ar: "25 كجم", en: "25 kg" },
      desc: { ar: "مبيد فطري جهازي واسع المدى، يستخدم في علاج عفن الجذور وموت البادرات والبياض الزغبي والندوات والتبقع. وقائي وعلاجي ويمتص داخل النبات.",
              en: "Broad-spectrum systemic fungicide for root rots, seedling blight, downy mildew, blights and spotting. Protective and curative, absorbed inside the plant." } },
    { id: "thiocyclam-50-sp", img: "product-thiocyclam-50-sp.jpg", cat: "insecticide",
      name: { ar: "ثيوسيكلام هيدروجين أوكسالات 50%", en: "Thiocyclam hydrogen oxalate 50%" }, active: "Thiocyclam hydrogen oxalate", form: "SP 50%",
      formNote: { ar: "", en: "" },
      size: { ar: "25 كجم", en: "25 kg" },
      desc: { ar: "مبيد حشري جهازي بالملامسة والمعدة، يعمل على الجهاز العصبي للحشرات فيسبب الشلل ثم الموت. يستخدم ضد التربس وصانعات الأنفاق والذبابة البيضاء.",
              en: "Systemic insecticide with contact and stomach action. It affects the insect nervous system, causing paralysis and death. Used against thrips, leafminers and whitefly." } },
    { id: "mancozeb-80-wp", img: "product-mancozeb-80-wp.jpg", cat: "fungicide",
      name: { ar: "مانكوزيب 80%", en: "Mancozeb 80%" }, active: "Mancozeb", form: "WP 80%",
      formNote: { ar: "", en: "" },
      size: { ar: "25 كجم", en: "25 kg" },
      desc: { ar: "مبيد فطري وقائي واسع المجال، يكون طبقة واقية على سطح الأوراق ويمنع إنبات الجراثيم.",
              en: "Broad-spectrum protective fungicide that forms a film on the leaf surface and stops spore germination." } },
    { id: "6-ba-98-tc", img: "product-6-ba-98-tc.jpg", cat: "pgr", raw: true,
      name: { ar: "٦-بنزيل أدينين 98% (خام)", en: "6-BA 98% (raw)" }, active: "6-Benzyladenine (6-BA)", form: "TC 98%",
      formNote: { ar: "", en: "" },
      size: { ar: "25 كجم", en: "25 kg" },
      desc: { ar: "منظم نمو نباتي خام، منشط لانقسام الخلايا ويحفز التفريع الجانبي ويزيد التزهير والعقد ويقلل تساقط الأزهار والثمار ويحسن حجم الثمار وجودتها.",
              en: "Raw plant growth regulator. Promotes cell division and lateral branching, improves flowering and fruit set, reduces flower and fruit drop and improves fruit size and quality." } },
    { id: "sodium-nitrophenolate-98-tc", img: "product-sodium-nitrophenolate-98-tc.jpg", cat: "pgr", raw: true,
      name: { ar: "نيتروفينولات صوديوم 98% (خام)", en: "Sodium nitrophenolate 98% (raw)" }, active: "Sodium nitrophenolate", form: "TC 98%",
      formNote: { ar: "", en: "" },
      size: { ar: "25 كجم", en: "25 kg" },
      desc: { ar: "منظم نمو نباتي خام، يزيد سرعة الإنبات ويقوي الجذور والنمو الخضري ويحسن التزهير والعقد وحجم الثمار، ويساعد النبات على تحمل الحرارة والملوحة.",
              en: "Raw plant growth regulator. Speeds germination, strengthens roots and vegetative growth, improves flowering, fruit set and fruit size, and helps the plant tolerate heat and salinity." } }
  ];

  const L = () => (window.i18n ? window.i18n.lang : "ar");
  const T = (k) => (window.i18n ? window.i18n.t(k) : k);
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // ---- live data -------------------------------------------------------
  // The catalogue now lives in the Supabase table `products` (the same one the
  // admin dashboard writes to). STATIC_PRODUCTS above stays as the offline
  // fallback: if the API is unreachable the site shows exactly what it used to.
  const SB_URL = "https://rkznmlznzfwspzbuwkii.supabase.co";
  const SB_KEY = "sb_publishable_zuSGZhOe3-5E3tRnrO1Yyg_v8PqwFmT";
  const CACHE_KEY = "greenraw-products-v1";

  let PRODUCTS = STATIC_PRODUCTS.slice();

  // A DB value wins only when it is actually filled in; an empty or null column
  // means "keep the original text from the static catalogue".
  const pick = (v, fb) => (v === null || v === undefined || v === "") ? fb : v;

  function fromRow(r) {
    const base = STATIC_PRODUCTS.find(p => p.id === r.slug) || {};
    const bn = base.name || {}, bd = base.desc || {}, bf = base.formNote || {}, bs = base.size || {};
    return {
      id: r.slug || r.id,
      img: r.image_url || base.img || null,
      cat: r.category || base.cat || "insecticide",
      name: { ar: pick(r.name, bn.ar) || "", en: pick(r.name_en, bn.en) || pick(r.name, bn.ar) || "" },
      active: pick(r.ingredient, base.active) || "",
      form: pick(r.form, base.form) || "",
      formNote: { ar: pick(r.form_note_ar, bf.ar) || "", en: pick(r.form_note_en, bf.en) || "" },
      size: { ar: pick(r.size_ar, bs.ar) || "", en: pick(r.size_en, bs.en) || "" },
      desc: { ar: pick(r.desc_ar, bd.ar) || "", en: pick(r.desc_en, bd.en) || "" },
      price: Number(r.price) || 0,
      raw: !!r.is_raw,
      pid: r.id || null
    };
  }

  function applyRows(rows) {
    if (!Array.isArray(rows) || !rows.length) return false;
    PRODUCTS = rows.map(fromRow);
    renderFilters(); renderCatalog(); renderFeatured(); renderCart();
    return true;
  }

  function warmCache() {
    try {
      const c = JSON.parse(localStorage.getItem(CACHE_KEY));
      if (c && Array.isArray(c.rows) && c.rows.length && Date.now() - (c.at || 0) < 86400000) applyRows(c.rows);
    } catch (e) {}
  }

  function loadProducts() {
    const url = SB_URL + "/rest/v1/products?select=*&active=eq.true&order=sort_order.asc";
    return fetch(url, { headers: { apikey: SB_KEY, Authorization: "Bearer " + SB_KEY } })
      .then(r => r.ok ? r.json() : Promise.reject(new Error("HTTP " + r.status)))
      .then(rows => {
        if (applyRows(rows)) { try { localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), rows })); } catch (e) {} }
      })
      .catch(() => { /* keep whatever we already show */ });
  }

  const byId = (id) => PRODUCTS.find(p => p.id === id);
  const imgPath = (p) => {
    if (!p.img) return null;
    return /^(https?:)?\/\//.test(p.img) || p.img.charAt(0) === "/" ? p.img : IMG + p.img;
  };
  const priceTag = (p) => (p.price > 0
    ? `<div class="p-price">${p.price.toLocaleString("en-US")} <span>${L() === "ar" ? "جنيه" : "EGP"}</span></div>`
    : "");

  // Cart
  function loadCart() {
    try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) { return []; }
  }
  let cart = loadCart();
  function saveCart() {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {}
    updateBadge();
  }
  function updateBadge() {
    document.querySelectorAll(".badge").forEach(b => {
      b.textContent = cart.length;
      b.setAttribute("data-count", cart.length);
    });
    const fab = document.getElementById("cartFab");
    if (fab) fab.classList.toggle("has-items", cart.length > 0);
  }
  function addToCart(id, qty) {
    const item = cart.find(i => i.id === id);
    if (item) item.qty += qty;
    else cart.push({ id, qty, note: "" });
    saveCart();
    bumpFab();
    toast(T("products.added"));
  }

  // The floating cart button pops when something lands in the cart
  function bumpFab() {
    const fab = document.getElementById("cartFab");
    if (!fab) return;
    fab.classList.remove("bump");
    void fab.offsetWidth;
    fab.classList.add("bump");
    clearTimeout(bumpFab._t);
    bumpFab._t = setTimeout(() => fab.classList.remove("bump"), 480);
  }

  // Floating cart button: only on the products list page, and only when the
  // cart contains at least one item.
  function ensureCartFab() {
    if (!/(^|\/)products\.html$/.test(window.location.pathname)) return;
    if (document.getElementById("cartFab") || !document.getElementById("cartModal")) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "cartFab";
    btn.className = "cart-fab";
    btn.setAttribute("data-i18n-aria", "btn.cart");
    btn.setAttribute("aria-label", T("btn.cart"));
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2.5 3h2.3l2.5 12.1h11.3l2-8.2H6.2"/></svg><span class="badge" data-count="0"></span>';
    btn.addEventListener("click", openCart);
    document.body.appendChild(btn);
    updateBadge();
  }

  function toast(msg) {
    let el = document.getElementById("toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "toast"; el.className = "toast"; el.setAttribute("role", "status");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove("show"), 1800);
  }

  // Card template
  function cardHTML(p) {
    const name = p.name[L()];
    const src = imgPath(p);
    const media = src
      ? `<div class="thumb-wrap"><img class="thumb" src="${src}" alt="${esc(name)}" loading="lazy"></div>`
      : `<div class="img-ph">${esc(T("products.no_image"))}</div>`;
    const variant = p.variant ? `<span class="tag">${esc(T("products.variant"))}</span>` : "";
    return `
      <article class="card product-card reveal">
        ${media}
        <div class="name">${esc(name)}</div>
        ${priceTag(p)}
        <div class="active"><span class="ltr" dir="ltr">${esc(p.active)}</span> · <span class="tag">${esc(p.form)}</span> ${variant}</div>
        <div class="row">
          <button class="btn btn-outline btn-small" data-view="${p.id}">${esc(T("products.view"))}</button>
          <button class="btn btn-small" data-add="${p.id}">${esc(T("products.add"))}</button>
        </div>
      </article>`;
  }

  (function injectPriceCss() {
    const css = ".product-card .p-price{font-weight:700;font-size:1.02rem;margin:2px 0 6px}" +
                ".p-price span{font-size:.72em;font-weight:600;margin-inline-start:4px;opacity:.75}";
    const add = () => { const s = document.createElement("style"); s.textContent = css; document.head.appendChild(s); };
    if (document.head) add(); else document.addEventListener("DOMContentLoaded", add);
  })();

  // Featured on home (fixed picks that have images)
  function renderFeatured() {
    const el = document.getElementById("featuredGrid");
    if (!el) return;
    const picks = ["oxamyl-24-sl", "emamectin-benzoate-5-7-wg", "pyriproxyfen-10-ec", "abamectin-1-8-ec", "deltamethrin-5-ec", "pyridaben-20-ec"];
    el.innerHTML = picks.map(id => byId(id)).filter(Boolean).map(cardHTML).join("");
    observe(el);
  }

  // Catalog page
  let activeCat = (function () {
    try { const c = new URLSearchParams(location.search).get("cat"); return c || "all"; } catch (e) { return "all"; }
  })();
  let query = "";
  function renderCatalog() {
    const grid = document.getElementById("productGrid");
    if (!grid) return;
    const q = query.trim().toLowerCase();
    const list = PRODUCTS.filter(p => {
      if (activeCat !== "all" && p.cat !== activeCat) return false;
      if (!q) return true;
      return [p.name.ar, p.name.en, p.active, p.form].join(" ").toLowerCase().includes(q);
    });
    // Smooth swap: hold the grid height so the page below does not jump, then fade/scale the new cards in
    const swap = grid.dataset.rendered === "1";
    if (swap) { grid.style.minHeight = grid.offsetHeight + "px"; clearTimeout(renderCatalog._t); }
    grid.innerHTML = list.length ? list.map(cardHTML).join("") : `<p class="muted">${esc(T("products.empty"))}</p>`;
    grid.dataset.rendered = "1";
    if (swap) {
      grid.classList.add("swap");
      grid.querySelectorAll(".reveal").forEach((el, i) => { el.style.setProperty("--stagger", Math.min(i, 6) * 25 + "ms"); el.classList.add("visible"); });
      renderCatalog._t = setTimeout(() => { grid.style.minHeight = ""; }, 450);
    } else {
      observe(grid);
    }
  }
  function renderFilters() {
    const wrap = document.getElementById("filters");
    if (!wrap) return;
    const cats = [["all", "cat.all"], ["insecticide", "cat.insecticide"], ["acaricide", "cat.acaricide"], ["fungicide", "cat.fungicide"], ["pgr", "cat.pgr"]];
    wrap.innerHTML = cats.map(([k, key]) =>
      `<button class="chip ${k === activeCat ? "active" : ""}" data-cat="${k}">${esc(T(key))}</button>`).join("");
  }

  // Product modal
  function openProduct(id) {
    const p = byId(id);
    if (!p) return;
    const modal = document.getElementById("productModal");
    const body = document.getElementById("productModalBody");
    const name = p.name[L()];
    const src = imgPath(p);
    const media = src
      ? `<img src="${src}" alt="${esc(name)}">`
      : `<div class="img-ph">${esc(T("products.no_image"))}</div>`;
    body.innerHTML = `
      <div class="modal-grid">
        <div>${media}</div>
        <div>
          <h2 style="font-size:1.4rem">${esc(name)}</h2>
          ${priceTag(p)}
          <p class="muted">${esc(p.desc[L()])}</p>
          <div class="spec">
            <div><span>${esc(T("products.active"))}</span><span dir="ltr" class="ltr">${esc(p.active)}</span></div>
            <div><span>${esc(T("products.form"))}</span><span>${esc(p.form)}${p.formNote[L()] ? " — " + esc(p.formNote[L()]) : ""}</span></div>
            <div><span>${esc(T("products.size"))}</span><span>${p.size ? esc(p.size[L()]) : esc(T("products.size.val"))}</span></div>
          </div>
          <div class="qty-row">
            <label for="modalQty">${esc(T("products.qty.label"))}</label>
            <input id="modalQty" class="qty" type="number" min="1" value="1">
          </div>
          <div style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap">
            <button class="btn" id="modalAdd" data-id="${p.id}">${esc(T("products.modal.add"))}</button>
            <button class="btn btn-outline" id="modalCart">${esc(T("products.modal.open_cart"))}</button>
          </div>
        </div>
      </div>`;
    modal.classList.add("open");
    document.getElementById("modalAdd").addEventListener("click", () => {
      const q = Math.max(1, parseInt(document.getElementById("modalQty").value, 10) || 1);
      addToCart(p.id, q);
    });
    document.getElementById("modalCart").addEventListener("click", () => { closeAll(); openCart(); });
  }

  // Cart modal
  function renderCart() {
    const body = document.getElementById("cartBody");
    if (!body) return;
    if (!cart.length) {
      body.innerHTML = `<p class="cart-empty">${esc(T("products.cart.empty"))}</p>`;
      return;
    }
    const rows = cart.map(item => {
      const p = byId(item.id);
      if (!p) return "";
      const src = imgPath(p);
      const thumb = src ? `<img src="${src}" alt="">` : `<div class="img-ph" style="min-height:64px;padding:4px;font-size:.7rem">${esc(T("products.no_image_short"))}</div>`;
      return `
        <div class="cart-item" data-row="${item.id}">
          ${thumb}
          <div>
            <strong>${esc(p.name[L()])}</strong>
            <div class="muted" style="font-size:.9rem"><span class="ltr" dir="ltr">${esc(p.active)}</span> · ${esc(p.form)}</div>
            <div class="controls">
              <label>${esc(T("products.cart.qty"))}</label>
              <input class="qty" type="number" min="1" value="${item.qty}" data-qty="${item.id}">
            </div>
          </div>
          <button class="btn btn-danger btn-small" data-remove="${item.id}">${esc(T("products.cart.remove"))}</button>
        </div>`;
    }).join("");
    const ar = L() === "ar";
    body.innerHTML = `
      ${rows}
      <div class="field" style="margin-top:16px">
        <label for="orderName">${ar ? "اسمك" : "Your name"}</label>
        <input id="orderName" class="input" type="text" autocomplete="name" placeholder="${ar ? "الاسم اللي نتواصل بيه" : "Name we can reach you with"}" value="${esc(orderNameValue)}">
      </div>
      <div class="field">
        <label for="orderPhone">${ar ? "رقم الموبايل" : "Mobile number"}</label>
        <input id="orderPhone" class="input" type="tel" inputmode="tel" autocomplete="tel" placeholder="01xxxxxxxxx" value="${esc(orderPhoneValue)}">
      </div>
      <div class="field">
        <label for="orderGov">${ar ? "المحافظة (اختياري)" : "Governorate (optional)"}</label>
        <input id="orderGov" class="input" type="text" placeholder="${ar ? "مثال: المنوفية" : "e.g. Menoufia"}" value="${esc(orderGovValue)}">
      </div>
      <div class="field">
        <label for="orderNote">${esc(T("products.cart.note"))}</label>
        <textarea id="orderNote" class="textarea" placeholder="${esc(T("products.cart.note.ph"))}">${esc(orderNoteValue)}</textarea>
      </div>
      <p id="orderErr" style="display:none;color:#e0705f;font-size:.92rem;margin:0 0 10px"></p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:space-between">
        <button class="btn btn-outline btn-small" id="clearCart">${esc(T("products.cart.clear"))}</button>
        <button class="btn" id="sendOrder">${esc(T("products.cart.send"))}</button>
      </div>`;
  }
  let orderNoteValue = "";
  let orderNameValue = "";
  let orderPhoneValue = "";
  let orderGovValue = "";

  function openCart() {
    renderCart();
    document.getElementById("cartModal").classList.add("open");
    document.body.classList.add("cart-open");
  }

  function buildOrderMessage(note, code, name, phone) {
    const base = new URL(document.baseURI);
    const lines = [];
    const arMsg = L() === "ar";
    if (arMsg) {
      lines.push("مرحباً GreenRaw، أريد طلب المنتجات التالية:");
    } else {
      lines.push("Hello GreenRaw, I would like to order the following products:");
    }
    lines.push("");
    if (code) lines.push((arMsg ? "رقم الطلب: " : "Order no.: ") + code);
    if (name) lines.push((arMsg ? "الاسم: " : "Name: ") + name);
    if (phone) lines.push((arMsg ? "الموبايل: " : "Phone: ") + phone);
    if (code || name || phone) lines.push("");
    cart.forEach((item, i) => {
      const p = byId(item.id);
      if (!p) return;
      const src = imgPath(p);
      const imgUrl = src ? new URL(src, base).href : (L() === "ar" ? "بدون صورة حالياً" : "No image yet");
      if (L() === "ar") {
        lines.push(`${i + 1}. ${p.name.ar}`);
        lines.push(`   المادة الفعالة: ${p.active} | الفورميوليشن: ${p.form}`);
        lines.push(`   الكمية: ${item.qty}`);
        lines.push(`   صورة المنتج: ${imgUrl}`);
      } else {
        lines.push(`${i + 1}. ${p.name.en}`);
        lines.push(`   Active: ${p.active} | Formulation: ${p.form}`);
        lines.push(`   Quantity: ${item.qty}`);
        lines.push(`   Product image: ${imgUrl}`);
      }
      lines.push("");
    });
    if (note && note.trim()) {
      lines.push(L() === "ar" ? `ملاحظات: ${note.trim()}` : `Notes: ${note.trim()}`);
    }
    return lines.join("\n");
  }

  function sendOrder() {
    if (!cart.length) return;
    const ar = L() === "ar";
    const val = (id) => { const el = document.getElementById(id); return el ? el.value : ""; };
    orderNoteValue = val("orderNote");
    orderNameValue = val("orderName").trim();
    orderPhoneValue = val("orderPhone").trim();
    orderGovValue = val("orderGov").trim();
    const errEl = document.getElementById("orderErr");
    const showErr = (m) => { if (errEl) { errEl.textContent = m; errEl.style.display = "block"; } };
    if (!orderNameValue) { showErr(ar ? "اكتب اسمك الأول." : "Please write your name."); return; }
    if (!/^[0-9+\s()-]{7,}$/.test(orderPhoneValue)) { showErr(ar ? "اكتب رقم موبايل صح." : "Please write a valid mobile number."); return; }
    if (errEl) errEl.style.display = "none";

    // Open the WhatsApp tab now, inside the click, so the browser does not block it.
    const wa = window.open("", "_blank");
    const btn = document.getElementById("sendOrder");
    const label = btn ? btn.textContent : "";
    if (btn) { btn.disabled = true; btn.textContent = ar ? "بيبعت…" : "Sending…"; }
    const goWhatsApp = (code) => {
      const msg = buildOrderMessage(orderNoteValue, code, orderNameValue, orderPhoneValue);
      const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
      if (wa && !wa.closed) wa.location.href = url; else window.open(url, "_blank", "noopener");
      if (btn) { btn.disabled = false; btn.textContent = label; }
    };

    const items = cart.map(i => {
      const p = byId(i.id);
      return { product_id: (p && p.pid) || null, qty: Math.max(1, Number(i.qty) || 1), name: p ? p.name.ar : "" };
    });

    fetch(SB_URL + "/rest/v1/rpc/create_order", {
      method: "POST",
      headers: { apikey: SB_KEY, Authorization: "Bearer " + SB_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({
        p_name: orderNameValue, p_phone: orderPhoneValue, p_gov: orderGovValue,
        p_address: null, p_notes: orderNoteValue.trim() || null, p_items: items
      })
    })
      .then(r => r.ok ? r.json() : r.text().then(t => Promise.reject(new Error(t || ("HTTP " + r.status)))))
      .then(code => {
        const saved = typeof code === "string" ? code : "";
        // الطلب اتسجل خلاص: نفضي السلة عشان مايتكررش
        cart = [];
        saveCart();
        renderCart();
        closeAll();
        toast(ar ? ("طلبك اتسجل: " + saved) : ("Order saved: " + saved));
        goWhatsApp(saved);
      })
      .catch(err => {
        console.warn("order not saved to the dashboard", err);
        toast(ar ? "مش اتسجل في اللوحة — واتساب هيفتح عادي" : "Not saved to the dashboard — WhatsApp still opens");
        goWhatsApp("");
      });
  }

  function closeAll() {
    document.querySelectorAll(".overlay.open").forEach(o => o.classList.remove("open"));
    document.body.classList.remove("cart-open");
  }

  // Scroll reveal
  let io = null;
  function observe(root) {
    const els = (root || document).querySelectorAll(".reveal:not(.visible)");
    if (!("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("visible")); return; }
    if (!io) {
      io = new IntersectionObserver(entries => {
        // Stagger items that enter together (max 5 steps) so a grid ripples in instead of popping
        entries.filter(en => en.isIntersecting).forEach((en, i) => {
          if (!en.target.classList.contains("d1") && !en.target.classList.contains("d2") && !en.target.classList.contains("d3")) {
            en.target.style.setProperty("--stagger", Math.min(i, 5) * 60 + "ms");
          }
          en.target.classList.add("visible");
          io.unobserve(en.target);
        });
      }, { threshold: 0.12 });
    }
    els.forEach(e => io.observe(e));
  }
  window.observeReveal = observe;

  // Events (delegated)
  document.addEventListener("click", (e) => {
    const add = e.target.closest("[data-add]");
    if (add) return addToCart(add.dataset.add, 1);
    const view = e.target.closest("[data-view]");
    if (view) return openProduct(view.dataset.view);
    const chip = e.target.closest("[data-cat]");
    if (chip) { activeCat = chip.dataset.cat; renderFilters(); renderCatalog(); return; }
    const rem = e.target.closest("[data-remove]");
    if (rem) {
      cart = cart.filter(i => i.id !== rem.dataset.remove);
      saveCart(); renderCart(); toast(T("products.removed")); return;
    }
    if (e.target.id === "clearCart") { cart = []; saveCart(); renderCart(); return; }
    if (e.target.id === "sendOrder" || e.target.closest("#sendOrder")) return sendOrder();
    if (e.target.id === "openCartBtn" || e.target.closest("#openCartBtn")) return openCart();
    const closer = e.target.closest("[data-close]");
    if (closer || e.target.classList.contains("overlay")) return closeAll();
  });
  document.addEventListener("input", (e) => {
    if (e.target.id === "productSearch") { query = e.target.value; renderCatalog(); }
    // Keep the order note in memory: the cart re-renders after any remove/qty change
    // and used to redraw the textarea empty, wiping whatever the customer had typed.
    if (e.target.id === "orderNote") { orderNoteValue = e.target.value; return; }
    if (e.target.id === "orderName") { orderNameValue = e.target.value; return; }
    if (e.target.id === "orderPhone") { orderPhoneValue = e.target.value; return; }
    if (e.target.id === "orderGov") { orderGovValue = e.target.value; return; }
    if (e.target.dataset && e.target.dataset.qty) {
      const item = cart.find(i => i.id === e.target.dataset.qty);
      if (item) { item.qty = Math.max(1, parseInt(e.target.value, 10) || 1); saveCart(); }
    }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeAll(); });

  document.addEventListener("langchange", () => {
    renderFilters(); renderCatalog(); renderFeatured(); renderCart();
    const s = document.getElementById("productSearch");
    if (s) s.setAttribute("placeholder", T("products.search"));
  });

  document.addEventListener("DOMContentLoaded", () => {
    ensureCartFab();
    updateBadge();
    warmCache();
    renderFilters();
    renderCatalog();
    renderFeatured();
    loadProducts();
    const cartBtn = document.getElementById("cartBtn");
    if (cartBtn) cartBtn.addEventListener("click", openCart);
  });

  window.GreenRaw = {
    PRODUCTS, WA_NUMBER, addToCart,
    setCat(c) { activeCat = c || "all"; renderFilters(); renderCatalog(); }
  };
})();
