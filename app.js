const categories = [
  { id: "hot", en: "Hot drinks", ar: "مشروبات ساخنة" },
  { id: "traditional", en: "Turkish Coffee", ar: "قهوة تركي" },
  { id: "espresso", en: "Espresso-Based Hot Drinks", ar: "إسبريسو" },
  { id: "iced", en: "Iced Coffee & Frappe", ar: "قهوة مثلجة و فرابيه" },
  { id: "fresh", en: "Fresh Juices & Smoothies", ar: "عصائر فريش و سموزي" }
];

const categoryPhotos = {
  hot: "assets/drinks/hot-drinks.svg",
  traditional: "assets/drinks/turkish-coffee.svg",
  espresso: "assets/drinks/espresso.svg",
  iced: "assets/drinks/iced-drinks.svg",
  fresh: "assets/drinks/fresh-drinks.svg"
};

const initialItems = [
  ["skalanes-dar", "traditional", "Skalanes — Dar El Bon coffee", "سكلانس — بن دار البن", 15],
  ["skalanes-abdel", "traditional", "Skalanes — Abdel Maaboud coffee", "سكلانس — بن عبدالمعبود", 17],
  ["brazilian-medium", "traditional", "Medium Brazilian coffee", "قهوة برازيلي وسط", 35],
  ["habashi-medium", "traditional", "Medium Habashi coffee", "قهوة حبشي وسط", 35],
  ["dar-el-bon-milk", "traditional", "Dar El Bon coffee with milk", "قهوة دار البن حليب", 35],
  ["dar-el-bon-dark", "traditional", "Dark Dar El Bon coffee", "قهوة دار البن غامق", 19],
  ["dar-el-bon-light", "traditional", "Light Dar El Bon coffee", "قهوة دار البن فاتح", 18],
  ["abdel-maaboud-milk", "traditional", "Abdel Maaboud coffee with milk", "قهوة عبدالمعبود حليب", 40],
  ["abdel-maaboud-dark", "traditional", "Dark Abdel Maaboud coffee", "قهوة عبدالمعبود غامق", 25],
  ["abdel-maaboud-light", "traditional", "Light Abdel Maaboud coffee", "قهوة عبدالمعبود فاتح", 23],

  ["single-espresso", "espresso", "Single espresso", "إسبريسو سنجل", 25],
  ["double-espresso", "espresso", "Double espresso", "إسبريسو دبل", 30],
  ["spanish-latte", "espresso", "Spanish latte", "سبانش لاتيه", 50],
  ["flat-white", "espresso", "Flat white", "فلات وايت", 50],
  ["lotus-coffee", "espresso", "Lotus coffee", "قهوة لوتس", 60],
  ["nutella-coffee", "espresso", "Nutella coffee", "قهوة نوتيلا", 60],
  ["cappuccino-medium", "espresso", "Cappuccino — medium", "كابتشينو ميديم", 45],
  ["caramel-macchiato", "espresso", "Caramel macchiato", "كراميل ماكياتو", 60],
  ["cortado", "espresso", "Cortado", "كورتادو", 50],
  ["latte-medium", "espresso", "Latte — medium", "لاتيه ميديم", 45],
  ["double-macchiato", "espresso", "Double macchiato", "ماكياتو دبل", 45],
  ["single-macchiato", "espresso", "Single macchiato", "ماكياتو سنجل", 35],
  ["mocha", "espresso", "Mocha", "موكا", 55],
  ["white-mocha", "espresso", "White mocha", "وايت موكا", 55],

  ["herbal-plain", "hot", "Herbal plain — cinnamon, lemon & ginger", "أعشاب سادة (قرفة + ليمون + جنزبيل)", 25],
  ["herbal-honey", "hot", "Herbal with honey — cinnamon, lemon & ginger", "أعشاب بالعسل (قرفة + ليمون + جنزبيل)", 30],
  ["fenugreek-milk", "hot", "Fenugreek with milk", "حلبة حليب", 25],
  ["fenugreek-plain", "hot", "Fenugreek plain", "حلبة سادة", 17],
  ["spiced-fenugreek", "hot", "Spiced fenugreek", "حلبة محوجة", 35],
  ["sahlab-nuts", "hot", "Sahlab with nuts", "سحلب + مكسرات", 45],
  ["sahlab-fruit", "hot", "Sahlab with nuts & fruits", "سحلب + مكسرات + فواكه", 50],
  ["sahlab-plain", "hot", "Sahlab plain", "سحلب سادة", 30],
  ["milk-tea", "hot", "Milk tea", "شاي حليب", 12],
  ["black-tea", "hot", "Black tea", "شاي سادة", 10],
  ["tea-bag", "hot", "Tea bag", "شاي فتلة", 12],
  ["flavoured-tea", "hot", "Flavoured tea", "شاي نكهات", 15],
  ["hot-jujube", "hot", "Hot jujube drink", "عناب سخن", 12],
  ["cinnamon-milk", "hot", "Cinnamon with milk", "قرفة + حليب", 30],
  ["cinnamon-ginger-milk", "hot", "Cinnamon, ginger & milk", "قرفة + زنجبيل + حليب", 35],
  ["cinnamon-plain", "hot", "Cinnamon plain", "قرفة سادة", 15],
  ["cup-milk", "hot", "Cup of milk", "كوب حليب", 20],
  ["hot-mint", "hot", "Hot mint", "نعناع سخن", 12],
  ["anise", "hot", "Anise", "يانسون", 12],

  ["iced-spanish-latte", "iced", "Iced Spanish latte", "آيس سبانش لاتيه", 65],
  ["iced-americano", "iced", "Iced Americano", "آيس أمريكانو", 35],
  ["iced-caramel-macchiato", "iced", "Iced caramel macchiato", "آيس كراميل ماكياتو", 55],
  ["iced-latte", "iced", "Iced latte", "آيس لاتيه", 45],
  ["iced-mocha", "iced", "Iced mocha", "آيس موكا", 55],
  ["iced-white-mocha", "iced", "Iced white mocha", "آيس وايت موكا", 55],
  ["caramel-latte-frappe", "iced", "Caramel latte frappé", "كراميل لاتيه فرابيه", 55],
  ["vanilla-frappe", "iced", "Vanilla frappé", "فانيليا فرابيه", 55],
  ["lotus-frappe", "iced", "Lotus frappé", "لوتس فرابيه", 55],
  ["latte-frappe", "iced", "Latte frappé", "لاتيه فرابيه", 55],
  ["mocha-frappe", "iced", "Mocha frappé", "موكا فرابيه", 55],

  ["fresh-orange", "fresh", "Fresh orange", "برتقال فريش", 55],
  ["borio", "fresh", "Borio", "بوريو", 50],
  ["twinkies", "fresh", "Twinkies", "توينكيز", 55],
  ["guava-milk", "fresh", "Guava with milk", "جوافة حليب", 50],
  ["blended-yogurt", "fresh", "Blended yogurt", "زبادي خلاط", 45],
  ["fruit-yogurt", "fresh", "Fruit yogurt", "زبادي فواكه", 50],
  ["sunshine", "fresh", "Sunshine", "صن شاين", 45],
  ["classic-mojito", "fresh", "Classic mojito", "كلاسيك موهيتو", 50],
  ["mojito-flavour", "fresh", "Mojito flavour", "موهيتو فليفر", 50],
  ["cold-jujube", "fresh", "Cold jujube", "عناب ساقع", 25],
  ["cold-jujube-fruit", "fresh", "Cold jujube with fruits", "عناب ساقع فواكه", 35],
  ["strawberry", "fresh", "Strawberry", "فراولة", 40],
  ["strawberry-milk", "fresh", "Strawberry with milk", "فراولة حليب", 50],
  ["strawberry-hohos", "fresh", "Strawberry Ho Hos", "فراولة هوهوز", 55],
  ["lemon", "fresh", "Lemon", "ليمون", 30],
  ["lemon-mint", "fresh", "Lemon mint", "ليمون نعناع", 35],
  ["mango", "fresh", "Mango", "مانجو", 50],
  ["mango-guava", "fresh", "Mango guava", "مانجو جوافة", 60],
  ["mango-strawberry", "fresh", "Mango strawberry", "مانجو فراولة", 60],
  ["banana-milk", "fresh", "Banana with milk", "موز حليب", 50],
  ["berry-milkshake", "fresh", "Milkshake — strawberry, blueberry, tropical fruits & berries", "ميلك شيك — فراولة، بلوبيري، فواكه استوائية وتوت", 55],
  ["ho-hos", "fresh", "Ho Hos", "هوهوز", 50]
].map(([id, category, name, nameAr, price]) => ({ id, category, name, nameAr, price, available: true }));

