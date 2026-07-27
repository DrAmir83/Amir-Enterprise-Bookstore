(function(){
"use strict";

/* ===========================================================
   TRANSLATIONS — centralized i18n resource
   =========================================================== */
const translations = {
  en: {
    "nav.home":"Home","nav.about":"About Us","nav.products":"Products","nav.contact":"Contact","nav.cart":"Cart",
    "hero.eyebrow":"Amir Enterprise · Est. Reading","hero.title1":"Discover Your","hero.title2":"Next Great Read",
    "hero.subtitle":"A Malaysian bookshelf for every kind of reader — fiction, business, education and stories for the little ones, delivered to your door.",
    "hero.ctaPrimary":"Browse Books","hero.ctaSecondary":"Learn More","hero.shelfCaption":"— today's shelf at Amir Enterprise —",
    "featured.eyebrow":"On the front table","featured.title":"Featured this week",
    "about.eyebrow":"Who we are","about.title":"A bookstore built on curiosity",
    "about.p1":"Amir Enterprise started as a small stall of second-hand titles and grew into a full online bookstore serving readers across Malaysia. We believe a good book is one of the best value purchases a person can make.",
    "about.p2":"Every title on our shelves is chosen with care — from exam-season textbooks to quiet Sunday-afternoon novels. We work with local distributors and independent authors to keep our catalogue wide, affordable, and genuinely Malaysian.",
    "about.missionTitle":"Our Mission","about.missionText":"To make reading affordable and accessible to every household in Malaysia, one delivery at a time.",
    "about.visionTitle":"Our Vision","about.visionText":"A Malaysia where every child grows up with a shelf of books they chose themselves.",
    "about.qualityTitle":"Quality & Variety","about.qualityText":"Over a thousand titles across fiction, business, education, and children's categories, growing every month.",
    "products.eyebrow":"The catalogue","products.title":"Find your next book","products.subtitle":"Search by title, author, or browse by category.",
    "products.searchPlaceholder":"Search title or author...","products.viewDetails":"View Details","products.addToCart":"Add to Cart",
    "products.noResultsTitle":"No books found","products.noResultsText":"Try a different search term or category.",
    "products.by":"by",
    "cat.all":"All Books","cat.fiction":"Fiction","cat.nonfiction":"Non-Fiction","cat.education":"Education","cat.children":"Children","cat.business":"Business","cat.selfdev":"Self-Development",
    "why.eyebrow":"Why readers stay with us","why.title":"Why Choose Amir Enterprise",
    "why.card1Title":"Chosen with care","why.card1Text":"Every title is reviewed by our team before it reaches the catalogue — no filler, no padding.",
    "why.card2Title":"Delivered across Malaysia","why.card2Text":"From Kelantan to Johor, we ship nationwide with tracked delivery on every order.",
    "why.card3Title":"Prices that make sense","why.card3Text":"Straightforward Ringgit pricing with no hidden fees, from students' textbooks to gift-worthy hardcovers.",
    "contact.eyebrow":"Get in touch","contact.title":"Contact Us","contact.subtitle":"Questions about an order, a bulk purchase, or a book you can't find? Send us a note.",
    "contact.name":"Name","contact.email":"Email","contact.subject":"Subject","contact.message":"Message","contact.send":"Send Message",
    "contact.errName":"Please enter your name.","contact.errEmail":"Please enter a valid email address.","contact.errSubject":"Please enter a subject.","contact.errMessage":"Please enter a message (at least 10 characters).",
    "contact.success":"Thanks — your message has been recorded. We'll reply soon.","contact.error":"Please fix the highlighted fields and try again.",
    "contact.info.emailLabel":"Email","contact.info.phoneLabel":"Phone","contact.info.locationLabel":"Location","contact.info.locationValue":"Tanah Merah, Kelantan, Malaysia",
    "contact.info.hoursLabel":"Operating Hours","contact.info.hoursValue":"Mon–Sat, 9:00 AM – 6:00 PM",
    "footer.tagline":"A Malaysian online bookstore bringing affordable, well-chosen books to every doorstep.",
    "footer.quicklinks":"Quick Links","footer.categories":"Categories","footer.rights":"All Rights Reserved.","footer.privacy":"Privacy Policy","footer.terms":"Terms & Conditions",
    "modal.quantity":"Quantity","modal.addToCart":"Add to Cart","modal.availIn":"In Stock","modal.availLow":"Low Stock","modal.rating":"rating",
    "cart.title":"Your Cart","cart.empty":"Your cart is empty","cart.emptyText":"Browse the catalogue and add a few books you like.","cart.browse":"Browse Books",
    "cart.subtotal":"Subtotal","cart.total":"Total","cart.checkout":"Proceed to Checkout","cart.remove":"Remove",
    "cart.added":"Added to cart","cart.checkoutMsg":"This is a prototype — no real payment has been processed."
  },
  ms: {
    "nav.home":"Laman Utama","nav.about":"Tentang Kami","nav.products":"Produk","nav.contact":"Hubungi","nav.cart":"Troli",
    "hero.eyebrow":"Amir Enterprise · Sejak Membaca","hero.title1":"Temui","hero.title2":"Bacaan Hebat Anda",
    "hero.subtitle":"Rak buku Malaysia untuk setiap jenis pembaca — fiksyen, perniagaan, pendidikan dan cerita untuk si kecil, dihantar ke pintu rumah anda.",
    "hero.ctaPrimary":"Lihat Buku","hero.ctaSecondary":"Ketahui Lebih","hero.shelfCaption":"— rak hari ini di Amir Enterprise —",
    "featured.eyebrow":"Di meja hadapan","featured.title":"Pilihan minggu ini",
    "about.eyebrow":"Siapa kami","about.title":"Kedai buku yang dibina atas rasa ingin tahu",
    "about.p1":"Amir Enterprise bermula sebagai gerai kecil buku terpakai dan berkembang menjadi kedai buku dalam talian yang penuh, melayani pembaca di seluruh Malaysia. Kami percaya buku yang baik adalah salah satu pembelian paling bernilai.",
    "about.p2":"Setiap judul di rak kami dipilih dengan teliti — daripada buku teks musim peperiksaan hingga novel petang Ahad yang tenang. Kami bekerjasama dengan pengedar tempatan dan penulis bebas untuk memastikan katalog kami luas, berpatutan dan benar-benar Malaysia.",
    "about.missionTitle":"Misi Kami","about.missionText":"Menjadikan pembacaan mampu milik dan mudah diakses oleh setiap rumah di Malaysia, satu penghantaran pada satu masa.",
    "about.visionTitle":"Visi Kami","about.visionText":"Sebuah Malaysia di mana setiap kanak-kanak membesar dengan rak buku pilihan mereka sendiri.",
    "about.qualityTitle":"Kualiti & Kepelbagaian","about.qualityText":"Lebih seribu judul merangkumi fiksyen, perniagaan, pendidikan dan kategori kanak-kanak, bertambah setiap bulan.",
    "products.eyebrow":"Katalog","products.title":"Cari buku seterusnya","products.subtitle":"Cari mengikut tajuk, pengarang, atau layari mengikut kategori.",
    "products.searchPlaceholder":"Cari tajuk atau pengarang...","products.viewDetails":"Lihat Butiran","products.addToCart":"Tambah ke Troli",
    "products.noResultsTitle":"Tiada buku dijumpai","products.noResultsText":"Cuba istilah carian atau kategori lain.",
    "products.by":"oleh",
    "cat.all":"Semua Buku","cat.fiction":"Fiksyen","cat.nonfiction":"Bukan Fiksyen","cat.education":"Pendidikan","cat.children":"Kanak-kanak","cat.business":"Perniagaan","cat.selfdev":"Pembangunan Diri",
    "why.eyebrow":"Kenapa pembaca kekal bersama kami","why.title":"Kenapa Pilih Amir Enterprise",
    "why.card1Title":"Dipilih dengan teliti","why.card1Text":"Setiap judul disemak oleh pasukan kami sebelum masuk katalog — tiada pengisi, tiada tambahan sia-sia.",
    "why.card2Title":"Dihantar ke seluruh Malaysia","why.card2Text":"Dari Kelantan hingga Johor, kami menghantar ke seluruh negara dengan penghantaran boleh jejak.",
    "why.card3Title":"Harga yang munasabah","why.card3Text":"Harga Ringgit yang jelas tanpa yuran tersembunyi, daripada buku teks pelajar hingga buku hadiah.",
    "contact.eyebrow":"Hubungi kami","contact.title":"Hubungi Kami","contact.subtitle":"Ada soalan tentang pesanan, pembelian pukal, atau buku yang tidak dijumpai? Hantarkan mesej.",
    "contact.name":"Nama","contact.email":"Emel","contact.subject":"Subjek","contact.message":"Mesej","contact.send":"Hantar Mesej",
    "contact.errName":"Sila masukkan nama anda.","contact.errEmail":"Sila masukkan alamat emel yang sah.","contact.errSubject":"Sila masukkan subjek.","contact.errMessage":"Sila masukkan mesej (sekurang-kurangnya 10 aksara).",
    "contact.success":"Terima kasih — mesej anda telah direkodkan. Kami akan membalas tidak lama lagi.","contact.error":"Sila betulkan ruangan yang ditanda dan cuba lagi.",
    "contact.info.emailLabel":"Emel","contact.info.phoneLabel":"Telefon","contact.info.locationLabel":"Lokasi","contact.info.locationValue":"Tanah Merah, Kelantan, Malaysia",
    "contact.info.hoursLabel":"Waktu Operasi","contact.info.hoursValue":"Isnin–Sabtu, 9:00 pagi – 6:00 petang",
    "footer.tagline":"Kedai buku dalam talian Malaysia yang membawa buku berpatutan dan terpilih ke setiap pintu rumah.",
    "footer.quicklinks":"Pautan Pantas","footer.categories":"Kategori","footer.rights":"Hak Cipta Terpelihara.","footer.privacy":"Dasar Privasi","footer.terms":"Terma & Syarat",
    "modal.quantity":"Kuantiti","modal.addToCart":"Tambah ke Troli","modal.availIn":"Ada Stok","modal.availLow":"Stok Terhad","modal.rating":"penilaian",
    "cart.title":"Troli Anda","cart.empty":"Troli anda kosong","cart.emptyText":"Layari katalog dan tambah beberapa buku kegemaran anda.","cart.browse":"Lihat Buku",
    "cart.subtotal":"Jumlah Kecil","cart.total":"Jumlah","cart.checkout":"Teruskan ke Pembayaran","cart.remove":"Buang",
    "cart.added":"Ditambah ke troli","cart.checkoutMsg":"Ini adalah prototaip — tiada pembayaran sebenar diproses."
  },
  zh: {
    "nav.home":"首页","nav.about":"关于我们","nav.products":"图书","nav.contact":"联系我们","nav.cart":"购物车",
    "hero.eyebrow":"Amir Enterprise · 阅读始于此","hero.title1":"发现你的","hero.title2":"下一本好书",
    "hero.subtitle":"为每一位读者准备的马来西亚书架——小说、商业、教育书籍，还有给孩子们的故事，直接送到您家门口。",
    "hero.ctaPrimary":"浏览图书","hero.ctaSecondary":"了解更多","hero.shelfCaption":"— Amir Enterprise 今日书架 —",
    "featured.eyebrow":"本周精选","featured.title":"本周推荐",
    "about.eyebrow":"关于我们","about.title":"因好奇心而生的书店",
    "about.p1":"Amir Enterprise 最初只是一个小小的二手书摊，如今已成长为服务全马来西亚读者的线上书店。我们相信，一本好书是最划算的消费之一。",
    "about.p2":"我们精心挑选架上的每一本书——从考试季的教科书到周日午后的静谧小说。我们与本地经销商及独立作者合作，让书目更丰富、更实惠，也更贴近马来西亚。",
    "about.missionTitle":"我们的使命","about.missionText":"让马来西亚每个家庭都能负担得起、方便地阅读，一次配送、一份坚持。",
    "about.visionTitle":"我们的愿景","about.visionText":"愿马来西亚的每个孩子，都能在自己挑选的书架旁长大。",
    "about.qualityTitle":"品质与多样性","about.qualityText":"涵盖小说、商业、教育及儿童类别的上千种书目，且每月持续增加。",
    "products.eyebrow":"图书目录","products.title":"寻找您的下一本书","products.subtitle":"按书名、作者搜索，或按分类浏览。",
    "products.searchPlaceholder":"搜索书名或作者...","products.viewDetails":"查看详情","products.addToCart":"加入购物车",
    "products.noResultsTitle":"未找到相关图书","products.noResultsText":"请尝试其他搜索词或分类。",
    "products.by":"作者：",
    "cat.all":"全部图书","cat.fiction":"小说","cat.nonfiction":"非小说","cat.education":"教育","cat.children":"儿童","cat.business":"商业","cat.selfdev":"自我提升",
    "why.eyebrow":"读者选择我们的原因","why.title":"为什么选择 Amir Enterprise",
    "why.card1Title":"精心挑选","why.card1Text":"每一本书都经过团队审核后才会上架——没有滥竽充数。",
    "why.card2Title":"配送全马来西亚","why.card2Text":"从吉兰丹到柔佛，我们提供全国范围的可追踪配送服务。",
    "why.card3Title":"价格实在","why.card3Text":"清晰的令吉定价，没有隐藏费用，从学生教科书到精美礼品书应有尽有。",
    "contact.eyebrow":"联系我们","contact.title":"联系我们","contact.subtitle":"对订单、批量采购或找不到的书有疑问？给我们留言吧。",
    "contact.name":"姓名","contact.email":"电子邮件","contact.subject":"主题","contact.message":"留言内容","contact.send":"发送信息",
    "contact.errName":"请输入您的姓名。","contact.errEmail":"请输入有效的电子邮件地址。","contact.errSubject":"请输入主题。","contact.errMessage":"请输入留言内容（至少10个字符）。",
    "contact.success":"感谢您——您的留言已记录，我们会尽快回复。","contact.error":"请修正标记的字段后重试。",
    "contact.info.emailLabel":"电子邮件","contact.info.phoneLabel":"电话","contact.info.locationLabel":"地址","contact.info.locationValue":"Tanah Merah, Kelantan, 马来西亚",
    "contact.info.hoursLabel":"营业时间","contact.info.hoursValue":"周一至周六，上午9点至下午6点",
    "footer.tagline":"一家将实惠精选好书送到每家每户的马来西亚线上书店。",
    "footer.quicklinks":"快速链接","footer.categories":"分类","footer.rights":"版权所有。","footer.privacy":"隐私政策","footer.terms":"条款与细则",
    "modal.quantity":"数量","modal.addToCart":"加入购物车","modal.availIn":"有货","modal.availLow":"库存紧张","modal.rating":"评分",
    "cart.title":"您的购物车","cart.empty":"购物车是空的","cart.emptyText":"浏览目录，添加您喜欢的图书吧。","cart.browse":"浏览图书",
    "cart.subtotal":"小计","cart.total":"总计","cart.checkout":"前往结账","cart.remove":"移除",
    "cart.added":"已加入购物车","cart.checkoutMsg":"这是一个原型演示——未处理任何真实付款。"
  },
  ta: {
    "nav.home":"முகப்பு","nav.about":"எங்களைப் பற்றி","nav.products":"புத்தகங்கள்","nav.contact":"தொடர்பு","nav.cart":"கார்ட்",
    "hero.eyebrow":"Amir Enterprise · வாசிப்பு தொடங்கும் இடம்","hero.title1":"உங்கள்","hero.title2":"அடுத்த சிறந்த நூலைக் கண்டறியுங்கள்",
    "hero.subtitle":"ஒவ்வொரு வாசகருக்கும் ஏற்ற மலேசிய புத்தக அலமாரி — புனைகதை, வணிகம், கல்வி மற்றும் சிறார்களுக்கான கதைகள், உங்கள் வீட்டு வாசலுக்கே.",
    "hero.ctaPrimary":"புத்தகங்களை காண்க","hero.ctaSecondary":"மேலும் அறிக","hero.shelfCaption":"— இன்றைய Amir Enterprise அலமாரி —",
    "featured.eyebrow":"இந்த வாரத் தேர்வுகள்","featured.title":"இந்த வாரம் சிறப்பிக்கப்பட்டவை",
    "about.eyebrow":"நாங்கள் யார்","about.title":"ஆர்வத்தில் கட்டப்பட்ட புத்தக நிலையம்",
    "about.p1":"Amir Enterprise ஒரு சிறிய பழைய புத்தக கடையாகத் தொடங்கி, மலேசியா முழுவதும் வாசகர்களுக்கு சேவை செய்யும் முழுமையான ஆன்லைன் புத்தகக் கடையாக வளர்ந்துள்ளது. ஒரு நல்ல புத்தகம் சிறந்த மதிப்புள்ள வாங்குதல் என்று நாங்கள் நம்புகிறோம்.",
    "about.p2":"எங்கள் அலமாரியில் உள்ள ஒவ்வொரு தலைப்பும் கவனமாகத் தேர்ந்தெடுக்கப்படுகிறது — தேர்வு காலப் பாடப்புத்தகங்கள் முதல் அமைதியான ஞாயிறு மதிய நாவல்கள் வரை. எங்கள் பட்டியலை பரந்த, மலிவான மற்றும் உண்மையான மலேசியமாக வைத்திருக்க உள்ளூர் விநியோகஸ்தர்கள் மற்றும் சுயாதீன எழுத்தாளர்களுடன் இணைந்து செயல்படுகிறோம்.",
    "about.missionTitle":"எங்கள் நோக்கம்","about.missionText":"மலேசியாவின் ஒவ்வொரு வீட்டிற்கும் வாசிப்பை மலிவானதாகவும் அணுகக்கூடியதாகவும் மாற்றுவது, ஒரு டெலிவரியாக ஒரு முறை.",
    "about.visionTitle":"எங்கள் தொலைநோக்கு","about.visionText":"ஒவ்வொரு குழந்தையும் தாங்களே தேர்ந்தெடுத்த புத்தக அலமாரியுடன் வளரும் ஒரு மலேசியா.",
    "about.qualityTitle":"தரம் & வகைகள்","about.qualityText":"புனைகதை, வணிகம், கல்வி மற்றும் சிறார் பிரிவுகளில் ஆயிரத்திற்கும் மேற்பட்ட தலைப்புகள், ஒவ்வொரு மாதமும் வளர்கிறது.",
    "products.eyebrow":"பட்டியல்","products.title":"உங்கள் அடுத்த புத்தகத்தைக் கண்டறியுங்கள்","products.subtitle":"தலைப்பு, ஆசிரியர் மூலம் தேடுங்கள் அல்லது வகை மூலம் உலாவுங்கள்.",
    "products.searchPlaceholder":"தலைப்பு அல்லது ஆசிரியரைத் தேடுங்கள்...","products.viewDetails":"விவரங்களைக் காண்க","products.addToCart":"கார்ட்டில் சேர்க்க",
    "products.noResultsTitle":"புத்தகங்கள் இல்லை","products.noResultsText":"வேறு தேடல் சொல் அல்லது வகையை முயற்சிக்கவும்.",
    "products.by":"ஆசிரியர்:",
    "cat.all":"அனைத்து புத்தகங்கள்","cat.fiction":"புனைகதை","cat.nonfiction":"புனைவல்லாதவை","cat.education":"கல்வி","cat.children":"சிறார்","cat.business":"வணிகம்","cat.selfdev":"சுய மேம்பாடு",
    "why.eyebrow":"வாசகர்கள் எங்களுடன் தொடர்வதற்கான காரணம்","why.title":"Amir Enterprise ஐ ஏன் தேர்வு செய்ய வேண்டும்",
    "why.card1Title":"கவனமாக தேர்ந்தெடுக்கப்பட்டது","why.card1Text":"ஒவ்வொரு தலைப்பும் பட்டியலை அடைவதற்கு முன் எங்கள் குழுவால் மதிப்பாய்வு செய்யப்படுகிறது.",
    "why.card2Title":"மலேசியா முழுவதும் டெலிவரி","why.card2Text":"கிளாந்தான் முதல் ஜொகூர் வரை, ஒவ்வொரு ஆர்டரிலும் கண்காணிக்கக்கூடிய டெலிவரியுடன் நாடு முழுவதும் அனுப்புகிறோம்.",
    "why.card3Title":"பொருத்தமான விலைகள்","why.card3Text":"மறைமுக கட்டணங்கள் இல்லாத தெளிவான ரிங்கிட் விலை நிர்ணயம், மாணவர் பாடப்புத்தகங்கள் முதல் பரிசு புத்தகங்கள் வரை.",
    "contact.eyebrow":"தொடர்பு கொள்ளுங்கள்","contact.title":"எங்களை தொடர்பு கொள்ளுங்கள்","contact.subtitle":"ஆர்டர், மொத்த கொள்முதல் அல்லது கிடைக்காத புத்தகம் பற்றி கேள்விகளா? எங்களுக்கு செய்தி அனுப்புங்கள்.",
    "contact.name":"பெயர்","contact.email":"மின்னஞ்சல்","contact.subject":"பொருள்","contact.message":"செய்தி","contact.send":"செய்தி அனுப்புக",
    "contact.errName":"உங்கள் பெயரை உள்ளிடவும்.","contact.errEmail":"சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும்.","contact.errSubject":"பொருளை உள்ளிடவும்.","contact.errMessage":"குறைந்தது 10 எழுத்துகளுடன் செய்தியை உள்ளிடவும்.",
    "contact.success":"நன்றி — உங்கள் செய்தி பதிவு செய்யப்பட்டது. விரைவில் பதிலளிப்போம்.","contact.error":"குறிக்கப்பட்ட புலங்களை சரிசெய்து மீண்டும் முயற்சிக்கவும்.",
    "contact.info.emailLabel":"மின்னஞ்சல்","contact.info.phoneLabel":"தொலைபேசி","contact.info.locationLabel":"இடம்","contact.info.locationValue":"Tanah Merah, கிளாந்தான், மலேசியா",
    "contact.info.hoursLabel":"செயல்பாட்டு நேரம்","contact.info.hoursValue":"திங்கள்–சனி, காலை 9 – மாலை 6",
    "footer.tagline":"மலிவான, கவனமாகத் தேர்ந்தெடுக்கப்பட்ட புத்தகங்களை ஒவ்வொரு வீட்டு வாசலுக்கும் கொண்டு வரும் மலேசிய ஆன்லைன் புத்தகக் கடை.",
    "footer.quicklinks":"விரைவு இணைப்புகள்","footer.categories":"வகைகள்","footer.rights":"அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.","footer.privacy":"தனியுரிமைக் கொள்கை","footer.terms":"விதிமுறைகள் & நிபந்தனைகள்",
    "modal.quantity":"அளவு","modal.addToCart":"கார்ட்டில் சேர்க்க","modal.availIn":"கையிருப்பில் உள்ளது","modal.availLow":"குறைந்த கையிருப்பு","modal.rating":"மதிப்பீடு",
    "cart.title":"உங்கள் கார்ட்","cart.empty":"உங்கள் கார்ட் காலியாக உள்ளது","cart.emptyText":"பட்டியலை உலாவி நீங்கள் விரும்பும் புத்தகங்களைச் சேர்க்கவும்.","cart.browse":"புத்தகங்களை காண்க",
    "cart.subtotal":"கூட்டுத்தொகை","cart.total":"மொத்தம்","cart.checkout":"பணம் செலுத்த தொடரவும்","cart.remove":"நீக்கு",
    "cart.added":"கார்ட்டில் சேர்க்கப்பட்டது","cart.checkoutMsg":"இது ஒரு முன்மாதிரி — உண்மையான கட்டணம் எதுவும் செயலாக்கப்படவில்லை."
  }
};
const langNames = {en:"English", ms:"Bahasa Melayu", zh:"中文", ta:"தமிழ்"};

function t(key){
  const lang = state.lang;
  return (translations[lang] && translations[lang][key]) || translations.en[key] || key;
}

/* ===========================================================
   BOOK DATA — replace/add books here.
   category values must be one of: fiction, nonfiction, education, children, business, selfdev
   coverColor accepts any two of the palette tokens for the gradient.
   =========================================================== */
const books = [
  {id:1, title:"The Silent Monsoon", author:"Aisha Rahman", category:"fiction", price:39.90, rating:4.5, featured:true,
    desc:"A quiet coastal town braces for change as an unexpected storm rewrites three lives over one long monsoon season.",
    cover:["#7A2E2E","#5c2222"]},
  {id:2, title:"Kopi Talk", author:"Daniel Wong", category:"nonfiction", price:29.90, rating:4.2, featured:false,
    desc:"A warm, essay-style tour through Malaysia's coffee-shop culture, one kopi-o at a time.",
    cover:["#1B2A4A","#2A3E63"]},
  {id:3, title:"Calculus Made Clear", author:"Prof. Lim Wei Ken", category:"education", price:45.00, rating:4.7, featured:true,
    desc:"A friendly, exam-focused walkthrough of calculus fundamentals for pre-university and first-year students.",
    cover:["#4C6B4F","#3a5540"]},
  {id:4, title:"The Dragon Who Forgot to Roar", author:"Nurul Huda", category:"children", price:24.90, rating:4.9, featured:true,
    desc:"A gentle picture book about a young dragon learning that quiet courage counts too.",
    cover:["#B8863B","#D4A857"]},
  {id:5, title:"Scaling Small", author:"Marcus Tan", category:"business", price:49.90, rating:4.4, featured:false,
    desc:"Practical lessons on growing a Malaysian SME without losing the culture that made it work.",
    cover:["#2F5D62","#234649"]},
  {id:6, title:"The Habit Compass", author:"Priya Devi", category:"selfdev", price:35.00, rating:4.6, featured:false,
    desc:"A practical framework for building habits that survive busy seasons and bad weeks.",
    cover:["#2A2620","#443d31"]},
  {id:7, title:"Islands of Ash", author:"Farid Osman", category:"fiction", price:42.00, rating:4.3, featured:false,
    desc:"A slow-burning literary thriller set across three islands and two generations of one family.",
    cover:["#7A2E2E","#94413f"]},
  {id:8, title:"A Short History of Nusantara", author:"Dr. Lim Bee Hoon", category:"nonfiction", price:55.00, rating:4.8, featured:false,
    desc:"An accessible survey of the Malay Archipelago's history, from early trade routes to independence.",
    cover:["#1B2A4A","#16223c"]},
  {id:9, title:"Algebra for Everyone", author:"Prof. Lim Wei Ken", category:"education", price:39.00, rating:4.1, featured:false,
    desc:"Step-by-step algebra practice built around real SPM-style questions and worked solutions.",
    cover:["#4C6B4F","#5c7f60"]},
  {id:10, title:"Little Explorers: Under the Sea", author:"Nurul Huda", category:"children", price:22.90, rating:4.7, featured:false,
    desc:"A bright, bilingual-friendly picture book introducing young readers to ocean life.",
    cover:["#2F5D62","#3d7075"]}
];

const categories = ["all","fiction","nonfiction","education","children","business","selfdev"];

/* ===========================================================
   STATE
   =========================================================== */
const state = {
  lang: localStorage.getItem("amir_lang") || "en",
  cart: JSON.parse(localStorage.getItem("amir_cart") || "[]"),
  activeCategory: "all",
  searchTerm: ""
};

function saveCart(){ localStorage.setItem("amir_cart", JSON.stringify(state.cart)); }
function fmtRM(n){ return "RM" + n.toFixed(2); }
function bookById(id){ return books.find(b => b.id === id); }

/* ===========================================================
   I18N RENDER — updates every [data-key] element on language change
   =========================================================== */
function applyTranslations(){
  document.documentElement.lang = state.lang;
  document.querySelectorAll("[data-key]").forEach(el => {
    el.textContent = t(el.getAttribute("data-key"));
  });
  document.querySelectorAll("[data-key-placeholder]").forEach(el => {
    el.setAttribute("placeholder", t(el.getAttribute("data-key-placeholder")));
  });
  document.getElementById("langLabel").textContent = langNames[state.lang];
  document.querySelectorAll("#langMenu button").forEach(b=>{
    b.setAttribute("aria-checked", b.dataset.lang === state.lang ? "true" : "false");
  });
  renderFilterChips();
  renderBooks();
  renderFeatured();
  renderFooterCategories();
  renderCart();
}

/* ===========================================================
   NAV: mobile menu, active link highlight, scroll
   =========================================================== */
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
hamburger.addEventListener("click", ()=>{
  const isOpen = navLinks.classList.toggle("open");
  hamburger.classList.toggle("open", isOpen);
  hamburger.setAttribute("aria-expanded", isOpen);
});
navLinks.querySelectorAll("a").forEach(a=>{
  a.addEventListener("click", ()=>{
    navLinks.classList.remove("open");
    hamburger.classList.remove("open");
    hamburger.setAttribute("aria-expanded","false");
  });
});

const sections = ["home","about","products","contact"];
function onScrollNav(){
  let current = "home";
  for(const id of sections){
    const el = document.getElementById(id);
    if(el && el.getBoundingClientRect().top - 100 <= 0) current = id;
  }
  navLinks.querySelectorAll("a").forEach(a=>{
    a.classList.toggle("active", a.getAttribute("href") === "#"+current);
  });
}
window.addEventListener("scroll", onScrollNav, {passive:true});

/* ===========================================================
   LANGUAGE SWITCHER
   =========================================================== */
const langBtn = document.getElementById("langBtn");
const langMenu = document.getElementById("langMenu");
langBtn.addEventListener("click", ()=>{
  const open = langMenu.classList.toggle("open");
  langBtn.setAttribute("aria-expanded", open);
});
document.addEventListener("click", (e)=>{
  if(!langBtn.contains(e.target) && !langMenu.contains(e.target)) langMenu.classList.remove("open");
});
langMenu.querySelectorAll("button").forEach(btn=>{
  btn.addEventListener("click", ()=>{
    state.lang = btn.dataset.lang;
    localStorage.setItem("amir_lang", state.lang);
    langMenu.classList.remove("open");
    applyTranslations();
  });
});

/* ===========================================================
   HERO BOOKSHELF (signature element)
   =========================================================== */
function renderShelf(){
  const shelf = document.getElementById("heroShelf");
  const heights = [70,95,60,100,80,55,90,65,100,75,85,60];
  const colors = ["#7A2E2E","#1B2A4A","#4C6B4F","#B8863B","#2F5D62","#94413f"];
  shelf.innerHTML = "";
  books.slice(0,12).forEach((b,i)=>{
    const div = document.createElement("div");
    div.className = "spine";
    div.style.height = heights[i % heights.length] + "%";
    div.style.background = colors[i % colors.length];
    div.style.animationDelay = (i*0.05)+"s";
    const span = document.createElement("span");
    span.textContent = b.title.length > 16 ? b.title.slice(0,16)+"…" : b.title;
    div.appendChild(span);
    shelf.appendChild(div);
  });
}

/* ===========================================================
   FEATURED STRIP
   =========================================================== */
function renderFeatured(){
  const wrap = document.getElementById("featuredStrip");
  wrap.innerHTML = "";
  books.filter(b=>b.featured).forEach(b=>{
    const card = document.createElement("div");
    card.className = "featured-card";
    card.innerHTML = `
      <div class="cover" style="height:130px;background:linear-gradient(160deg, ${b.cover[0]}, ${b.cover[1]})">${escapeHtml(b.title)}</div>
      <div class="fc-body">
        <h4>${escapeHtml(b.title)}</h4>
        <div class="price">${fmtRM(b.price)}</div>
      </div>`;
    card.style.cursor = "pointer";
    card.addEventListener("click", ()=>openModal(b.id));
    wrap.appendChild(card);
  });
}

/* ===========================================================
   FILTER CHIPS
   =========================================================== */
function renderFilterChips(){
  const wrap = document.getElementById("filterChips");
  wrap.innerHTML = "";
  categories.forEach(cat=>{
    const btn = document.createElement("button");
    btn.className = "chip";
    btn.type = "button";
    btn.textContent = t("cat."+cat);
    btn.setAttribute("aria-pressed", state.activeCategory === cat ? "true":"false");
    btn.addEventListener("click", ()=>{
      state.activeCategory = cat;
      renderFilterChips();
      renderBooks();
    });
    wrap.appendChild(btn);
  });
}

/* ===========================================================
   PRODUCT GRID + SEARCH
   =========================================================== */
const searchInput = document.getElementById("searchInput");
searchInput.addEventListener("input", (e)=>{
  state.searchTerm = e.target.value.trim().toLowerCase();
  renderBooks();
});

function escapeHtml(str){
  const d = document.createElement("div");
  d.textContent = str;
  return d.innerHTML;
}

function renderBooks(){
  const grid = document.getElementById("bookGrid");
  let list = books.filter(b=>{
    const matchesCat = state.activeCategory === "all" || b.category === state.activeCategory;
    const matchesSearch = !state.searchTerm ||
      b.title.toLowerCase().includes(state.searchTerm) ||
      b.author.toLowerCase().includes(state.searchTerm);
    return matchesCat && matchesSearch;
  });

  grid.innerHTML = "";
  if(list.length === 0){
    grid.innerHTML = `<div class="empty-state">
      <h3>${t("products.noResultsTitle")}</h3>
      <p>${t("products.noResultsText")}</p>
    </div>`;
    return;
  }

  list.forEach(b=>{
    const card = document.createElement("div");
    card.className = "book-card";
    card.innerHTML = `
      <div class="cover-wrap">
        <div class="cover" style="background:linear-gradient(160deg, ${b.cover[0]}, ${b.cover[1]})">
          <span class="cover-cat">${t("cat."+b.category)}</span>
          ${escapeHtml(b.title)}
        </div>
        <div class="price-tag">${fmtRM(b.price)}</div>
      </div>
      <div class="book-info">
        <h3>${escapeHtml(b.title)}</h3>
        <div class="author">${t("products.by")} ${escapeHtml(b.author)}</div>
        <div class="rating">★ ${b.rating.toFixed(1)}</div>
        <p class="desc">${escapeHtml(b.desc)}</p>
        <div class="book-actions">
          <button class="btn btn-outline btn-sm" data-action="view" data-id="${b.id}">${t("products.viewDetails")}</button>
          <button class="btn btn-primary btn-sm" data-action="add" data-id="${b.id}">${t("products.addToCart")}</button>
        </div>
      </div>`;
    grid.appendChild(card);
  });

  grid.querySelectorAll('[data-action="view"]').forEach(btn=>{
    btn.addEventListener("click", ()=> openModal(Number(btn.dataset.id)));
  });
  grid.querySelectorAll('[data-action="add"]').forEach(btn=>{
    btn.addEventListener("click", ()=> { addToCart(Number(btn.dataset.id), 1); showToast(t("cart.added")); });
  });
}

function renderFooterCategories(){
  const ul = document.getElementById("footerCategories");
  ul.innerHTML = "";
  categories.filter(c=>c!=="all").forEach(cat=>{
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = "#products";
    a.textContent = t("cat."+cat);
    a.addEventListener("click", ()=>{ state.activeCategory = cat; renderFilterChips(); renderBooks(); });
    li.appendChild(a);
    ul.appendChild(li);
  });
}

/* ===========================================================
   PRODUCT MODAL
   =========================================================== */
const bookModal = document.getElementById("bookModal");
const modalContent = document.getElementById("modalContent");
let modalQty = 1;

function openModal(id){
  const b = bookById(id);
  if(!b) return;
  modalQty = 1;
  const availClass = b.rating >= 4.5 ? "in" : "low";
  const availText = b.rating >= 4.5 ? t("modal.availIn") : t("modal.availLow");
  modalContent.innerHTML = `
    <div class="modal-body">
      <div class="modal-cover" style="background:linear-gradient(160deg, ${b.cover[0]}, ${b.cover[1]})">
        ${escapeHtml(b.title)}
        <button class="modal-close" id="modalCloseBtn" aria-label="${t('modal.close') || 'Close'}">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
      </div>
      <div class="modal-info">
        <h3 id="modalTitle">${escapeHtml(b.title)}</h3>
        <div class="author">${t("products.by")} ${escapeHtml(b.author)}</div>
        <div class="modal-meta">
          <span>★ ${b.rating.toFixed(1)} ${t("modal.rating")}</span>
          <span>${t("cat."+b.category)}</span>
        </div>
        <span class="avail ${availClass}">${availText}</span>
        <p class="modal-desc">${escapeHtml(b.desc)}</p>
        <div class="modal-price">${fmtRM(b.price)}</div>
        <div class="modal-qty">
          <span style="font-size:13.5px;font-weight:600;color:var(--ink-navy);">${t("modal.quantity")}</span>
          <button class="qty-btn" id="qtyMinus" aria-label="Decrease quantity">−</button>
          <span class="qty-val" id="qtyVal">1</span>
          <button class="qty-btn" id="qtyPlus" aria-label="Increase quantity">+</button>
        </div>
        <div class="modal-actions">
          <button class="btn btn-primary" id="modalAddBtn">${t("modal.addToCart")}</button>
        </div>
      </div>
    </div>`;
  document.getElementById("modalCloseBtn").addEventListener("click", closeModal);
  document.getElementById("qtyMinus").addEventListener("click", ()=>{
    modalQty = Math.max(1, modalQty-1);
    document.getElementById("qtyVal").textContent = modalQty;
  });
  document.getElementById("qtyPlus").addEventListener("click", ()=>{
    modalQty = modalQty+1;
    document.getElementById("qtyVal").textContent = modalQty;
  });
  document.getElementById("modalAddBtn").addEventListener("click", ()=>{
    addToCart(b.id, modalQty);
    showToast(t("cart.added"));
    closeModal();
  });
  if(typeof bookModal.showModal === "function"){
    bookModal.showModal();
  }
}
function closeModal(){
  if(bookModal.open) bookModal.close();
}
bookModal.addEventListener("click", (e)=>{
  const rect = bookModal.getBoundingClientRect();
  const inside = e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom;
  if(!inside) closeModal();
});

/* ===========================================================
   CART
   =========================================================== */
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const cartBtn = document.getElementById("cartBtn");
const cartClose = document.getElementById("cartClose");

function addToCart(id, qty){
  const existing = state.cart.find(i=>i.id===id);
  if(existing) existing.qty += qty;
  else state.cart.push({id, qty});
  saveCart();
  renderCart();
}
function removeFromCart(id){
  state.cart = state.cart.filter(i=>i.id!==id);
  saveCart();
  renderCart();
}
function changeQty(id, delta){
  const item = state.cart.find(i=>i.id===id);
  if(!item) return;
  item.qty += delta;
  if(item.qty <= 0){ removeFromCart(id); return; }
  saveCart();
  renderCart();
}
function cartTotals(){
  let subtotal = 0, count = 0;
  state.cart.forEach(i=>{
    const b = bookById(i.id);
    if(b){ subtotal += b.price * i.qty; count += i.qty; }
  });
  return {subtotal, count};
}
function renderCart(){
  const itemsWrap = document.getElementById("cartItems");
  const {subtotal, count} = cartTotals();
  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartSubtotal").textContent = fmtRM(subtotal);
  document.getElementById("cartTotal").textContent = fmtRM(subtotal);
  document.getElementById("checkoutBtn").disabled = state.cart.length === 0;

  if(state.cart.length === 0){
    itemsWrap.innerHTML = `<div class="cart-empty">
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
      <h3>${t("cart.empty")}</h3>
      <p style="margin:8px 0 20px;font-size:14px;">${t("cart.emptyText")}</p>
      <a href="#products" class="btn btn-outline btn-sm" id="cartEmptyBrowse">${t("cart.browse")}</a>
    </div>`;
    const link = document.getElementById("cartEmptyBrowse");
    if(link) link.addEventListener("click", closeCart);
    return;
  }

  itemsWrap.innerHTML = "";
  state.cart.forEach(item=>{
    const b = bookById(item.id);
    if(!b) return;
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <div class="ci-cover" style="background:linear-gradient(160deg, ${b.cover[0]}, ${b.cover[1]})">${escapeHtml(b.title.slice(0,10))}</div>
      <div class="ci-info">
        <h4>${escapeHtml(b.title)}</h4>
        <div class="ci-price">${fmtRM(b.price)}</div>
        <div class="qty-row">
          <button class="qty-btn" data-act="minus" data-id="${b.id}" aria-label="Decrease quantity">−</button>
          <span class="qty-val">${item.qty}</span>
          <button class="qty-btn" data-act="plus" data-id="${b.id}" aria-label="Increase quantity">+</button>
          <button class="remove-link" data-act="remove" data-id="${b.id}">${t("cart.remove")}</button>
        </div>
      </div>`;
    itemsWrap.appendChild(row);
  });
  itemsWrap.querySelectorAll('[data-act="minus"]').forEach(b=>b.addEventListener("click",()=>changeQty(Number(b.dataset.id),-1)));
  itemsWrap.querySelectorAll('[data-act="plus"]').forEach(b=>b.addEventListener("click",()=>changeQty(Number(b.dataset.id),1)));
  itemsWrap.querySelectorAll('[data-act="remove"]').forEach(b=>b.addEventListener("click",()=>removeFromCart(Number(b.dataset.id))));
}

function openCart(){
  cartDrawer.classList.add("open");
  overlay.classList.add("open");
  cartDrawer.setAttribute("aria-hidden","false");
  cartClose.focus();
}
function closeCart(){
  cartDrawer.classList.remove("open");
  overlay.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden","true");
  cartBtn.focus();
}
cartBtn.addEventListener("click", openCart);
cartClose.addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
document.addEventListener("keydown", (e)=>{
  if(e.key === "Escape" && cartDrawer.classList.contains("open")) closeCart();
});
document.getElementById("checkoutBtn").addEventListener("click", ()=>{
  if(state.cart.length === 0) return;
  showToast(t("cart.checkoutMsg"), "success");
});

/* ===========================================================
   TOAST
   =========================================================== */
function showToast(msg, kind){
  const region = document.getElementById("toast-region");
  const toast = document.createElement("div");
  toast.className = "toast" + (kind==="success" ? " success":"");
  toast.textContent = msg;
  region.appendChild(toast);
  setTimeout(()=>{ toast.style.transition="opacity .3s ease"; toast.style.opacity="0"; setTimeout(()=>toast.remove(),300); }, 2600);
}

/* ===========================================================
   CONTACT FORM VALIDATION
   =========================================================== */
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
contactForm.addEventListener("submit", (e)=>{
  e.preventDefault();
  const fields = {
    name: {el: document.getElementById("cf-name"), wrap: document.getElementById("field-name"), valid: v=>v.trim().length>0},
    email: {el: document.getElementById("cf-email"), wrap: document.getElementById("field-email"), valid: v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)},
    subject: {el: document.getElementById("cf-subject"), wrap: document.getElementById("field-subject"), valid: v=>v.trim().length>0},
    message: {el: document.getElementById("cf-message"), wrap: document.getElementById("field-message"), valid: v=>v.trim().length>=10}
  };
  let allValid = true;
  Object.values(fields).forEach(f=>{
    const ok = f.valid(f.el.value);
    f.wrap.classList.toggle("invalid", !ok);
    if(!ok) allValid = false;
  });
  formStatus.className = "form-status";
  if(!allValid){
    formStatus.textContent = t("contact.error");
    formStatus.classList.add("error");
    return;
  }
  formStatus.textContent = t("contact.success");
  formStatus.classList.add("success");
  contactForm.reset();
});

/* ===========================================================
   SCROLL REVEAL
   =========================================================== */
const revealObserver = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting) entry.target.classList.add("in");
  });
}, {threshold:0.15});
document.querySelectorAll(".reveal").forEach(el=>revealObserver.observe(el));

/* ===========================================================
   INIT
   =========================================================== */
renderShelf();
applyTranslations();
onScrollNav();

})();
