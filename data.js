/* بيانات منصة عمارة علي عطار — تُحدَّث عند كل إيراد أو مصروف جديد
   g:"A" = تدخل فيها نهى (تُقسم على ٥)   g:"B" = لا تدخل فيها نهى (تُقسم على ٤)
   due:[شهر,يوم] هجري — d: تاريخ ميلادي (يُحوَّل للهجري تلقائياً) — h: تاريخ هجري مكتوب */
window.DATA = {
  public: true, contacts: "https://docs.google.com/document/d/1_sUksl4Q8V2f70dyamSRVhJ9Fgcxxea5RKca6QyWkvw/edit",
  files: {"gmc-black-ins.jpg": "https://drive.google.com/file/d/1ePtYWZNDKx4WQHdtJju0eFpgt8yzkZKy/view", "elevator-900-1447.jpg": "https://drive.google.com/file/d/1xyWGQmy0ra8uOZ7BW8Ws0bgSfNYryqOS/view", "faucet-170.jpg": "https://drive.google.com/file/d/1tJgJEpGCzKJ6B71e5E_QKPIDFm-kePsl/view", "elevator-transfer-1.jpg": "https://drive.google.com/file/d/1OdZa65eFWLUlKBNsKaZBujeQYTsRKP1O/view", "elevator-voucher.jpg": "https://drive.google.com/file/d/1z2O4bogQfjL5mzzw1hVGHMJQT-T2zqIn/view", "elevator-contract-1.jpg": "https://drive.google.com/file/d/18unxToKM1nXGUuio3FF4iG-YOsYaQ-aL/view", "elevator-contract-2.jpg": "https://drive.google.com/file/d/18unxToKM1nXGUuio3FF4iG-YOsYaQ-aL/view", "roof-apt4-1.jpg": "https://drive.google.com/file/d/1ajM60JieaJuGWEDMxeD0tLCTyK_qVkbO/view", "father-2000-1.jpg": "https://drive.google.com/file/d/1LzA232bTlIEXhaM9qmQQU1mMI2ceF9QQ/view", "curtains-1.jpg": "https://drive.google.com/file/d/1N5dV-oKL2s7x2uvpI_k7XI8NB-4dDroj/view", "share-3700-1.jpg": "https://drive.google.com/file/d/13_XhpDpvhsHO78FDkiTxNDocwHOGrPxI/view", "elec-m5-1.jpg": "https://drive.google.com/file/d/1WMA54TOdi39ECsJZhOo-UVetawyH60JV/view", "elec-m5-2.jpg": "https://drive.google.com/file/d/1WMA54TOdi39ECsJZhOo-UVetawyH60JV/view", "elec-m5-3.jpg": "https://drive.google.com/file/d/1WMA54TOdi39ECsJZhOo-UVetawyH60JV/view", "bills-m1.jpg": "https://drive.google.com/file/d/1JX0rq-HBNF-A_lOgrtzLQx52wO4pV3om/view", "bills-m2.jpg": "https://drive.google.com/file/d/1Ni6aLMBGvzhiZFUNQBq5mhEU6pFkOJ-2/view", "bills-m3.jpg": "https://drive.google.com/file/d/1kZzx8FVsv54ouK-sgO0Inadmw7Qi1pXj/view", "bills-m4.jpg": "https://drive.google.com/file/d/1i9e3pseneLSU-Z4hs04LlTdspDdynlPY/view", "bills-m5.jpg": "https://drive.google.com/file/d/1WpyIxza8DJJhRHWLkTg81LWNe6Z4OZrt/view", "bills-m6.jpg": "https://drive.google.com/file/d/1deH0o-mvxLmGLpBfdDUttZO9Rlur2OEL/view", "barq-115.jpg": "https://drive.google.com/file/d/1uVuEXUqf4SnhKts-Jtt3pZLH-X8eHAZz/view", "stmt-1.jpg": "https://drive.google.com/file/d/1cNe4XuTMFf0XDOz9SlKuFVi_Qx-xFI5P/view", "stmt-2.jpg": "https://drive.google.com/file/d/10qd5XKDzsB1rJltzjlUaLbjQ5ML1Fj43/view", "stmt-3.jpg": "https://drive.google.com/file/d/1BQndjgM47K8M7IwPXqR10466TiBAkKau/view", "stmt-4.jpg": "https://drive.google.com/file/d/15YWNAJ7XVjRfMuQGHlUFA7jCE_Fkp6x2/view", "stmt-5.jpg": "https://drive.google.com/file/d/16VTJZI0B_OP57gH5MPKWvaO02XtjtcAM/view", "stmt-6.jpg": "https://drive.google.com/file/d/1t4RRtWJUMEr8m7D0wcN_lcZ90pshVbc6/view", "walid-ejar-1.jpg": "https://drive.google.com/file/d/1t8g_lH60MLGJqkikf-GBOhBWF1FnzHO6/view", "walid-500-1.jpg": "https://drive.google.com/file/d/1wSfuYoIy4K7SdxBK1L9woZbiJqFKBVe_/view", "walid-ejar-2.jpg": "https://drive.google.com/file/d/17AWZZeqPBOFUbzJder4gxKpeCItmzxSY/view", "walid-ejar-3.jpg": "https://drive.google.com/file/d/1lvFSftiQs0xlJrZttIxeMFOYRBs2UYMM/view", "ibrahim-1000.jpg": "https://drive.google.com/file/d/1UQnbNQWKoAWU-49ezkHl9C6pv0W0Ohgs/view", "walid-500-2.jpg": "https://drive.google.com/file/d/1afRaRKqwc8Tx3JpTxQMg8Z9OsVSNaZX4/view", "meters-sheet.jpg": "https://drive.google.com/file/d/1v5SBgRCWoDzsMDdMLnCFTZSshFskNUR7/view", "sec-accounts.jpg": "https://drive.google.com/file/d/14PSpG3ZTXltqg7tFRfLgmXRheLOkd8ff/view"},
  updated: "2026-12-15",
  drive: {
    root: "https://drive.google.com/drive/folders/1MLgBAsTeFGkQlJkw48Fby7OhH4hVJNg7",
    1447: "https://drive.google.com/drive/folders/14D5iQ5tUoAE5Qoz0mG-UtDVJ5rLz0MRN",
    1448: "https://drive.google.com/drive/folders/1BeD-k0v5v3njDgZnnQPQIOPh4RTysG_w",
    tenants: "https://drive.google.com/drive/folders/1kYqYjWz25MZ2iSFKub9wmTuoHkgYHgxF"
  },
  sisters: [
    { id: "nisreen", name: "نسرين عطار" },
    { id: "nahid", name: "ناهد عطار", role: "القائمة بأعمال الإيجارات" },
    { id: "noha", name: "نهى عطار", noB: true },
    { id: "heba", name: "هبة عطار" },
    { id: "hanouf", name: "هنوف عطار" }
  ],
  apartments: [
    { n: 1, floor: 1, tenant: "هدى تيجاني", phone: "", ph4: "1411", contact: "هدى تيجاني", contract: "عقد إلكتروني" },
    { n: 2, floor: 1, tenant: "نورة شعيب", phone: "", ph4: "7495", contact: "نورا علي شعيب", contract: "عقد إلكتروني" },
    { n: 3, floor: 2, tenant: "عبد الرحمن موسى", phone: "", ph4: "8992", contact: "عبد الرحمن الصومالي", contract: "عقد إلكتروني" },
    { n: 4, floor: 2, tenant: "فايزة محمد", phone: "", ph4: "6868", contact: "عثمان أبكر — أم تركي", contract: "عقد إلكتروني" },
    { n: 5, floor: 3, tenant: "وليد المدايني", phone: "", ph4: "1499", contact: "وليد المدايني", contract: "عقد إلكتروني" },
    { n: 6, floor: 3, tenant: "إبراهيم نوري", phone: "", ph4: "6002", contact: "رويدة (الجيران في العمارة)", contract: "عقد إلكتروني" }
  ],
  years: {
    1447: {
      billsCounted: false, // فواتير ١٤٤٧ مدرجة كمجاميع داخل قوائم المنصرفات
      carryIn: 0,
      rents: [
        { apt: 1, annual: 16000, inst: [{ due: [4, 1], amount: 8000, paid: 8000, note: "٨٠٠٠ للمصعد والباقي مع نهى" }, { due: [10, 1], amount: 8000, paid: 8000 }] },
        { apt: 2, annual: 17000, inst: [{ due: [1, 1], amount: 8500, paid: 8500, note: "مع نهى" }, { due: [7, 1], amount: 8500, paid: 0, note: "مؤشّرة (x) في الجدول" }] },
        { apt: 3, annual: 15000, inst: [{ due: [1, 30], amount: 7500, paid: 7500 }, { due: [7, 30], amount: 7500, paid: 7500 }] },
        { apt: 4, annual: 16000, inst: [{ due: [5, 1], amount: 8000, paid: 8000 }, { due: [11, 1], amount: 8000, paid: 8000 }] },
        { apt: 5, annual: 16000, inst: [{ due: [1, 1], amount: 5334, paid: 5334 }, { due: [5, 1], amount: 5334, paid: 5334 }, { due: [9, 1], amount: 5332, paid: 5332 }] },
        { apt: 6, annual: 18000, inst: [{ due: [6, 10], amount: 9000, paid: 9000 }, { due: [12, 10], amount: 9000, paid: 9000, note: "سُددت متأخرة: ٩٠٠٠ عبر منصة إيجار (١٠ محرم ١٤٤٨) ووصل ٨٨٧٥ (١٣ محرم ١٤٤٨)" }] }
      ],
      expenses: [
        { g: "A", amt: 800, h: "١١ صفر", p: "تقرير مساحي لإصدار صك إلكتروني لبيت الطائف", cat: "أخرى" },
        { g: "A", amt: 2000, h: "٢٨ صفر", p: "حول الوالد علي عطار", cat: "الوالد" },
        { g: "A", amt: 1600, h: "٢٨ صفر", p: "تصليحات غرفة الحوش", cat: "الحوش" },
        { g: "A", amt: 520, h: "٢٦ ربيع الأول", p: "صيانة الحمام في شقة وليد المدايني", cat: "شقق الإيجار" },
        { g: "A", amt: 49, h: "", p: "رفع التقرير المساحي لمنصة بلدي", cat: "أخرى" },
        { g: "A", amt: 6325, h: "طوال العام", p: "مجموع فواتير المياه ١٤٤٧", cat: "المياه" },
        { g: "A", amt: 3261, h: "طوال العام", p: "مجموع كهرباء الخدمات والمصعد ١٤٤٧", cat: "المصعد والخدمات" },
        { g: "A", amt: 1200, h: "رمضان", p: "تبديل قطعة قديمة في المصعد", cat: "المصعد والخدمات" },
        { g: "A", amt: 2000, h: "٣ جمادى الأولى", p: "عقد صيانة المصعد", cat: "المصعد والخدمات" },
        { g: "A", amt: 100, h: "٣ جمادى الأولى", p: "فك وتوريد وتركيب كرسي ثقل في المصعد", cat: "المصعد والخدمات" },
        { g: "A", amt: 2000, h: "", p: "أول صيانة للمصعد", cat: "المصعد والخدمات" },
        { g: "A", amt: 1338, h: "", p: "مصروفات من نهى للعمارة", cat: "أخرى" },
        { g: "A", amt: 3000, h: "", p: "احتياط للسنة القادمة ١٤٤٨", cat: "احتياط" },
        { g: "A", amt: 125, d: "2026-06-28", p: "فرق ما وصل من منصة إيجار عن دفعة إبراهيم نوري المتأخرة لعام ١٤٤٧ (دفع ٩٠٠٠ ووصل ٨٨٧٥)", cat: "رسوم منصة إيجار" },
        { g: "B", amt: 690, h: "٥ ربيع الأول", p: "تأمين الفورد", cat: "سيارات الوالد" },
        { g: "B", amt: 627, h: "٥ ربيع الأول", p: "تأمين الجمس الرصاصي", cat: "سيارات الوالد" },
        { g: "B", amt: 633, d: "2025-07-14", p: "تأمين الجمس الأسود (ضد الغير، سنة من ١٥/٧/٢٠٢٥) — المبلغ ٦٣٢٫٥٠", cat: "سيارات الوالد", inv: ["gmc-black-ins.jpg"] },
        { g: "B", amt: 4300, h: "", p: "تكملة دين هنوف", cat: "أخرى" },
        { g: "B", amt: 8341, h: "طوال العام", p: "مجموع كهرباء الملحق ١٤٤٧", cat: "كهرباء الدورين" },
        { g: "B", amt: 8568, h: "طوال العام", p: "مجموع كهرباء الصوالين ١٤٤٧", cat: "كهرباء الدورين" }
      ],
      pending: [
        { amt: 900, d: "2025-07-13", p: "سند قبض المصعد: ٣٠٠ قيمة سيرين للمصعد وتركيبهما + ٦٠٠ المتبقي من عقد المصعد ١٤٤٦ — غير موجود في جدول ١٤٤٧، هل يُضاف؟", inv: ["elevator-900-1447.jpg"] },
        { amt: 170, d: "2025-06-30", p: "خلاط مطبخ جداري (صدى المآذن) — غير موجود في جدول ١٤٤٧، لأي شقة؟ وهل يُضاف؟", inv: ["faucet-170.jpg"] }
      ],
      bills: [
        { m: 1, paid: "2026-07-15", mulhaq: 859, sawaleen: 1058, elevator: 219, water: 2295 },
        { m: 2, paid: "2026-08-09", mulhaq: 972, sawaleen: 1148, elevator: 264, water: 0 },
        { m: 3, paid: "2026-09-17", mulhaq: 645, sawaleen: 1215, elevator: 222, water: 0 },
        { m: 4, paid: "2026-10-26", mulhaq: 685, sawaleen: 1190, elevator: 249, water: 2359 },
        { m: 5, paid: "2026-11-15", mulhaq: 815, sawaleen: 1015, elevator: 356, water: 0 },
        { m: 6, mulhaq: 607, sawaleen: 776, elevator: 248, water: 0 },
        { m: 7, mulhaq: 415, sawaleen: 652, elevator: 201, water: 553 },
        { m: 8, mulhaq: 314, sawaleen: 123, elevator: 172, water: 874 },
        { m: 9, mulhaq: 331, sawaleen: 157, elevator: 164, water: 428 },
        { m: 10, mulhaq: 416, sawaleen: 167, elevator: 199, water: 777 },
        { m: 11, mulhaq: 435, sawaleen: 157, elevator: 193, water: 752 },
        { m: 12, mulhaq: 482, sawaleen: 228, elevator: 246, water: 417 },
        { m: 13, mulhaq: 1365, sawaleen: 682, elevator: 528, water: 229 }
      ]
    },
    1448: {
      billsCounted: true,
      carryIn: 3000, // احتياط مرحّل من ١٤٤٧
      rents: [
        { apt: 1, annual: 18000, inst: [{ due: [4, 1], amount: 9000, paid: 0 }, { due: [10, 1], amount: 9000, paid: 0 }] },
        { apt: 2, annual: 19000, inst: [{ due: [1, 1], amount: 9500, paid: 0 }, { due: [7, 1], amount: 9500, paid: 0 }] },
        { apt: 3, annual: 17000, inst: [{ due: [1, 30], amount: 8500, paid: 8500, note: "حوالة فورية ٨٥٠٠ (٣ محرم) — مرجّح أنها من عبد الرحمن، بانتظار الإيصال" }, { due: [7, 30], amount: 8500, paid: 8200, note: "دُفعت مقدماً: ٧٧٠٠ حوالة (٢٠ صفر) + ٥٠٠ حوالة (٩ ربيع الأول) — باقي ٣٠٠" }] },
        { apt: 4, annual: 18000, inst: [{ due: [5, 1], amount: 9000, paid: 9000, note: "حوالة ١٧ جمادى الأولى ١٤٤٨هـ" }, { due: [11, 1], amount: 9000, paid: 0 }] },
        { apt: 5, annual: 18000, inst: [{ due: [1, 1], amount: 4500, paid: 4500, note: "٤٠٠٠ عبر منصة إيجار (١٩ محرم) + ٥٠٠ حوالة خارج المنصة (٣ صفر)", inv: ["walid-ejar-1.jpg", "walid-500-1.jpg"] }, { due: [4, 1], amount: 4500, paid: 4500, note: "٤٠٠٠ عبر منصة إيجار (١٤ ربيع الآخر) + ٥٠٠ حوالة خارج المنصة (٣ جمادى الأولى)", inv: ["walid-ejar-2.jpg", "walid-500-2.jpg"] }, { due: [7, 1], amount: 4500, paid: 4000, note: "٤٠٠٠ عبر منصة إيجار (١٧ رجب، سند ٤٩٧٩٨٦٩٠) — يتبقى ٥٠٠ حوالة خارج المنصة", inv: ["walid-ejar-3.jpg"] }, { due: [10, 1], amount: 4500, paid: 0, note: "٤٠٠٠ عبر منصة إيجار + ٥٠٠ حوالة خارج المنصة" }] },
        { apt: 6, annual: 20000, inst: [{ due: [6, 10], amount: 10000, paid: 10000, note: "دفع ٩٠٠٠ (٦ رجب ١٤٤٨) + ١٠٠٠ حوالة الراجحي (١٩ رجب ١٤٤٨) — اكتملت", inv: ["ibrahim-1000.jpg"] }, { due: [12, 10], amount: 10000, paid: 0 }] }
      ],
      expenses: [
        { g: "A", amt: 2000, d: "2026-11-12", p: "عقد صيانة المصعد السنوي رقم ١٠٦٩ — مؤسسة بيت الخبرة (من ١٦ جمادى الأولى ١٤٤٨هـ إلى ٢٦ جمادى الأولى ١٤٤٩هـ)", cat: "المصعد والخدمات",
          inv: ["elevator-transfer-1.jpg"], pics: ["elevator-voucher.jpg"], docs: ["elevator-contract-1.jpg", "elevator-contract-2.jpg"] },
        { g: "A", amt: 1000, d: "2026-10-28", p: "إصلاح سقف شقة ٤ (الصومالي)", cat: "شقق الإيجار", inv: ["roof-apt4-1.jpg"] },
        { g: "A", amt: 250, d: "2026-07-05", p: "فرق ما وصل من منصة إيجار عن دفعة وليد ١ (دفع ٤٠٠٠ ووصل ٣٧٥٠)", cat: "رسوم منصة إيجار", inv: ["walid-ejar-1.jpg"] },
        { g: "A", amt: 125, d: "2026-09-27", p: "فرق ما وصل من منصة إيجار عن دفعة وليد ٢ (دفع ٤٠٠٠ ووصل ٣٨٧٥)", cat: "رسوم منصة إيجار", inv: ["walid-ejar-2.jpg"] },
        { g: "B", amt: 2000, d: "2026-07-26", p: "حول الوالد", cat: "الوالد", inv: ["father-2000-1.jpg"] },
        { g: "B", amt: 500, d: "2026-11-05", p: "ستائر الصالون", cat: "الدورين", inv: ["curtains-1.jpg"] }
      ],
      bills: [
        { m: 1, mulhaq: 824.02, sawaleen: 465.04, elevator: 300.35, water: 723.73, inv: ["bills-m1.jpg"] },
        { m: 2, mulhaq: 595.94, sawaleen: 240.76, elevator: 187.94, water: 606.53, inv: ["bills-m2.jpg"] },
        { m: 3, mulhaq: 272.07, sawaleen: 67.06, elevator: 88.48, water: 563.44, inv: ["bills-m3.jpg"] },
        { m: 4, mulhaq: 506.38, sawaleen: 205.99, elevator: 220.10, water: 710.10, inv: ["bills-m4.jpg"] },
        { m: 5, mulhaq: 616.32, sawaleen: 231.25, elevator: 193.11, water: 0, waterHeld: 2111.54, inv: ["elec-m5-1.jpg", "elec-m5-2.jpg", "elec-m5-3.jpg", "bills-m5.jpg"] },
        { m: 6, paid: "2026-12-15", mulhaq: 537.26, sawaleen: 213.67, elevator: 152.86, water: 0, waterHeld: 1343.25, inv: ["bills-m6.jpg"] }
      ],
      waterNote: "فاتورتا المياه لشهري ٥ و٦ فيهما خطأ مع شركة المياه ولم تُسددا، ولا تُخصم قيمتهما من الإيجار حتى يُحل الخطأ.",
      pending: [
        { amt: 3700, d: "2026-09-24", p: "تحويل «نصيب البنات ١٤٤٧ لصيانة الدورين» — هل يُحسب توزيعاً لنصيب ١٤٤٧ أم مصروفاً على الدورين؟", inv: ["share-3700-1.jpg"] },
        { amt: 115, d: "2026-08-21", p: "تحويل برق إلى هنوف عطار — ما الغرض؟", inv: ["barq-115.jpg"] }
      ]
    }
  },
  // كشف حساب العمارة (الراجحي) — q:true = بانتظار تحديد الغرض
  statement: {
    opening: 36774.67, asOf: "2026-11-15",
    imgs: ["stmt-1.jpg","stmt-2.jpg","stmt-3.jpg","stmt-4.jpg","stmt-5.jpg","stmt-6.jpg"],
    rows: [
      { d: "2026-06-18", amt: 8500, t: "إيجار شقة ٣ — عبد الرحمن موسى: الدفعة ١ (مرجّح)", ok: "مُدرج في الإيجارات" },
      { d: "2026-06-28", amt: 8875, t: "إيجار شقة ٦ — إبراهيم نوري: الدفعة ٢ لعام ١٤٤٧ (متأخرة) عبر منصة إيجار (دفع ٩٠٠٠ ووصل ٨٨٧٥)", ok: "مُدرج في الإيجارات" },
      { d: "2026-07-05", amt: 3750, t: "إيجار شقة ٥ — وليد: الدفعة ١ عبر منصة إيجار (دفع ٤٠٠٠ ووصل ٣٧٥٠)", ok: "مُدرج في الإيجارات" },
      { d: "2026-07-08", amt: -14080, t: "حوالة فورية صادرة", q: true },
      { d: "2026-07-08", amt: -10640, t: "حوالة فورية صادرة", q: true },
      { d: "2026-07-10", amt: -10640, t: "حوالة فورية صادرة", q: true },
      { d: "2026-07-11", amt: -10640, t: "حوالة فورية صادرة", q: true },
      { d: "2026-07-11", amt: -4.6, t: "رسوم ٤ حوالات فورية (٤ × ١٫١٥)" },
      { d: "2026-07-15", amt: -2313.14, t: "فواتير شهر محرم (الملحق، الصوالين، المصعد، المياه)", ok: "مُدرجة في الكهرباء والمياه" },
      { d: "2026-07-17", amt: 500, t: "إيجار شقة ٥ — وليد: ٥٠٠ خارج المنصة للدفعة ١", ok: "مُدرج في الإيجارات" },
      { d: "2026-07-26", amt: -2000, t: "حول الوالد", ok: "مُدرج في المنصرفات" },
      { d: "2026-08-03", amt: 7700, t: "إيجار شقة ٣ — عبد الرحمن موسى: الدفعة ٢ (جزء)", ok: "مُدرج في الإيجارات" },
      { d: "2026-08-09", amt: -1631.17, t: "فواتير شهر صفر", ok: "مُدرجة في الكهرباء والمياه" },
      { d: "2026-08-21", amt: -115, t: "تحويل برق إلى هنوف", q: true },
      { d: "2026-08-22", amt: 500, t: "إيجار شقة ٣ — عبد الرحمن موسى: الدفعة ٢ (جزء)", ok: "مُدرج في الإيجارات" },
      { d: "2026-09-17", amt: -991.05, t: "فواتير شهر ربيع الأول", ok: "مُدرجة في الكهرباء والمياه" },
      { d: "2026-09-24", amt: -3701.15, t: "نصيب البنات ١٤٤٧ لصيانة الدورين (مع الرسوم)", q: true },
      { d: "2026-09-27", amt: 3875, t: "إيجار شقة ٥ — وليد: الدفعة ٢ عبر منصة إيجار (دفع ٤٠٠٠ ووصل ٣٨٧٥)", ok: "مُدرج في الإيجارات" },
      { d: "2026-10-07", amt: -150, t: "عملية تحويل داخلية صادرة", q: true },
      { d: "2026-10-14", amt: 500, t: "إيجار شقة ٥ — وليد: ٥٠٠ خارج المنصة للدفعة ٢", ok: "مُدرج في الإيجارات" },
      { d: "2026-10-26", amt: -1642.57, t: "فواتير شهر ربيع الآخر", ok: "مُدرجة في الكهرباء والمياه" },
      { d: "2026-10-28", amt: -1000, t: "إصلاح سقف شقة ٤", ok: "مُدرج في المنصرفات" },
      { d: "2026-10-28", amt: 9000, t: "إيجار شقة ٤ — فايزة محمد", ok: "مُدرج في الإيجارات" },
      { d: "2026-11-05", amt: -500, t: "ستائر الصالون", ok: "مُدرج في المنصرفات" },
      { d: "2026-11-12", amt: -2000, t: "عقد صيانة المصعد", ok: "مُدرج في المنصرفات" },
      { d: "2026-11-15", amt: -1040.68, t: "كهرباء شهر جمادى الأولى (المياه معلّقة)", ok: "مُدرجة في الكهرباء والمياه" }
    ]
  },
  // عدادات الكهرباء (من ورقة العدادات وتطبيق السعودية للكهرباء)
  meters: {
    imgs: ["meters-sheet.jpg", "sec-accounts.jpg"],
    note: "سعة القاطع ١٠٠ — خدمة العداد ١٥",
    rows: [
      { who: "الخدمات والمصعد", floor: "—", acc: "•••4488", src: "معتمد من تطبيق السعودية للكهرباء", box: 5, pay: "حساب العمارة — تدخل فيها نهى", active: true },
      { who: "الملحق (شقة ٨)", floor: "الدور الرابع", acc: "•••4577", src: "معتمد من تطبيق السعودية للكهرباء", box: 3, pay: "حساب العمارة — لا تدخل فيها نهى", active: true },
      { who: "الصوالين (شقة ٧)", floor: "الدور الثالث", acc: "•••7373", src: "معتمد من تطبيق السعودية للكهرباء", box: 1, pay: "حساب العمارة — لا تدخل فيها نهى", active: true },
      { who: "شقة ٦ — إبراهيم نوري", floor: "الدور الثاني", acc: "•••5157", box: 2, pay: "المستأجر", active: true, note: "أرسل إبراهيم نوري الرقم القديم بنفسه (٢٩ ربيع الأول ١٤٤٧هـ)، وأرسلت رويدة الرقم الجديد (٢ جمادى الآخرة ١٤٤٨هـ)" },
      { who: "شقة ٥ — وليد المدايني", floor: "الدور الثاني", acc: "•••0500", box: 4, pay: "المستأجر" },
      { who: "شقتا ٣ و٤ (عداد وحساب مشترك)", floor: "الدور الأول", acc: "•••4540", box: 6, pay: "المستأجران", active: true },
      { who: "شقة ٢ — نورة شعيب", floor: "الدور الأرضي", acc: "•••2660", box: 8, pay: "المستأجر" },
      { who: "شقة ١ — هدى تيجاني", floor: "الدور الأرضي", acc: "•••2511", box: 7, pay: "المستأجر", active: true, note: "تذكير من الكهرباء في ٢٠ جمادى الأولى ١٤٤٨هـ بفاتورة غير مسددة ٧٥٩٫٥٨ ر.س (على المستأجر)" }
    ]
  },
  // التوزيعات الفعلية لكل أخت: { y:1447, who:"noha", amt:0, d:"", note:"" }
  distributions: []
};