const copy = {
  en: {
    clinics: "Clinics", center: "Center", navigation: "Navigation", browseMenu: "Browse menu", adminAccess: "Admin access",
    drawerNote: "A little pause, made your way.", eyebrow: "A Lavison everyday pause", heroTitle: "A good cup,<br />between the moments.",
    heroDescription: "Coffee, comforting tea and fresh blends. Find your favourite, then take a little time for yourself.", seeMenu: "Explore the menu",
    cupCaption: "Made for your moment", heroFootLeft: "YOUR LAVISON MENU", heroFootRight: "COFFEE · TEA · FRESH DRINKS",
    menuKicker: "THE DRINKS LIST", menuTitle: "Choose your kind of pause.", menuNote: "From a familiar Turkish coffee to something cool and bright. Take a look around.",
    searchPlaceholder: "Search the menu", priceNote: "Prices copied from the current cafeteria menu", emptyState: "No drinks match that search. Try another name.",
    footerNote: "Made for a little pause.", backToMenu: "Back to menu", adminKicker: "LAVISON MENU DESK",
    adminTitle: "Admin access", adminIntro: "Sign in to update menu items and prices in this preview.", usernameLabel: "Username", passwordLabel: "Password", signIn: "Sign in",
    previewLogin: "Preview login", passwordUpdatedHint: "admin · password updated in this browser", manageMenu: "Manage the menu", signOut: "Sign out", savedLocally: "Changes save in this browser", searchItems: "Search items",
    downloadMenuCsv: "Download full menu CSV", uploadMenuCsv: "Upload edited CSV", menuCsvNote: "Columns: id, name_en, name_ar, category, price, available. Category: Hot drinks, Turkish Coffee, Espresso-Based Hot Drinks, Iced Coffee & Frappe, or Fresh Juices & Smoothies. Blank IDs are allowed for new drinks. Import replaces the full menu, so keep every item you want to retain. Existing photos stay attached when an ID is unchanged; add new photos from Edit.", menuCsvConfirm: (count) => `Replace the full menu with ${count} rows from this CSV? Items not in the file will be removed. Photos stay with matching IDs.`, menuCsvSuccess: (count) => `Menu updated from CSV: ${count} items saved in this browser.`, menuCsvReadError: "The CSV could not be read. Save it as a UTF-8 CSV and try again.", menuCsvHeaderError: "Required columns: id, name_en, name_ar, category, price, available.", menuCsvEmptyError: "The CSV has no menu rows.", menuCsvRowError: (row, reason) => `CSV row ${row}: ${reason}`, menuCsvDuplicateId: "This item ID is used more than once.", menuCsvNameRequired: "English drink name is required.", menuCsvCategoryInvalid: "Choose a valid category from the menu list.", menuCsvPriceInvalid: "Price must be a number zero or greater.", menuCsvAvailabilityInvalid: "Available must be true or false.", menuCsvTooLarge: "The CSV file is too large. Keep it under 5 MB.", menuCsvName: "lavison-menu",
    itemsTab: "Menu items", updatesTab: "Update batches", updatesKicker: "VERSIONED WEBSITE RELEASES", updatesTitle: "Update batches", updatesIntro: "Upload a complete website ZIP. It becomes a new version while earlier releases stay available for rollback.", updatesFootnote: "Each upload is staged separately and switched into use only after it passes checks. Older versions remain available for undo.", chooseUpdateFile: "Choose update ZIP", selectedFileNone: "No file selected", uploadAndActivate: "Upload and activate", uploadingUpdate: "Uploading and preparing the new version…", uploadSuccess: (name) => `${name} is active. Your previous versions are still saved.`, uploadFailed: "The ZIP could not be uploaded. Check that the local update server is running.", invalidZip: "Choose a valid Lavison website ZIP file.", updateServerRequired: "Open this preview with Open menu.command to upload and activate updates.", currentVersionLabel: "Current version", sourceVersion: "Original local version", savedVersions: "Saved versions", rollbackIntro: "The active version serves the menu. Restore another version to undo a bad update.", activeVersion: "Currently active", savedVersion: "Saved version", savedZipBatch: "Saved update ZIP", restoreVersion: "Undo / restore", restoringVersion: "Restoring the selected version…", restoreSuccess: (name) => `${name} is active again.`, restoreConfirm: "Switch the menu back to this saved version?", reloadPreview: "Reload current version", batchCreated: (date) => `Created ${date}`,
    adminSearchPlaceholder: "Find a drink", addItem: "Add item", itemHeading: "Item", categoryHeading: "Category", priceHeading: "Price", actionsHeading: "Actions",
    adminFootnote: "Prices were copied from the current cafeteria menu. Please confirm them before publishing changes.", editKicker: "MENU ITEM",
    editItem: "Edit item", nameEnglish: "Name in English", nameArabic: "Name in Arabic", availableLabel: "Show on public menu", deleteItem: "Delete item",
    photoLabel: "Drink photo", photoHint: "Choose a photo for this drink. It will appear on the public menu.", removePhoto: "Remove photo", photoError: "Choose a supported image file.", photoSizeError: "That image is too large to save. Choose one under 12 MB.",
    changePassword: "Change password", passwordModalTitle: "Change admin password", passwordIntro: "The username will stay admin.", currentPasswordLabel: "Current password", newPasswordLabel: "New password", confirmPasswordLabel: "Confirm new password", passwordError: "The current password is incorrect.", passwordMismatch: "The new passwords do not match.", passwordLengthError: "Use at least 8 characters for the new password.", passwordChanged: "Password changed and saved in this browser.", cancel: "Cancel",
    saveChanges: "Save changes", itemCount: (n) => `${n} menu items`, groupCount: (n) => `${n} ITEMS`, resultCount: (n) => `${n} items shown`,
    loginError: "That username or password does not match the preview account.", itemError: "Add an item name and a valid price.", edit: "Edit", newItem: "Add a menu item",
    noItems: "No menu items match your search.", deleteConfirm: "Remove this item from the menu?", saveStatus: "Saved in this browser."
  },
  ar: {
    clinics: "العيادات", center: "المركز", navigation: "القائمة", browseMenu: "تصفح المنيو", adminAccess: "دخول الإدارة",
    drawerNote: "استراحة صغيرة على مزاجك.", eyebrow: "استراحة لافيسون اليومية", heroTitle: "كوبك المفضل،<br />بين لحظات يومك.",
    heroDescription: "قهوة وشاي دافئ ومشروبات طازجة. اختار مشروبك وخد لحظة لنفسك.", seeMenu: "تصفح المنيو",
    cupCaption: "لحظتك بطريقتك", heroFootLeft: "منيو لافيسون", heroFootRight: "قهوة · شاي · مشروبات طازجة",
    menuKicker: "قائمة المشروبات", menuTitle: "اختار استراحتك.", menuNote: "من القهوة التركي المعتادة لحد مشروب بارد ومنعش. شوف كل الاختيارات.",
    searchPlaceholder: "ابحث في المنيو", priceNote: "الأسعار من منيو الكافيتريا الحالي", emptyState: "مفيش مشروبات مطابقة. جرب اسم تاني.",
    footerNote: "لحظة صغيرة لنفسك.", backToMenu: "العودة للمنيو", adminKicker: "إدارة منيو لافيسون",
    adminTitle: "دخول الإدارة", adminIntro: "سجل الدخول لتعديل الأصناف والأسعار في المعاينة دي.", usernameLabel: "اسم المستخدم", passwordLabel: "كلمة المرور", signIn: "دخول",
    previewLogin: "بيانات المعاينة", passwordUpdatedHint: "admin · تم تغيير كلمة المرور على هذا المتصفح", manageMenu: "إدارة المنيو", signOut: "خروج", savedLocally: "التغييرات محفوظة على هذا المتصفح", searchItems: "ابحث عن صنف",
    downloadMenuCsv: "تنزيل المنيو كامل CSV", uploadMenuCsv: "رفع ملف CSV بعد التعديل", menuCsvNote: "الأعمدة: id, name_en, name_ar, category, price, available. الأقسام: Hot drinks أو Turkish Coffee أو Espresso-Based Hot Drinks أو Iced Coffee & Frappe أو Fresh Juices & Smoothies. سيب ID فاضي للمشروب الجديد. رفع الملف بيستبدل المنيو كله، فسيب كل الأصناف اللي عايزها تفضل. الصور الحالية بتفضل مع الصنف لو الـ ID زي ما هو. صورة الصنف الجديد تقدر تضيفها من Edit.", menuCsvConfirm: (count) => `تستبدل المنيو كله بـ ${count} صف من الملف؟ الأصناف اللي مش موجودة في الملف هتتشال. الصور هتفضل مع الـ ID المطابق.`, menuCsvSuccess: (count) => `تم تحديث المنيو من CSV: اتحفظ ${count} صنف على هذا المتصفح.`, menuCsvReadError: "مقدرناش نقرا الملف. احفظه بصيغة UTF-8 CSV وجرب تاني.", menuCsvHeaderError: "الأعمدة المطلوبة: id, name_en, name_ar, category, price, available.", menuCsvEmptyError: "ملف CSV مفيهوش أصناف.", menuCsvRowError: (row, reason) => `الصف ${row}: ${reason}`, menuCsvDuplicateId: "نفس الـ ID مستخدم أكتر من مرة.", menuCsvNameRequired: "اسم المشروب بالإنجليزية مطلوب.", menuCsvCategoryInvalid: "اختار قسم صحيح من أقسام المنيو.", menuCsvPriceInvalid: "السعر لازم يكون رقم صفر أو أكبر.", menuCsvAvailabilityInvalid: "قيمة available لازم تكون true أو false.", menuCsvTooLarge: "ملف CSV كبير. خليه أقل من 5 ميجابايت.", menuCsvName: "lavison-menu",
    itemsTab: "أصناف المنيو", updatesTab: "دفعات التحديث", updatesKicker: "إصدارات الموقع المحفوظة", updatesTitle: "دفعات التحديث", updatesIntro: "ارفع ملف ZIP كامل للموقع. هيتفعل كإصدار جديد مع الاحتفاظ بالإصدارات القديمة عشان تقدر ترجع لها.", updatesFootnote: "كل ملف بيتجهز في نسخة منفصلة، وبعد الفحص بيتحول الاستخدام للإصدار الجديد. الإصدارات الأقدم بتفضل موجودة للتراجع.", chooseUpdateFile: "اختار ملف تحديث ZIP", selectedFileNone: "مفيش ملف متحدد", uploadAndActivate: "ارفع وفعّل التحديث", uploadingUpdate: "جاري رفع وتجهيز الإصدار الجديد…", uploadSuccess: (name) => `تم تفعيل ${name}. الإصدارات القديمة لسه محفوظة.`, uploadFailed: "مقدرناش نرفع الملف. اتأكد إن خادم التحديث المحلي شغال.", invalidZip: "اختار ملف ZIP صالح لموقع لافيسون.", updateServerRequired: "افتح المعاينة من ملف Open menu.command عشان تقدر ترفع وتفعّل التحديثات.", currentVersionLabel: "الإصدار الحالي", sourceVersion: "الإصدار المحلي الأصلي", savedVersions: "الإصدارات المحفوظة", rollbackIntro: "الإصدار النشط هو اللي بيعرض المنيو. رجّع إصدار محفوظ لو التحديث فيه مشكلة.", activeVersion: "الإصدار النشط حاليًا", savedVersion: "إصدار محفوظ", savedZipBatch: "ملف تحديث ZIP محفوظ", restoreVersion: "تراجع / استرجاع", restoringVersion: "جاري استرجاع الإصدار المحدد…", restoreSuccess: (name) => `تم استرجاع ${name}.`, restoreConfirm: "ترجع المنيو للإصدار المحفوظ ده؟", reloadPreview: "إعادة تحميل الإصدار الحالي", batchCreated: (date) => `تاريخ الإنشاء: ${date}`,
    adminSearchPlaceholder: "ابحث عن مشروب", addItem: "إضافة صنف", itemHeading: "الصنف", categoryHeading: "القسم", priceHeading: "السعر", actionsHeading: "إجراءات",
    adminFootnote: "تم نقل الأسعار من منيو الكافيتريا الحالي. راجعها قبل نشر التغييرات.", editKicker: "صنف في المنيو",
    editItem: "تعديل الصنف", nameEnglish: "الاسم بالإنجليزية", nameArabic: "الاسم بالعربية", availableLabel: "إظهار الصنف في المنيو", deleteItem: "حذف الصنف",
    photoLabel: "صورة المشروب", photoHint: "اختار صورة للمشروب عشان تظهر في المنيو.", removePhoto: "حذف الصورة", photoError: "اختار ملف صورة مدعوم.", photoSizeError: "الصورة كبيرة جدًا للحفظ. اختار صورة أقل من 12 ميجابايت.",
    changePassword: "تغيير كلمة المرور", passwordModalTitle: "تغيير كلمة مرور الإدارة", passwordIntro: "اسم المستخدم سيظل admin.", currentPasswordLabel: "كلمة المرور الحالية", newPasswordLabel: "كلمة المرور الجديدة", confirmPasswordLabel: "تأكيد كلمة المرور الجديدة", passwordError: "كلمة المرور الحالية غير صحيحة.", passwordMismatch: "كلمتا المرور الجديدتان غير متطابقتين.", passwordLengthError: "استخدم 8 أحرف على الأقل لكلمة المرور الجديدة.", passwordChanged: "تم تغيير كلمة المرور وحفظها على هذا المتصفح.", cancel: "إلغاء",
    saveChanges: "حفظ التغييرات", itemCount: (n) => `${n} صنف`, groupCount: (n) => `${n} صنف`, resultCount: (n) => `عرض ${n} صنف`,
    loginError: "اسم المستخدم أو كلمة المرور غير صحيحة لحساب المعاينة.", itemError: "أضف اسم الصنف وسعر صحيح.", edit: "تعديل", newItem: "إضافة صنف للمنيو",
    noItems: "مفيش أصناف مطابقة للبحث.", deleteConfirm: "تحذف الصنف ده من المنيو؟", saveStatus: "تم الحفظ على هذا المتصفح."
  }
};

const STORAGE_KEY = "lavison-menu-items-v2";
const LEGACY_STORAGE_KEY = "lavison-menu-items-v1";
const ADMIN_PASSWORD_KEY = "lavison-menu-admin-password-v1";
const DEFAULT_ADMIN_PASSWORD = "lavison2026";
const ui = {
  lang: localStorage.getItem("lavison-menu-language") || "en",
  brand: new URLSearchParams(location.search).get("brand") || localStorage.getItem("lavison-menu-brand") || "clinics",
  category: "all",
  query: "",
  adminQuery: "",
  isAdmin: false,
  editId: null,
  activeDrinkId: null,
  itemPhotoDraft: "",
  items: loadItems()
};

function loadItems() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved)) return saved;

    const previous = JSON.parse(localStorage.getItem(LEGACY_STORAGE_KEY));
    if (Array.isArray(previous)) {
      const currentById = new Map(initialItems.map((item) => [item.id, item]));
      const previousById = new Map(previous.map((item) => [item.id, item]));
      const refreshed = initialItems.map((item) => {
        const oldItem = previousById.get(item.id);
        return oldItem
          ? { ...oldItem, ...item, available: oldItem.available ?? item.available }
          : { ...item };
      });
      const customItems = previous.filter((item) => !currentById.has(item.id));
      const migrated = [...refreshed, ...customItems];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
      return migrated;
    }
    return initialItems.map((item) => ({ ...item }));
  } catch {
    return initialItems.map((item) => ({ ...item }));
  }
}

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const tr = (key) => copy[ui.lang][key] ?? copy.en[key] ?? key;
const escapeHtml = (value = "") => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
const categoryName = (id) => {
  const found = categories.find((category) => category.id === id);
  return found ? found[ui.lang] : (ui.lang === "ar" ? "قسم آخر" : "Other");
};

function saveItems() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ui.items));
  renderMenu();
  renderAdmin();
  announce(tr("saveStatus"));
}

function announce(message) {
  let live = $("#live-status");
  if (!live) {
    live = document.createElement("div");
    live.id = "live-status";
    live.className = "sr-only";
    live.setAttribute("aria-live", "polite");
    document.body.append(live);
  }
  live.textContent = message;
}

function getAdminPassword() {
  return localStorage.getItem(ADMIN_PASSWORD_KEY) || DEFAULT_ADMIN_PASSWORD;
}

function updatePreviewCredentials() {
  const changed = Boolean(localStorage.getItem(ADMIN_PASSWORD_KEY));
  $("#demo-credentials").textContent = changed ? tr("passwordUpdatedHint") : "admin / lavison2026";
}

function applyLanguage() {
  document.documentElement.lang = ui.lang;
  document.documentElement.dir = ui.lang === "ar" ? "rtl" : "ltr";
  document.body.lang = ui.lang;
  $$("[data-i18n]").forEach((element) => {
    const value = tr(element.dataset.i18n);
    if (element.dataset.i18n === "heroTitle" || element.dataset.i18n === "menuTitle") element.innerHTML = value;
    else element.textContent = value;
  });
  $$("[data-i18n-placeholder]").forEach((element) => { element.placeholder = tr(element.dataset.i18nPlaceholder); });
  updatePreviewCredentials();
  const updatesTabActive = $("#admin-updates-tab")?.getAttribute("aria-selected") === "true";
  if ($("#admin-page-title")) $("#admin-page-title").textContent = tr(updatesTabActive ? "updatesTitle" : "manageMenu");
  $$("[data-language]").forEach((button) => button.classList.toggle("is-active", button.dataset.language === ui.lang));
  renderFilters();
  renderMenu();
  renderAdmin();
  renderUpdateBatches();
}

function setLanguage(language) {
  ui.lang = language;
  localStorage.setItem("lavison-menu-language", language);
  applyLanguage();
}

function setBrand(brand) {
  ui.brand = brand;
  document.body.dataset.brand = brand;
  const clinic = brand === "clinics";
  const logo = $("#brand-logo");
  logo.src = clinic ? "assets/lavison-clinics.png" : "assets/lavison-center.png";
  logo.alt = clinic ? "Lavison Clinics" : "Lavison Center";
  $("#drawer-brand-name").textContent = clinic ? tr("clinics") : tr("center");
  $$("[data-brand-choice]").forEach((button) => button.classList.toggle("is-active", button.dataset.brandChoice === brand));
  localStorage.setItem("lavison-menu-brand", brand);
  const url = new URL(location.href);
  url.searchParams.set("brand", brand);
  history.replaceState({}, "", url);
}

function renderFilters() {
  const container = $("#category-filters");
  const allLabel = ui.lang === "ar" ? "الكل" : "All drinks";
  const options = [{ id: "all", label: allLabel }, ...categories.map((category) => ({ id: category.id, label: category[ui.lang] }))];
  container.innerHTML = options.map(({ id, label }) => `<button type="button" class="filter-chip ${ui.category === id ? "is-active" : ""}" data-category="${id}" aria-pressed="${ui.category === id}">${escapeHtml(label)}</button>`).join("");
  $$('[data-category]', container).forEach((button) => button.addEventListener("click", () => {
    ui.category = button.dataset.category;
    renderFilters();
    renderMenu();
  }));
}

function matchesQuery(item, query) {
  const needle = query.trim().toLocaleLowerCase();
  if (!needle) return true;
  return [item.name, item.nameAr, categoryName(item.category)].filter(Boolean).some((value) => value.toLocaleLowerCase().includes(needle));
}

const MENU_CSV_HEADERS = ["id", "name_en", "name_ar", "category", "price", "available"];

function csvCell(value) {
  let text = String(value ?? "");
  if (/^[\s]*[=+@]/.test(text) || /^[\s]*-[^\d]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

function downloadMenuCsv() {
  const rows = [MENU_CSV_HEADERS, ...ui.items.map((item) => {
    const category = categories.find((entry) => entry.id === item.category);
    return [item.id, item.name, item.nameAr || "", category?.en || item.category, item.price, item.available === false ? "false" : "true"];
  })];
  const csv = `\uFEFF${rows.map((row) => row.map(csvCell).join(",")).join("\r\n")}\r\n`;
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `${tr("menuCsvName")}-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function parseCsv(text) {
  const input = text.replace(/^\uFEFF/, "");
  const rows = [];
  let row = [];
  let cell = "";
  let inQuotes = false;
  let closedQuote = false;

  for (let i = 0; i < input.length; i += 1) {
    const char = input[i];
    if (inQuotes) {
      if (char === '"' && input[i + 1] === '"') { cell += '"'; i += 1; }
      else if (char === '"') { inQuotes = false; closedQuote = true; }
      else cell += char;
      continue;
    }
    if (char === '"') {
      if (cell.trim() !== "") throw new Error(tr("menuCsvReadError"));
      cell = "";
      inQuotes = true;
      closedQuote = false;
    } else if (char === ",") {
      row.push(cell);
      cell = "";
      closedQuote = false;
    } else if (char === "\n" || char === "\r") {
      row.push(cell);
      if (row.some((value) => value.trim() !== "")) rows.push(row);
      row = [];
      cell = "";
      closedQuote = false;
      if (char === "\r" && input[i + 1] === "\n") i += 1;
    } else if (closedQuote) {
      if (!/\s/.test(char)) throw new Error(tr("menuCsvReadError"));
    } else {
      cell += char;
    }
  }
  if (inQuotes) throw new Error(tr("menuCsvReadError"));
  row.push(cell);
  if (row.some((value) => value.trim() !== "")) rows.push(row);
  return rows;
}

function csvColumnIndexes(header) {
  const normalized = header.map((value) => value.trim().toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, ""));
  const aliases = { name: "name_en", name_english: "name_en", namear: "name_ar", name_arabic: "name_ar", arabic_name: "name_ar", available_on_menu: "available" };
  const canonical = normalized.map((key) => aliases[key] || key);
  const indexes = {};
  canonical.forEach((key, index) => {
    if (MENU_CSV_HEADERS.includes(key)) {
      if (indexes[key] !== undefined) throw new Error(tr("menuCsvHeaderError"));
      indexes[key] = index;
    }
  });
  if (MENU_CSV_HEADERS.some((key) => indexes[key] === undefined)) throw new Error(tr("menuCsvHeaderError"));
  return indexes;
}

function csvCategory(value) {
  const needle = value.trim().toLocaleLowerCase();
  return categories.find((category) => category.id.toLocaleLowerCase() === needle
    || category.en.toLocaleLowerCase() === needle
    || category.ar.toLocaleLowerCase() === needle);
}

function parseMenuCsv(text) {
  const rows = parseCsv(text);
  if (rows.length < 2) throw new Error(tr("menuCsvEmptyError"));
  if (rows.length > 5001) throw new Error(tr("menuCsvReadError"));
  const indexes = csvColumnIndexes(rows[0]);
  const previousById = new Map(ui.items.map((item) => [String(item.id), item]));
  const usedIds = new Set();
  return rows.slice(1).map((row, rowIndex) => {
    const line = rowIndex + 2;
    if (row.length > rows[0].length && row.slice(rows[0].length).some((value) => value.trim() !== "")) {
      throw new Error(tr("menuCsvRowError")(line, tr("menuCsvReadError")));
    }
    const get = (key) => String(row[indexes[key]] ?? "").trim();
    const name = get("name_en");
    const nameAr = get("name_ar");
    const category = csvCategory(get("category"));
    const priceText = get("price").replace(/,/g, "");
    const price = Number(priceText);
    const rawAvailability = get("available").toLowerCase();
    const availableText = ({ yes: "true", no: "false", "1": "true", "0": "false" })[rawAvailability] || rawAvailability;
    let id = get("id");
    if (!name) throw new Error(tr("menuCsvRowError")(line, tr("menuCsvNameRequired")));
    if (!category) throw new Error(tr("menuCsvRowError")(line, tr("menuCsvCategoryInvalid")));
    if (!priceText || !Number.isFinite(price) || price < 0) throw new Error(tr("menuCsvRowError")(line, tr("menuCsvPriceInvalid")));
    if (!["true", "false"].includes(availableText)) throw new Error(tr("menuCsvRowError")(line, tr("menuCsvAvailabilityInvalid")));
    if (!id) {
      id = idFromName(name);
      let suffix = 2;
      const baseId = id;
      while (usedIds.has(id) || previousById.has(id)) { id = `${baseId}-${suffix}`; suffix += 1; }
    }
    if (usedIds.has(id)) throw new Error(tr("menuCsvRowError")(line, tr("menuCsvDuplicateId")));
    usedIds.add(id);
    const oldItem = previousById.get(id);
    return { id, name, nameAr, category: category.id, price: Math.round(price), available: availableText === "true", photo: oldItem?.photo || "" };
  });
}

async function importMenuCsv(file) {
  const status = $("#menu-csv-status");
  if (!file) return;
  if (file.size > 5 * 1024 * 1024) { status.textContent = tr("menuCsvTooLarge"); status.classList.add("is-error"); return; }
  try {
    const importedItems = parseMenuCsv(await file.text());
    if (!confirm(tr("menuCsvConfirm")(importedItems.length))) return;
    ui.items = importedItems;
    saveItems();
    status.textContent = tr("menuCsvSuccess")(importedItems.length);
    status.classList.remove("is-error");
  } catch (error) {
    status.textContent = error.message || tr("menuCsvReadError");
    status.classList.add("is-error");
  } finally {
    $("#upload-menu-csv").value = "";
  }
}

function renderMenu() {
  const visible = ui.items.filter((item) => item.available !== false && (ui.category === "all" || item.category === ui.category) && matchesQuery(item, ui.query));
  if (ui.activeDrinkId && !visible.some((item) => item.id === ui.activeDrinkId)) ui.activeDrinkId = null;
  const groups = ui.category === "all" ? categories : categories.filter((category) => category.id === ui.category);
  const container = $("#menu-groups");
  let shown = 0;
  container.innerHTML = groups.map((category) => {
    const items = visible.filter((item) => item.category === category.id);
    if (!items.length) return "";
    shown += items.length;
    return `<section class="menu-group" aria-labelledby="group-${category.id}">
      <div class="group-heading"><h3 id="group-${category.id}">${escapeHtml(category[ui.lang])}</h3><span class="group-count">${tr("groupCount")(items.length)}</span></div>
      <div>${items.map((item) => `${renderMenuItem(item)}${ui.activeDrinkId === item.id ? renderDrinkDetail(item) : ""}`).join("")}</div>
    </section>`;
  }).join("");
  $("#results-count").textContent = tr("resultCount")(shown);
  $("#empty-state").hidden = shown !== 0;
  $$('[data-view-id]', container).forEach((button) => button.addEventListener("click", () => toggleDrinkDetails(button.dataset.viewId)));
}

function renderMenuItem(item) {
  const primary = ui.lang === "ar" ? (item.nameAr || item.name) : item.name;
  const secondary = ui.lang === "ar" ? item.name : item.nameAr;
  const expanded = ui.activeDrinkId === item.id;
  return `<button type="button" class="menu-item" data-view-id="${escapeHtml(item.id)}" aria-expanded="${expanded}"${expanded ? ' aria-controls="drink-details"' : ""}>
    <div class="item-copy"><span class="item-name" ${ui.lang === "ar" ? 'dir="rtl"' : ""}>${escapeHtml(primary)}</span>${secondary ? `<span class="item-name-ar" ${ui.lang === "en" ? 'dir="rtl"' : ""}>${escapeHtml(secondary)}</span>` : ""}</div>
    <span class="item-price"><span>${escapeHtml(item.price)}</span><small>EGP</small></span>
  </button>`;
}

function renderDrinkDetail(item) {
  const primary = ui.lang === "ar" ? (item.nameAr || item.name) : item.name;
  const secondary = ui.lang === "ar" ? item.name : item.nameAr;
  const photoSource = item.photo || categoryPhotos[item.category] || categoryPhotos.espresso;
  const alt = item.photo
    ? (ui.lang === "ar" ? `صورة ${primary}` : `Photo of ${primary}`)
    : (ui.lang === "ar" ? `رسم توضيحي لمشروب ${primary}` : `Illustration of ${primary}`);
  return `<section id="drink-details" class="drink-inline-details" aria-labelledby="drink-details-title">
    <div class="drink-detail-info">
      <p class="section-kicker">${escapeHtml(categoryName(item.category))}</p>
      <h3 id="drink-details-title">${escapeHtml(primary)}</h3>
      ${secondary ? `<p class="drink-detail-translation" ${ui.lang === "en" ? 'dir="rtl"' : ""}>${escapeHtml(secondary)}</p>` : ""}
      <p class="drink-detail-price">${escapeHtml(item.price)} EGP</p>
    </div>
    <figure class="drink-photo"><img src="${escapeHtml(photoSource)}" alt="${escapeHtml(alt)}" /></figure>
  </section>`;
}

function toggleDrinkDetails(id) {
  ui.activeDrinkId = ui.activeDrinkId === id ? null : id;
  renderMenu();
  const trigger = $$('[data-view-id]').find((button) => button.dataset.viewId === id);
  trigger?.focus();
  if (ui.activeDrinkId) $("#drink-details").scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function renderAdmin() {
  if (!ui.isAdmin) return;
  const visible = ui.items.filter((item) => matchesQuery(item, ui.adminQuery));
  $("#admin-item-count").textContent = tr("itemCount")(ui.items.length);
  $("#admin-items").innerHTML = visible.map((item) => `<tr>
    <td>${escapeHtml(item.name)}${item.nameAr ? `<span class="item-ar-sub" dir="rtl">${escapeHtml(item.nameAr)}</span>` : ""}</td>
    <td>${escapeHtml(categoryName(item.category))}${item.available === false ? `<span class="item-ar-sub">${ui.lang === "ar" ? "مخفي" : "Hidden"}</span>` : ""}</td>
    <td>${escapeHtml(item.price)} EGP</td>
    <td><button type="button" class="table-edit" data-edit-id="${escapeHtml(item.id)}">${tr("edit")}</button></td>
  </tr>`).join("");
  if (!visible.length) $("#admin-items").innerHTML = `<tr><td colspan="4">${tr("noItems")}</td></tr>`;
  $$('[data-edit-id]').forEach((button) => button.addEventListener("click", () => openItemModal(button.dataset.editId)));
}

async function renderUpdateBatches(state = null) {
  const list = $("#update-batches-list");
  if (!list || $("#admin-updates-page").hidden) return;
  try {
    if (!state) {
      const response = await fetch("/__local/update-state", { cache: "no-store" });
      if (!response.ok) throw new Error("Local update server is unavailable.");
      state = await response.json();
    }
    $("#update-server-warning").hidden = true;
    $("#update-upload-form").hidden = false;
    const active = state.releases.find((release) => release.active);
    $("#update-current-version").textContent = active
      ? (active.id === "source" ? tr("sourceVersion") : active.name)
      : tr("sourceVersion");
    list.innerHTML = state.releases.map((release) => {
      const isSource = release.id === "source";
      const title = isSource ? tr("sourceVersion") : String(release.name || release.id);
      const created = release.createdAt ? new Date(release.createdAt) : null;
      const date = created && !Number.isNaN(created.getTime())
        ? created.toLocaleString(ui.lang === "ar" ? "ar-EG" : "en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })
        : "";
      const status = release.active ? tr("activeVersion") : (release.batchOnly ? tr("savedZipBatch") : tr("savedVersion"));
      const restore = release.active ? `<span class="version-active-mark">${tr("activeVersion")}</span>`
        : release.batchOnly
          ? `<button class="secondary-button restore-release" type="button" data-restore-archive="${escapeHtml(release.archive)}">${tr("restoreVersion")}</button>`
          : `<button class="secondary-button restore-release" type="button" data-restore-release="${escapeHtml(release.id)}">${tr("restoreVersion")}</button>`;
      return `<article class="update-batch-card">
        <div class="update-batch-info"><span class="update-batch-label">${status}</span><h3>${escapeHtml(title)}</h3><p>${date ? escapeHtml(tr("batchCreated")(date)) : ""}</p></div>
        ${restore}
      </article>`;
    }).join("");
    $$('[data-restore-release]').forEach((button) => button.addEventListener("click", () => restoreLocalRelease(button.dataset.restoreRelease)));
    $$('[data-restore-archive]').forEach((button) => button.addEventListener("click", () => restoreSavedArchive(button.dataset.restoreArchive)));
  } catch {
    $("#update-server-warning").hidden = false;
    $("#update-upload-form").hidden = true;
    $("#update-current-version").textContent = tr("sourceVersion");
    list.innerHTML = "";
  }
}

function showUpdateStatus(message, isError = false) {
  const status = $("#update-upload-status");
  status.textContent = message;
  status.classList.toggle("is-error", isError);
}

function updateReloadButton() {
  $("#update-reload").hidden = false;
}

async function restoreLocalRelease(releaseId) {
  if (!confirm(tr("restoreConfirm"))) return;
  showUpdateStatus(tr("restoringVersion"));
  try {
    const response = await fetch("/__local/activate", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Lavison-Local-Update": "1" },
      body: JSON.stringify({ releaseId })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || tr("uploadFailed"));
    await renderUpdateBatches(result.state);
    const active = result.state.releases.find((release) => release.active);
    showUpdateStatus(tr("restoreSuccess")(active?.name || tr("sourceVersion")));
    updateReloadButton();
  } catch (error) {
    showUpdateStatus(error.message || tr("uploadFailed"), true);
  }
}

async function restoreSavedArchive(archive) {
  if (!confirm(tr("restoreConfirm"))) return;
  showUpdateStatus(tr("restoringVersion"));
  try {
    const response = await fetch("/__local/restore-archive", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Lavison-Local-Update": "1" },
      body: JSON.stringify({ archive })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || tr("uploadFailed"));
    await renderUpdateBatches(result.state);
    const active = result.state.releases.find((release) => release.active);
    showUpdateStatus(tr("restoreSuccess")(active?.name || tr("sourceVersion")));
    updateReloadButton();
  } catch (error) {
    showUpdateStatus(error.message || tr("uploadFailed"), true);
  }
}

async function uploadLocalRelease(file) {
  if (!file || !file.name.toLowerCase().endsWith(".zip")) {
    showUpdateStatus(tr("invalidZip"), true);
    return;
  }
  const button = $("#upload-update-submit");
  button.disabled = true;
  showUpdateStatus(tr("uploadingUpdate"));
  try {
    const response = await fetch("/__local/upload-update", {
      method: "POST",
      headers: {
        "Content-Type": "application/zip",
        "X-Update-Filename": encodeURIComponent(file.name),
        "X-Lavison-Local-Update": "1"
      },
      body: file
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || tr("uploadFailed"));
    await renderUpdateBatches(result.state);
    showUpdateStatus(tr("uploadSuccess")(result.release.name));
    updateReloadButton();
    $("#update-upload-form").reset();
    $("#update-selected-file").textContent = tr("selectedFileNone");
  } catch (error) {
    showUpdateStatus(error.message || tr("uploadFailed"), true);
  } finally {
    button.disabled = false;
  }
}

function setAdminTab(page) {
  const showUpdates = page === "updates";
  $("#admin-items-page").hidden = showUpdates;
  $("#admin-updates-page").hidden = !showUpdates;
  $("#admin-items-tab").classList.toggle("is-active", !showUpdates);
  $("#admin-updates-tab").classList.toggle("is-active", showUpdates);
  $("#admin-items-tab").setAttribute("aria-selected", String(!showUpdates));
  $("#admin-updates-tab").setAttribute("aria-selected", String(showUpdates));
  $("#admin-page-title").textContent = tr(showUpdates ? "updatesTitle" : "manageMenu");
  if (showUpdates) renderUpdateBatches();
}

function showMenuView() {
  $("#admin-view").hidden = true;
  $("#menu-view").hidden = false;
  ui.isAdmin = false;
  history.replaceState({}, "", `${location.pathname}?brand=${ui.brand}`);
}

function showAdminView() {
  closeDrawer();
  $("#menu-view").hidden = true;
  $("#admin-view").hidden = false;
  $("#admin-login").hidden = ui.isAdmin;
  $("#admin-panel").hidden = !ui.isAdmin;
  history.replaceState({}, "", `${location.pathname}?brand=${ui.brand}&view=admin`);
  setAdminTab("items");
  renderAdmin();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openDrawer() {
  const drawer = $("#site-drawer");
  const scrim = $("#drawer-scrim");
  scrim.hidden = false;
  requestAnimationFrame(() => { scrim.classList.add("is-visible"); drawer.classList.add("is-open"); });
  drawer.setAttribute("aria-hidden", "false");
  $("#menu-toggle").setAttribute("aria-expanded", "true");
  $("#menu-toggle").setAttribute("aria-label", ui.lang === "ar" ? "إغلاق القائمة" : "Close menu");
  $("#drawer-close").focus();
}

function closeDrawer() {
  const drawer = $("#site-drawer");
  const scrim = $("#drawer-scrim");
  drawer.classList.remove("is-open");
  scrim.classList.remove("is-visible");
  drawer.setAttribute("aria-hidden", "true");
  $("#menu-toggle").setAttribute("aria-expanded", "false");
  $("#menu-toggle").setAttribute("aria-label", ui.lang === "ar" ? "فتح القائمة" : "Open menu");
  setTimeout(() => { if (!drawer.classList.contains("is-open")) scrim.hidden = true; }, 240);
}

function openItemModal(id = null) {
  ui.editId = id;
  const modal = $("#item-modal");
  const form = $("#item-form");
  form.reset();
  $("#item-error").hidden = true;
  const current = id ? ui.items.find((item) => item.id === id) : null;
  ui.itemPhotoDraft = current?.photo || "";
  $("#item-photo").value = "";
  showItemPhotoPreview(ui.itemPhotoDraft);
  form.elements.id.value = current?.id || "";
  form.elements.name.value = current?.name || "";
  form.elements.nameAr.value = current?.nameAr || "";
  form.elements.category.value = current?.category || categories[0].id;
  form.elements.price.value = current?.price ?? "";
  form.elements.available.checked = current?.available !== false;
  $("#item-modal-title").textContent = id ? tr("editItem") : tr("newItem");
  $("#delete-item").hidden = !id;
  const categorySelect = $("#item-category");
  categorySelect.innerHTML = categories.map((category) => `<option value="${category.id}">${escapeHtml(category[ui.lang])}</option>`).join("");
  categorySelect.value = current?.category || categories[0].id;
  modal.hidden = false;
  form.elements.name.focus();
}

function closeItemModal() {
  $("#item-modal").hidden = true;
  ui.editId = null;
}

function showItemPhotoPreview(dataUrl) {
  const preview = $("#item-photo-preview");
  if (dataUrl) {
    preview.src = dataUrl;
    preview.hidden = false;
    $("#remove-item-photo").hidden = false;
  } else {
    preview.removeAttribute("src");
    preview.hidden = true;
    $("#remove-item-photo").hidden = true;
  }
}

function compressPhoto(file) {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith("image/")) return reject(new Error("type"));
    if (file.size > 12 * 1024 * 1024) return reject(new Error("size"));
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("type"));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error("type"));
      image.onload = () => {
        const scale = Math.min(1, 768 / Math.max(image.width, image.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.width * scale));
        canvas.height = Math.max(1, Math.round(image.height * scale));
        const context = canvas.getContext("2d");
        if (!context) return reject(new Error("type"));
        context.fillStyle = "#fff";
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.72));
      };
      image.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

function openPasswordModal() {
  const form = $("#password-form");
  form.reset();
  $("#password-error").hidden = true;
  $("#password-success").hidden = true;
  $("#password-modal").hidden = false;
  form.elements.currentPassword.focus();
}

function closePasswordModal() {
  $("#password-modal").hidden = true;
}

function idFromName(name) {
  const slug = name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return `${slug || "menu-item"}-${Date.now().toString(36)}`;
}

$("#year").textContent = new Date().getFullYear();
setBrand(ui.brand === "center" ? "center" : "clinics");
applyLanguage();

$("#menu-search").addEventListener("input", (event) => { ui.query = event.target.value; renderMenu(); });
$("#admin-search").addEventListener("input", (event) => { ui.adminQuery = event.target.value; renderAdmin(); });
$("#download-menu-csv").addEventListener("click", downloadMenuCsv);
$("#upload-menu-csv").addEventListener("change", (event) => importMenuCsv(event.currentTarget.files?.[0]));
$$('[data-admin-tab]').forEach((button) => button.addEventListener("click", () => setAdminTab(button.dataset.adminTab)));
$("#update-zip-file").addEventListener("change", (event) => {
  const file = event.currentTarget.files?.[0];
  $("#update-selected-file").textContent = file?.name || tr("selectedFileNone");
  $("#update-upload-status").textContent = "";
});
$("#update-upload-form").addEventListener("submit", (event) => {
  event.preventDefault();
  uploadLocalRelease($("#update-zip-file").files?.[0]);
});
$("#update-reload").addEventListener("click", () => {
  window.location.href = `/?brand=${encodeURIComponent(ui.brand)}&view=admin&refresh=1`;
});
$("#menu-toggle").addEventListener("click", () => $("#menu-toggle").getAttribute("aria-expanded") === "true" ? closeDrawer() : openDrawer());
$("#drawer-close").addEventListener("click", closeDrawer);
$("#drawer-scrim").addEventListener("click", closeDrawer);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (!$("#item-modal").hidden) closeItemModal();
    if (!$("#password-modal").hidden) closePasswordModal();
    closeDrawer();
  }
});
$$('[data-brand-choice]').forEach((button) => button.addEventListener("click", () => setBrand(button.dataset.brandChoice)));
$$('[data-language]').forEach((button) => button.addEventListener("click", () => setLanguage(button.dataset.language)));

$$('[data-drawer-action]').forEach((button) => button.addEventListener("click", (event) => {
  event.preventDefault();
  const action = button.dataset.drawerAction;
  if (action === "admin") showAdminView();
  else {
    closeDrawer();
    showMenuView();
    setTimeout(() => $("#menu").scrollIntoView({ behavior: "smooth" }), 40);
  }
}));

$("#back-to-menu").addEventListener("click", showMenuView);
$("#login-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const valid = data.get("username") === "admin" && data.get("password") === getAdminPassword();
  $("#login-error").hidden = valid;
  if (!valid) { $("#login-error").textContent = tr("loginError"); return; }
  ui.isAdmin = true;
  $("#admin-login").hidden = true;
  $("#admin-panel").hidden = false;
  event.currentTarget.reset();
  renderAdmin();
});
$("#password-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const currentPassword = String(data.get("currentPassword") || "");
  const newPassword = String(data.get("newPassword") || "");
  const confirmPassword = String(data.get("confirmPassword") || "");
  let error = "";
  if (currentPassword !== getAdminPassword()) error = tr("passwordError");
  else if (newPassword.length < 8) error = tr("passwordLengthError");
  else if (newPassword !== confirmPassword) error = tr("passwordMismatch");
  $("#password-error").textContent = error;
  $("#password-error").hidden = !error;
  if (error) {
    $("#password-success").hidden = true;
    return;
  }
  localStorage.setItem(ADMIN_PASSWORD_KEY, newPassword);
  updatePreviewCredentials();
  $("#password-success").textContent = tr("passwordChanged");
  $("#password-success").hidden = false;
  form.reset();
});
$("#sign-out").addEventListener("click", () => { ui.isAdmin = false; showAdminView(); });
$("#change-password").addEventListener("click", openPasswordModal);
$("#add-item").addEventListener("click", () => openItemModal());
$("#modal-close").addEventListener("click", closeItemModal);
$("#item-modal").addEventListener("click", (event) => { if (event.target === event.currentTarget) closeItemModal(); });
$("#password-modal-close").addEventListener("click", closePasswordModal);
$("#password-cancel").addEventListener("click", closePasswordModal);
$("#password-modal").addEventListener("click", (event) => { if (event.target === event.currentTarget) closePasswordModal(); });
$("#item-photo").addEventListener("change", async (event) => {
  const file = event.currentTarget.files?.[0];
  if (!file) return;
  $("#item-error").hidden = true;
  try {
    ui.itemPhotoDraft = await compressPhoto(file);
    showItemPhotoPreview(ui.itemPhotoDraft);
  } catch (error) {
    $("#item-error").textContent = tr(error.message === "size" ? "photoSizeError" : "photoError");
    $("#item-error").hidden = false;
  }
});
$("#remove-item-photo").addEventListener("click", () => {
  ui.itemPhotoDraft = "";
  $("#item-photo").value = "";
  showItemPhotoPreview("");
});
$("#item-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const rawPrice = Number(data.get("price"));
  if (!name || !Number.isFinite(rawPrice) || rawPrice < 0) {
    $("#item-error").textContent = tr("itemError");
    $("#item-error").hidden = false;
    return;
  }
  const item = {
    id: ui.editId || idFromName(name),
    name,
    nameAr: String(data.get("nameAr") || "").trim(),
    category: String(data.get("category") || categories[0].id),
    price: Math.round(rawPrice),
    available: form.elements.available.checked,
    photo: ui.itemPhotoDraft
  };
  const index = ui.items.findIndex((candidate) => candidate.id === item.id);
  if (index >= 0) ui.items[index] = item;
  else ui.items.unshift(item);
  saveItems();
  closeItemModal();
});
$("#delete-item").addEventListener("click", () => {
  if (!ui.editId || !confirm(tr("deleteConfirm"))) return;
  ui.items = ui.items.filter((item) => item.id !== ui.editId);
  saveItems();
  closeItemModal();
});

const initialQuery = new URLSearchParams(location.search);
if (initialQuery.get("view") === "admin") showAdminView();
