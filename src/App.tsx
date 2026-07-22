import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

// Define navigation tabs
type TabId = 'anasayfa' | 'hikaye' | 'menu' | 'ulasim';

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  category: 'COFFEE' | 'SPECIALITY' | 'BRUNCH' | 'ALL DAY MENU' | 'OTHER' | 'DESSERT';
  image: string;
  alt: string;
}

export default function App() {
  const [currentTab, setCurrentTab] = useState<TabId>('anasayfa');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  // Complete updated Menu Items with exact requested prices and details
  const menuItems: MenuItem[] = [
    // --- COFFEE ---
    {
      id: 1,
      name: 'Espresso',
      description: 'Özenle seçilmiş ve kavrulmuş çekirdeklerimizden elde edilen yoğun ve aromatik klasik İtalyan espressosu.',
      price: '145₺',
      category: 'COFFEE',
      image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=500&auto=format&fit=crop&q=80',
      alt: 'Espresso'
    },
    {
      id: 2,
      name: 'Ristretto',
      description: 'Espressoya göre daha kısa sürede demlenen, daha yoğun ve gövdeli bir lezzet.',
      price: '150₺',
      category: 'COFFEE',
      image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&auto=format&fit=crop&q=80',
      alt: 'Ristretto'
    },
    {
      id: 3,
      name: 'Macchiato',
      description: 'Klasik yoğun espressonun üzerine eklenen az miktarda kadifemsi süt köpüğü ile.',
      price: '155₺',
      category: 'COFFEE',
      image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=500&auto=format&fit=crop&q=80',
      alt: 'Macchiato'
    },
    {
      id: 4,
      name: 'Americano',
      description: 'Çift shot espressonun sıcak su ile mükemmel dengelenmesiyle hazırlanan klasik ve karakteristik tat.',
      price: '190₺',
      category: 'COFFEE',
      image: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=500&auto=format&fit=crop&q=80',
      alt: 'Americano'
    },
    {
      id: 5,
      name: 'Cortado',
      description: 'Espresso ve sıcak sütün yarı yarıya oranla buluşmasıyla hazırlanan, dengeli ve yoğun bir kahve deneyimi.',
      price: '195₺',
      category: 'COFFEE',
      image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=500&auto=format&fit=crop&q=80',
      alt: 'Cortado'
    },
    {
      id: 6,
      name: 'Latte',
      description: 'Espresso üzerine eklenen ipeksi sıcak süt ve hafif köpük. (+Karamel, Vanilya, Fındık, Hindistan Cevizi aroması: +25₺)',
      price: '205₺',
      category: 'COFFEE',
      image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500&auto=format&fit=crop&q=80',
      alt: 'Latte'
    },
    {
      id: 7,
      name: 'Flat White',
      description: 'Double shot espresso üzerine eklenen daha az köpüklü, yoğun sütlü ve kadifemsi dokulu favori lezzet.',
      price: '205₺',
      category: 'COFFEE',
      image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?w=500&auto=format&fit=crop&q=80',
      alt: 'Flat White'
    },
    {
      id: 8,
      name: 'Cappuccino',
      description: 'Eşit oranlarda espresso, sıcak süt ve bol süt köpüğü ile servis edilen klasik bir İtalyan sanatı.',
      price: '205₺',
      category: 'COFFEE',
      image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=500&auto=format&fit=crop&q=80',
      alt: 'Cappuccino'
    },
    {
      id: 9,
      name: 'Mocha',
      description: 'Zengin çikolata sosu, yoğun espresso, ipeksi sıcak süt ve tazeleyici tarçın dokunuşuyla.',
      price: '235₺',
      category: 'COFFEE',
      image: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=500&auto=format&fit=crop&q=80',
      alt: 'Mocha'
    },
    {
      id: 10,
      name: 'Beyaz Çikolatalı Mocha',
      description: 'Nefis beyaz çikolata sosu, espresso ve sütün mükemmel dengesi.',
      price: '240₺',
      category: 'COFFEE',
      image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=500&auto=format&fit=crop&q=80',
      alt: 'Beyaz Çikolatalı Mocha'
    },
    {
      id: 11,
      name: 'Bulletproof Kahve',
      description: 'Taze demlenmiş filtre kahvenin, hindistan cevizi yağı ile buluştuğu yüksek enerjili ketojenik kahve.',
      price: '225₺',
      category: 'COFFEE',
      image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500&auto=format&fit=crop&q=80',
      alt: 'Bulletproof Kahve'
    },
    {
      id: 12,
      name: 'Filtre Kahve',
      description: 'Günlük taze olarak demlenen, berrak içimli ve zengin aromalı filtre kahve.',
      price: '195₺',
      category: 'COFFEE',
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&auto=format&fit=crop&q=80',
      alt: 'Filtre Kahve'
    },
    {
      id: 13,
      name: 'Soğuk Demleme (Cold Brew)',
      description: 'Özenle seçilmiş çekirdeklerimizin 16 saat boyunca soğuk suda demlenmesiyle hazırlanan pürüzsüz ve yoğun içecek.',
      price: '230₺',
      category: 'COFFEE',
      image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=500&auto=format&fit=crop&q=80',
      alt: 'Soğuk Demleme'
    },
    {
      id: 14,
      name: 'Japon Usulü Soğuk Kahve',
      description: 'Kahvenin sıcak demlenip anında buz üzerine akıtılmasıyla hazırlanan, parlak asiditeli ve aromatik soğuk kahve.',
      price: '225₺',
      category: 'COFFEE',
      image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=500&auto=format&fit=crop&q=80',
      alt: 'Japon Usulü Soğuk Kahve'
    },
    {
      id: 15,
      name: 'Strawberry Matcha',
      description: 'Ev yapımı nefis çilek püresi ve premium Japon matcha tozunun soğuk süt ile enfes ve estetik katmanlı uyumu.',
      price: '260₺',
      category: 'SPECIALITY',
      image: 'https://i.imgur.com/wXZIgd6.png',
      alt: 'Strawberry Matcha'
    },
    {
      id: 16,
      name: 'Türk Kahvesi',
      description: 'Geleneksel yöntemlerle hazırlanan, köpüklü ve nefis aromalı geleneksel Türk kahvesi.',
      price: '135₺',
      category: 'COFFEE',
      image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=500&auto=format&fit=crop&q=80',
      alt: 'Türk Kahvesi'
    },
    {
      id: 17,
      name: 'Duble Türk Kahvesi',
      description: 'Büyük fincanda çift kişilik bol köpüklü geleneksel Türk kahvesi keyfi.',
      price: '165₺',
      category: 'COFFEE',
      image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=500&auto=format&fit=crop&q=80',
      alt: 'Duble Türk Kahvesi'
    },

    // --- SPECIALITY ---
    {
      id: 18,
      name: 'Matcha Latte',
      description: 'Premium Japon matcha tozu ve ipeksi sütün mükemmel buluşması. (+Mango, Hindistan Cevizi aroması: +25₺)',
      price: '235₺',
      category: 'SPECIALITY',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDCdsgNH8iQYAwB9F4XyguMAMGGU2PNtNSlhcak6Mvt4KqigeAhvQ4FElah2OdrrKt01WtynfaH5JAEr3wZ1I7PHQ_f_za3y2TU-fLUgjuvaLyvssK0LDhgJj8KkoojF0aYwivTP_9jKbrSAKHVARgAQZu2D8dWGbRVkJTw2gjGyi5sAZCGWZ8xmZkEp-jC6dCS2-uPalZ9E3Yccw5kCwZmb6wIGvnA82pKo5hR2usqkKqcXvqsAspulw',
      alt: 'Matcha Latte'
    },
    {
      id: 19,
      name: 'Çilekli Matcha Latte',
      description: 'Ev yapımı çilek püresi ve premium Japon matcha tozunun buzlu süt ile nefis ve estetik katmanlı uyumu.',
      price: '260₺',
      category: 'SPECIALITY',
      image: 'https://i.imgur.com/wXZIgd6.png',
      alt: 'Çilekli Matcha Latte'
    },
    {
      id: 20,
      name: 'Buzlu Matcha Frappe',
      description: 'Agave ve organik badem sütü ile blenderda buzla çekilen sağlıklı ve serinletici premium Matcha Frappe.',
      price: '265₺',
      category: 'SPECIALITY',
      image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&auto=format&fit=crop&q=80',
      alt: 'Buzlu Matcha Frappe'
    },
    {
      id: 21,
      name: 'Orman Meyveli Matcha Latte',
      description: 'Yaban mersini ve böğürtlen notalarıyla zenginleştirilmiş, enfes taze Matcha Latte deneyimi.',
      price: '255₺',
      category: 'SPECIALITY',
      image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=500&auto=format&fit=crop&q=80',
      alt: 'Orman Meyveli Matcha Latte'
    },
    {
      id: 22,
      name: 'Tuzlu Karamelli Latte',
      description: 'Tuzlu karamel lezzetinin espresso ve sıcak sütle buluştuğu kadifemsi ve tatlı içecek.',
      price: '240₺',
      category: 'SPECIALITY',
      image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500&auto=format&fit=crop&q=80',
      alt: 'Tuzlu Karamelli Latte'
    },
    {
      id: 23,
      name: 'Fındıklı Karamel Latte',
      description: 'Zengin karamelize tereyağı ve fındık notalarının espresso ve sütle uyumu.',
      price: '240₺',
      category: 'SPECIALITY',
      image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?w=500&auto=format&fit=crop&q=80',
      alt: 'Fındıklı Karamel Latte'
    },
    {
      id: 24,
      name: 'Green Sour',
      description: 'Canlandırıcı ve ferahlatıcı ekşi ve yeşil meyvelerden oluşan, özel formüllü imza yeşil içecek.',
      price: '315₺',
      category: 'SPECIALITY',
      image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=500&auto=format&fit=crop&q=80',
      alt: 'Green Sour'
    },
    {
      id: 25,
      name: 'Orman Meyveli Mocktail',
      description: 'Kırmızı orman meyveleri, taze nane ve buzla hazırlanan canlandırıcı mocktail aroması.',
      price: '280₺',
      category: 'SPECIALITY',
      image: 'https://images.unsplash.com/photo-1497534446932-c925b458314e?w=500&auto=format&fit=crop&q=80',
      alt: 'Orman Meyveli Mocktail'
    },
    {
      id: 26,
      name: 'Horizon Egzotik Karışım',
      description: 'Tropikal meyveler ve taze asit dengesiyle günün her saatinde içebileceğiniz egzotik karışım.',
      price: '280₺',
      category: 'SPECIALITY',
      image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=500&auto=format&fit=crop&q=80',
      alt: 'Horizon'
    },
    {
      id: 27,
      name: 'Sunset Narenciye Karışımı',
      description: 'Gün batımı renklerini taşıyan narenciye, özel şurup ve taze meyve özlerinden oluşan imza içecek.',
      price: '285₺',
      category: 'SPECIALITY',
      image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=500&auto=format&fit=crop&q=80',
      alt: 'Sunset'
    },
    {
      id: 28,
      name: 'Muzlu Smoothie',
      description: 'Taze muz, süzme yoğurt, bal ve süt karışımının kremsi ve doyurucu buluşması.',
      price: '310₺',
      category: 'SPECIALITY',
      image: 'https://images.unsplash.com/photo-1502741224143-90386d7f8c82?w=500&auto=format&fit=crop&q=80',
      alt: 'Muzlu Smoothie'
    },
    {
      id: 29,
      name: 'Proteinli Smoothie',
      description: 'Sporcular ve enerjisini korumak isteyenler için taze meyveler, fıstık ezmesi ve kaliteli protein tozu ile.',
      price: '355₺',
      category: 'SPECIALITY',
      image: 'https://images.unsplash.com/photo-1553530979-7ee52a2670c4?w=500&auto=format&fit=crop&q=80',
      alt: 'Proteinli Smoothie'
    },
    {
      id: 30,
      name: 'Çilekli Smoothie',
      description: 'Taze çilekler, bal, süzme yoğurt ve sütün buzla pürüzsüzleşen serinletici uyumu.',
      price: '305₺',
      category: 'SPECIALITY',
      image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=500&auto=format&fit=crop&q=80',
      alt: 'Çilekli Smoothie'
    },

    // --- OTHER ---
    {
      id: 31,
      name: 'Su',
      description: 'Seçkin marka cam şişe doğal kaynak suyu.',
      price: '80₺',
      category: 'OTHER',
      image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=500&auto=format&fit=crop&q=80',
      alt: 'Su'
    },
    {
      id: 32,
      name: 'Earl Grey Çay',
      description: 'Bergamot aromalı, kaliteli dökme İngiliz siyah çayı.',
      price: '95₺',
      category: 'OTHER',
      image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=500&auto=format&fit=crop&q=80',
      alt: 'Earl Grey Çay'
    },
    {
      id: 33,
      name: 'Detoks Suyu',
      description: 'Taze salatalık, limon, nane yaprakları ve zencefil ile demlenmiş alkali arındırıcı içme suyu.',
      price: '85₺',
      category: 'OTHER',
      image: 'https://images.unsplash.com/photo-1556881286-fc6915169721?w=500&auto=format&fit=crop&q=80',
      alt: 'Detoks Suyu'
    },
    {
      id: 34,
      name: 'Maden Suyu',
      description: 'Zengin mineralli yerli cam şişe doğal maden suyu.',
      price: '120₺',
      category: 'OTHER',
      image: 'https://images.unsplash.com/photo-1559839914-17aae19cec71?w=500&auto=format&fit=crop&q=80',
      alt: 'Maden Suyu'
    },
    {
      id: 35,
      name: 'Churchill',
      description: 'Taze sıkılmış limon suyu, mineral su ve deniz tuzu karışımı ferahlatıcı klasik.',
      price: '180₺',
      category: 'OTHER',
      image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=500&auto=format&fit=crop&q=80',
      alt: 'Churchill'
    },
    {
      id: 36,
      name: 'Kutu / Cam Kola',
      description: 'Soğuk klasik cam şişe veya kutu gazlı içecek keyfi.',
      price: '125₺',
      category: 'OTHER',
      image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500&auto=format&fit=crop&q=80',
      alt: 'Kola'
    },
    {
      id: 37,
      name: 'Fanta / Sprite',
      description: 'Meyveli veya gazoz aromalı canlandırıcı cam şişe içecek alternatifleri.',
      price: '125₺',
      category: 'OTHER',
      image: 'https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?w=500&auto=format&fit=crop&q=80',
      alt: 'Fanta / Sprite'
    },
    {
      id: 38,
      name: 'Red Bull Enerji İçeceği',
      description: 'Klasik veya şekersiz enerji içeceği seçeneği.',
      price: '175₺',
      category: 'OTHER',
      image: 'https://images.unsplash.com/photo-1622543925917-763c34d1a86e?w=500&auto=format&fit=crop&q=80',
      alt: 'Red Bull'
    },
    {
      id: 39,
      name: 'Portakal Suyu',
      description: 'Sipariş üzerine taze olarak sıkılan, vitamin dolu %100 doğal portakal suyu.',
      price: '210₺',
      category: 'OTHER',
      image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=500&auto=format&fit=crop&q=80',
      alt: 'Portakal Suyu'
    },

    // --- BRUNCH (09:00 - 16:00) ---
    {
      id: 40,
      name: 'Omlet',
      description: 'Parmesan peyniri, taze çılkıl yedikule salatası, özel hardallı vinegrette sos, çıtır ekşi mayalı ekmek eşliğinde. (Tercihe göre mantar, kaşar peyniri veya beyaz peynirli)',
      price: '335₺',
      category: 'BRUNCH',
      image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=500&auto=format&fit=crop&q=80',
      alt: 'Omlet'
    },
    {
      id: 41,
      name: 'Çılbır',
      description: '2 adet kusursuz poşe yumurta, kremsi süzme yoğurt, taze brench ıspanak, dükkan baharatı karışımı ve acı baharatlı kızgın tereyağı ile ekşi mayalı çıtır ekmek eşliğinde.',
      price: '345₺',
      category: 'BRUNCH',
      image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=500&auto=format&fit=crop&q=80',
      alt: 'Çılbır'
    },
    {
      id: 42,
      name: 'Meyveli Granola',
      description: 'Hafif vanilyalı yoğurt yatağında ev yapımı (handmade) çıtır granola, taze mevsim meyveleri, dükkan yapımı fındık ezmesi ve taze nane yaprağı süslemesiyle.',
      price: '330₺',
      category: 'BRUNCH',
      image: 'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?w=500&auto=format&fit=crop&q=80',
      alt: 'Meyveli Granola'
    },
    {
      id: 43,
      name: '3 Peynirli Tost',
      description: 'Ekşi mayalı özel ekmek arasında eriyen cheddar, zengin kaşar peyniri, kaliteli ezine peyniri ve dükkan yapımı közlenmiş domates sosu.',
      price: '340₺',
      category: 'BRUNCH',
      image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=500&auto=format&fit=crop&q=80',
      alt: '3 Peynirli Tost'
    },
    {
      id: 44,
      name: 'Avokado Tartine',
      description: '2 poşe yumurta, ekşi mayalı ekmek, taze fesleğen yaprakları, kızarmış leziz hellim peyniri, taze guacamole, susam, çörekotu, haşhaş ve taze portakal kabuğu zest.',
      price: '370₺',
      category: 'BRUNCH',
      image: 'https://i.imgur.com/hNE1Kt1.png',
      alt: 'Avokado Tartine'
    },

    // --- ALL DAY MENU (12:00 - 23:00) ---
    {
      id: 45,
      name: 'Sezar Salata',
      description: 'Taze ve çıtır göbek marul yaprakları, bol parmesan rendesi, ev yapımı özel sezar sosu, kruton ekmek çıtırları ve ızgara tavuk dilimleri.',
      price: '385₺',
      category: 'ALL DAY MENU',
      image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=500&auto=format&fit=crop&q=80',
      alt: 'Sezar Salata'
    },
    {
      id: 46,
      name: 'Çıtır Ballı Tavuk Kasesi',
      description: '120g çıtır çıtır tavuk parçaları, dükkan yapımı özel bang bang sosu, buharda basmati pilavı ve taze ince kıyılmış yeşil soğan halkalarıyla.',
      price: '425₺',
      category: 'ALL DAY MENU',
      image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=500&auto=format&fit=crop&q=80',
      alt: 'Çıtır Ballı Tavuk Kasesi'
    },
    {
      id: 47,
      name: 'Çıtır Tavuk Burger',
      description: '110g çıtır panelenmiş tavuk göğsü filetosu, dükkan yapımı kırmızı soğan turşusu, özel acılı mayonez sosu ve altın sarısı patates kızartması eşliğinde.',
      price: '410₺',
      category: 'ALL DAY MENU',
      image: 'https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?w=500&auto=format&fit=crop&q=80',
      alt: 'Çıtır Tavuk Burger'
    },
    {
      id: 48,
      name: 'Patates Kızartması',
      description: 'Altın sarısı çıtır çıtır patates kızartması. (+Özel trüflü parmesan seçeneği: +60₺)',
      price: '180₺',
      category: 'ALL DAY MENU',
      image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&auto=format&fit=crop&q=80',
      alt: 'Patates Kızartması'
    },
    {
      id: 49,
      name: 'Cheeseburger',
      description: '140g özel smashed (ezilmiş) dana burger köftesi, eriyen cheddar, zengin kaşar peyniri, relish sos, dükkan yapımı imza house sos ve çıtır patates kızartması.',
      price: '435₺',
      category: 'ALL DAY MENU',
      image: 'https://i.imgur.com/95AZD6d.png',
      alt: 'Cheeseburger'
    },
    {
      id: 50,
      name: 'Taze Cheeseburger',
      description: '140g özel smashed dana burger köftesi, eriyen cheddar, ketçap, hardal, turşu dilimleri ve taze domates dilimi ile patates kızartması eşliğinde.',
      price: '440₺',
      category: 'ALL DAY MENU',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=80',
      alt: 'Taze Cheeseburger'
    },
    {
      id: 51,
      name: 'Trüf Burger',
      description: '140g smashed dana burger köftesi, özel trüflü salsa ve trüf mayonezi sosları, eriyen kaşar peyniri ve çıtır patates kızartması.',
      price: '455₺',
      category: 'ALL DAY MENU',
      image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=500&auto=format&fit=crop&q=80',
      alt: 'Trüf Burger'
    },

    // --- DESSERT ---
    {
      id: 52,
      name: 'Beyaz Çikolatalı Brownie',
      description: 'Zengin beyaz çikolata sosu ile tatlandırılmış, içi ıslak ve yoğun nefis sıcak brownie.',
      price: '320₺',
      category: 'DESSERT',
      image: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=500&auto=format&fit=crop&q=80',
      alt: 'Beyaz Çikolatalı Brownie'
    },
    {
      id: 53,
      name: 'Limonlu Tart',
      description: 'Altın sarısı tart hamuru içinde taze sıkılmış limon kreması ve hafif meringue dolgusuyla.',
      price: '310₺',
      category: 'DESSERT',
      image: 'https://images.unsplash.com/photo-1519869325930-281384150729?w=500&auto=format&fit=crop&q=80',
      alt: 'Limonlu Tart'
    },
    {
      id: 54,
      name: 'Kurabiye Pasta (Cookie Pie)',
      description: 'Dışı çıtır kurabiye dokulu, içi akışkan çikolata ve fındık krema dolgulu özel dilim.',
      price: '325₺',
      category: 'DESSERT',
      image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500&auto=format&fit=crop&q=80',
      alt: 'Kurabiye Pasta'
    },
    {
      id: 55,
      name: 'Çilekli / Oreolu Magnolia',
      description: 'Ev yapımı kadifemsi pastacı kreması, çıtır bisküvi kırıntıları ve taze çilek veya Oreo bisküvileri ile kupta.',
      price: '285₺',
      category: 'DESSERT',
      image: 'https://images.unsplash.com/photo-1579372786545-d24232daf58c?w=500&auto=format&fit=crop&q=80',
      alt: 'Magnolia'
    },
    {
      id: 56,
      name: 'Snickers Pasta',
      description: 'Karamel, yer fıstığı dolgulu çıtır çikolata kaplı nefis dükkan yapımı Snickers pasta dilimi.',
      price: '345₺',
      category: 'DESSERT',
      image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=500&auto=format&fit=crop&q=80',
      alt: 'Snickers Pasta'
    },
    {
      id: 57,
      name: 'San Sebastian Cheesecake',
      description: 'Yüksek ısıda fırınlanmış, akışkan kremsi içi ve karamelize üst dokusuyla nefis Bask cheesecake.',
      price: '315₺',
      category: 'DESSERT',
      image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500&auto=format&fit=crop&q=80',
      alt: 'San Sebastian Cheesecake'
    }
  ];

  // Testimonials exact data from the pasted HTML code
  const testimonials = [
    {
      name: 'Mustafa Onur Küpeli',
      rating: 5,
      comment: '"Suadiye\'de kaliteli kahve ve nezih bir ortam arayanlar için mükemmel bir tercih. Dekorasyon harika."',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCbIg-ADp_0MyetVBjbiiN_HvAvTBgtyY00p7ZHEYeu-2BHRHuyme0njulk8XY4ucyZLDHbceP9ycmTfaUUK9QPfTXwPghEK4Dwr1M9aYF-9XDH6dCtXlTXrjrLx6BC7TZlwzfiaYzB5N5-dgbspOaAXs-a90FXH9DLiTmMhscH4uPg5NotvLwdCLkZzq7qrsXnEPu8Vqie5tQU8DrKN6DOmGKgKz_r0UyXBn9hdPLjOqYtdK9g7OoYxA',
      alt: 'A close-up portrait of Mustafa Onur Küpeli'
    },
    {
      name: 'Murat Sarıcı',
      rating: 5,
      comment: '"Bağdat Caddesi\'nin gürültüsünden uzaklaşıp nefes alabileceğiniz çok şık bir mekan. Brunch menüsü efsane."',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBVuceichjChEO23q44CJfFtWU1ZzbYA1Y8WWOLOTuXCYA5VMfYaTmssuRD0Q7ztPNKI1Btc487BGfd5Amh6bDVl641Hz2BFiQo-92rBPRgc89rQmx8wu21j1OGvrNcX_T8WFhNPVEMW1X5fgj4nq1l6atZ-iv6z7XlJxI2sVxovo2XYVVo3A2IjZv9Q6D06roIl1aP7pbablg1FOYlUCpW-IgcDCikXGTq7e_q51ENJVobHe6BXeNesg',
      alt: 'A portrait of Murat Sarıcı'
    },
    {
      name: 'Kerim Dedeoğlu',
      rating: 5,
      comment: '"Kadıköy bölgesindeki en iyi filtre kahveyi burada içtim. Çalışanlar çok ilgili ve güler yüzlü."',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAeT02WfeqjKgd7a0Gc7mZ7-8ZQMEXae3xNb5NRn3B--WeBbEDLCBJf6weL8KBJSAJZs-t7cG2BAjZqp2HRQmPklYiEr6qqCkLModK66w_8EGpm2mK3RMiAgbPAsB5wQpTOMZvgB4UH5vuSDddCQeBUMgNHZQTjdMCwf19m8M8MZt9GXaO0TpR5VhPhULYZLX9tow1bhQcuVVMjkyFTjtL1VP9hwGlMmqth4azUtOrJIXUxRPp7yLglLA',
      alt: 'A portrait of Kerim Dedeoğlu'
    },
    {
      name: 'Yakup Güngör',
      rating: 4.5,
      comment: '"Tatlı menüleri çok başarılı. Özellikle akşam üstü kahvesi için vazgeçilmez durağımız oldu."',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBr5lb__0qvQiKCFBc_CYuseEBwcDhwXwXq0-XJMqJMgpAoGWJqar8rr_xvbW-st9SDFqANsSmpCMHCvtu6aG22JXHyKbm5oB9HHnGV0YnejFkZmP16e-N51_gtLg96jBWN2B0LW1Rwodju5zHa4_pmLrg4mDu20hGHOSX0ZwMCBNyQR7xAniEwZPOrCfx1nEuw6FN4xvH-XeYJsCLsPoOOD9GwDRDeT3N3sVe9t5HvNZ6VAZ09gVpdjw',
      alt: 'A portrait of Yakup Güngör'
    },
    {
      name: 'Kerim Aydın',
      rating: 5,
      comment: '"İç mimarisi o kadar ferah ki saatlerce oturup çalışmak isteyebilirsiniz. Kahveler özenle hazırlanıyor."',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD13pZ1h3PEPr2sUrABv5vV1IJXMipoeyP3_cqCuYF44et2H3kpprHCEL4g6FfdmJFqsbMkJQ5S-_vnXlBvoU14bpfwdD06QyuPo2GFPd_u72RXIiLZ-F5vVU5NkMrbTCFG156tUwNe1uie_ZAbB6-Oz6xtLKtbX5enA_k70kab4UiWAOXezhuCUyHTFgqprBzYGfvXj_RE57631r4X_vdzheG3jVLWTmpkCiSoIOIUT7rqS6k_dbRDgg',
      alt: 'A portrait of Kerim Aydın'
    }
  ];

  // Filtering Menu items
  const filteredMenuItems = activeCategory === 'ALL'
    ? menuItems
    : menuItems.filter(item => item.category === activeCategory);

  const categories = [
    { id: 'ALL', label: 'HEPSİ' },
    { id: 'COFFEE', label: 'KAHVELER' },
    { id: 'SPECIALITY', label: 'ÖZEL İÇECEKLER' },
    { id: 'OTHER', label: 'SOĞUK İÇECEKLER & DİĞER' },
    { id: 'BRUNCH', label: 'KAHVALTI & BRUNCH' },
    { id: 'ALL DAY MENU', label: 'GÜN BOYU MENÜ' },
    { id: 'DESSERT', label: 'TATLILAR' }
  ];

  const handleTabChange = (tabId: TabId) => {
    setCurrentTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="app_container" className="min-h-screen flex flex-col font-body-md text-body-md bg-background text-on-background selection:bg-primary-container selection:text-on-primary">
      {/* TopNavBar */}
      <nav id="nav_bar" className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md transition-all duration-300 ease-in-out border-b border-surface-variant/20 shadow-sm">
        <div className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-base max-w-container-max mx-auto h-20">
          <button 
            id="logo_btn"
            onClick={() => handleTabChange('anasayfa')}
            className="hover:opacity-90 transition-opacity text-left cursor-pointer flex items-center h-full relative"
          >
            <img 
              src="https://i.imgur.com/0Zt7mU7.png" 
              alt="Rush Suadiye Logo" 
              referrerPolicy="no-referrer"
              className="h-24 md:h-32 w-auto object-contain max-h-[110px] md:max-h-[140px] drop-shadow-md select-none transform translate-y-2 md:translate-y-4"
            />
          </button>
          
          {/* Desktop Navigation Links */}
          <div className="hidden md:flex gap-gutter font-body-md text-body-md uppercase tracking-widest text-primary">
            <button 
              id="nav_link_anasayfa"
              onClick={() => handleTabChange('anasayfa')}
              className={`pb-1 hover:text-primary transition-all duration-300 cursor-pointer ${
                currentTab === 'anasayfa' 
                  ? 'text-primary border-b-2 border-primary font-bold' 
                  : 'text-secondary border-b-2 border-transparent'
              }`}
            >
              Anasayfa
            </button>
            <button 
              id="nav_link_hikaye"
              onClick={() => handleTabChange('hikaye')}
              className={`pb-1 hover:text-primary transition-all duration-300 cursor-pointer ${
                currentTab === 'hikaye' 
                  ? 'text-primary border-b-2 border-primary font-bold' 
                  : 'text-secondary border-b-2 border-transparent'
              }`}
            >
              Hikaye
            </button>
            <button 
              id="nav_link_menu"
              onClick={() => handleTabChange('menu')}
              className={`pb-1 hover:text-primary transition-all duration-300 cursor-pointer ${
                currentTab === 'menu' 
                  ? 'text-primary border-b-2 border-primary font-bold' 
                  : 'text-secondary border-b-2 border-transparent'
              }`}
            >
              Menü
            </button>
            <button 
              id="nav_link_ulasim"
              onClick={() => handleTabChange('ulasim')}
              className={`pb-1 hover:text-primary transition-all duration-300 cursor-pointer ${
                currentTab === 'ulasim' 
                  ? 'text-primary border-b-2 border-primary font-bold' 
                  : 'text-secondary border-b-2 border-transparent'
              }`}
            >
              Ulaşım &amp; İletişim
            </button>
          </div>

          {/* Mobile Menu Icon */}
          <button 
            id="mobile_menu_toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-primary p-2 flex items-center justify-center cursor-pointer"
            aria-label="Menüyü Aç"
          >
            <span className="material-symbols-outlined text-3xl">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              id="mobile_menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="md:hidden w-full bg-background border-t border-surface-variant/30 overflow-hidden"
            >
              <div className="flex flex-col p-6 space-y-4 font-body-md text-body-md uppercase tracking-widest text-primary">
                <button 
                  id="mobile_link_anasayfa"
                  onClick={() => handleTabChange('anasayfa')}
                  className={`text-left py-2 hover:text-primary transition-colors cursor-pointer ${
                    currentTab === 'anasayfa' ? 'font-bold text-primary pl-2 border-l-2 border-primary' : 'text-secondary'
                  }`}
                >
                  Anasayfa
                </button>
                <button 
                  id="mobile_link_hikaye"
                  onClick={() => handleTabChange('hikaye')}
                  className={`text-left py-2 hover:text-primary transition-colors cursor-pointer ${
                    currentTab === 'hikaye' ? 'font-bold text-primary pl-2 border-l-2 border-primary' : 'text-secondary'
                  }`}
                >
                  Hikaye
                </button>
                <button 
                  id="mobile_link_menu"
                  onClick={() => handleTabChange('menu')}
                  className={`text-left py-2 hover:text-primary transition-colors cursor-pointer ${
                    currentTab === 'menu' ? 'font-bold text-primary pl-2 border-l-2 border-primary' : 'text-secondary'
                  }`}
                >
                  Menü
                </button>
                <button 
                  id="mobile_link_ulasim"
                  onClick={() => handleTabChange('ulasim')}
                  className={`text-left py-2 hover:text-primary transition-colors cursor-pointer ${
                    currentTab === 'ulasim' ? 'font-bold text-primary pl-2 border-l-2 border-primary' : 'text-secondary'
                  }`}
                >
                  Ulaşım &amp; İletişim
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Sections Wrapper with Page Transitions */}
      <main id="main_content" className="flex-grow flex flex-col">
        <AnimatePresence mode="wait">
          {currentTab === 'anasayfa' && (
            <motion.div
              key="anasayfa"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="flex-grow flex flex-col"
            >
              {/* Hero Section */}
              <header id="hero_section" className="relative min-h-screen flex flex-col items-center justify-start pt-28 pb-16 overflow-hidden">
                {/* Full Screen Covering Background Image */}
                <div className="absolute inset-0 z-0">
                  <img 
                    id="hero_bg"
                    src="https://i.imgur.com/N4LRheK.png" 
                    alt="Rush Suadiye Hero Background" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-45 select-none pointer-events-none transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-background/15" />
                </div>
                <div id="hero_content" className="relative z-10 text-center px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto flex flex-col items-center mt-6">
                  <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-background mb-6 max-w-4xl leading-tight">
                    Suadiye'de Kahve, Brunch ve Eşsiz Lezzetler
                  </h1>
                  <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mb-12 leading-relaxed">
                    Suadiye'nin kalbinde yer alan Rush, taze çekilmiş nitelikli kahvelerden lezzetli brunch seçeneklerine ve özel burgerlere uzanan nefis bir menü sunar.
                  </p>
                  <button 
                    id="hero_cta_btn"
                    onClick={() => handleTabChange('menu')}
                    className="bg-primary-container text-on-primary px-8 py-4 rounded-full font-label-caps text-label-caps hover:opacity-90 transition-opacity shadow-lg shadow-primary-container/20 cursor-pointer mb-8"
                  >
                    Menüyü Keşfet
                  </button>

                  {/* Featured Products Section */}
                  <div id="featured_products" className="w-full max-w-4xl mt-12 px-4">
                    <h2 className="font-headline-sm text-sm uppercase tracking-widest text-primary mb-6 font-bold text-center">
                      Menüden Öne Çıkanlar
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                      {/* Product 1: Strawberry Matcha */}
                      <div 
                        onClick={() => {
                          setActiveCategory('SPECIALITY');
                          handleTabChange('menu');
                        }}
                        className="bg-background/80 backdrop-blur-md p-4 rounded-xl border border-surface-variant/20 hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col gap-3 group shadow-sm"
                      >
                        <div className="w-full h-32 overflow-hidden rounded-lg relative">
                          <img 
                            src="https://i.imgur.com/wXZIgd6.png" 
                            alt="Strawberry Matcha" 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <span className="absolute top-2 right-2 bg-background/90 px-2.5 py-0.5 rounded text-primary font-bold text-xs shadow-sm">
                            260₺
                          </span>
                        </div>
                        <div>
                          <h3 className="font-bold text-on-background text-base group-hover:text-primary transition-colors">Strawberry Matcha</h3>
                          <p className="text-xs text-secondary leading-normal line-clamp-2 mt-1">
                            Ev yapımı nefis çilek püresi ve premium Japon matcha tozunun soğuk süt ile enfes ve estetik katmanlı uyumu.
                          </p>
                        </div>
                      </div>

                      {/* Product 2: Avocado Tartine */}
                      <div 
                        onClick={() => {
                          setActiveCategory('BRUNCH');
                          handleTabChange('menu');
                        }}
                        className="bg-background/80 backdrop-blur-md p-4 rounded-xl border border-surface-variant/20 hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col gap-3 group shadow-sm"
                      >
                        <div className="w-full h-32 overflow-hidden rounded-lg relative">
                          <img 
                            src="https://i.imgur.com/hNE1Kt1.png" 
                            alt="Avocado Tartine" 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <span className="absolute top-2 right-2 bg-background/90 px-2.5 py-0.5 rounded text-primary font-bold text-xs shadow-sm">
                            370₺
                          </span>
                        </div>
                        <div>
                          <h3 className="font-bold text-on-background text-base group-hover:text-primary transition-colors">Avokado Tartine</h3>
                          <p className="text-xs text-secondary leading-normal line-clamp-2 mt-1">
                            2 poşe yumurta, ekşi mayalı ekmek, kızarmış hellim peyniri, taze guacamole ve portakal kabuğu zest.
                          </p>
                        </div>
                      </div>

                      {/* Product 3: Cheeseburger */}
                      <div 
                        onClick={() => {
                          setActiveCategory('ALL DAY MENU');
                          handleTabChange('menu');
                        }}
                        className="bg-background/80 backdrop-blur-md p-4 rounded-xl border border-surface-variant/20 hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col gap-3 group shadow-sm"
                      >
                        <div className="w-full h-32 overflow-hidden rounded-lg relative">
                          <img 
                            src="https://i.imgur.com/95AZD6d.png" 
                            alt="Cheeseburger" 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <span className="absolute top-2 right-2 bg-background/90 px-2.5 py-0.5 rounded text-primary font-bold text-xs shadow-sm">
                            435₺
                          </span>
                        </div>
                        <div>
                          <h3 className="font-bold text-on-background text-base group-hover:text-primary transition-colors">Cheeseburger</h3>
                          <p className="text-xs text-secondary leading-normal line-clamp-2 mt-1">
                            140g özel smashed (ezilmiş) dana burger köftesi, eriyen cheddar, zengin kaşar peyniri, relish sos, dükkan yapımı imza house sos ve çıtır patates kızartması.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </header>
            </motion.div>
          )}

          {currentTab === 'menu' && (
            <motion.div
              key="menu"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="flex-grow pt-32 pb-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full"
            >
              {/* Menu Header */}
              <header id="menu_header" className="mb-16 md:w-8/12">
                <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-6">
                  Özenle Seçilmiş Lezzetler.
                </h1>
                <p className="font-body-lg text-body-lg text-secondary leading-relaxed">
                  Her fincanda ve her tabakta, en kaliteli malzemelerle hazırlanan imza lezzetlerimizi keşfedin.
                </p>
              </header>

              {/* Categories Navigation (Chips) */}
              <div id="menu_categories" className="flex flex-wrap items-center gap-2 sm:gap-3 md:gap-x-6 md:gap-y-3 mb-10 md:mb-16 pb-4 border-b border-surface-variant/40">
                {categories.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      id={`cat_chip_${cat.id}`}
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`flex items-center space-x-2 px-3 py-1.5 md:px-0 md:py-1 rounded-full md:rounded-none transition-all duration-300 group cursor-pointer ${
                        isActive 
                          ? 'bg-primary-container/20 md:bg-transparent text-on-background font-bold shadow-sm md:shadow-none' 
                          : 'bg-surface-container-high/80 hover:bg-surface-container-high md:bg-transparent text-secondary hover:text-on-background'
                      }`}
                    >
                      <span className={`w-2 h-2 md:w-2.5 md:h-2.5 rounded-full transition-all duration-300 ${
                        isActive 
                          ? 'bg-primary-container scale-110' 
                          : 'bg-transparent group-hover:bg-primary-container/50'
                      }`} />
                      <span className={`font-label-caps text-xs sm:text-sm md:text-body-md transition-colors ${
                        isActive 
                          ? 'text-on-background font-bold' 
                          : 'text-secondary group-hover:text-on-background'
                      }`}>
                        {cat.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Menu Grid */}
              <div id="menu_grid" className="grid grid-cols-1 md:grid-cols-12 gap-gutter min-h-[400px]">
                <AnimatePresence mode="popLayout">
                  {filteredMenuItems.length > 0 ? (
                    filteredMenuItems.map((item, index) => {
                      // Determine layout styling based on categories to provide a dynamic editorial look
                      const isCoffee = item.category === 'COFFEE';
                      const columnSpan = isCoffee ? 'md:col-span-4 lg:col-span-3' : 'md:col-span-6 lg:col-span-4';

                      return (
                        <motion.article
                          id={`menu_item_${item.id}`}
                          key={item.id}
                          layout
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ duration: 0.3 }}
                          className={`${columnSpan} flex flex-col gap-4 bg-surface-container-low p-5 rounded-lg contact-shadow hover:-translate-y-1 hover:shadow-md transition-all duration-300 border border-surface-variant/10`}
                        >
                          <div className="w-full aspect-video h-40 flex-shrink-0 overflow-hidden rounded-md bg-surface-container relative">
                            <img 
                              id={`menu_img_${item.id}`}
                              src={item.image} 
                              alt={item.name} 
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                            />
                            <div className="absolute top-2 right-2 bg-background/90 backdrop-blur-sm px-2.5 py-1 rounded text-primary-container font-headline-sm text-base font-bold shadow-sm">
                              {item.price}
                            </div>
                          </div>
                          <div className="flex flex-col justify-between flex-grow">
                            <div>
                              <h2 className="font-headline-sm text-xl text-on-background mb-1.5">{item.name}</h2>
                              <p className="font-body-md text-base text-secondary leading-relaxed line-clamp-3">{item.description}</p>
                            </div>
                            <div className="mt-3 pt-3 border-t border-surface-variant/20 flex items-center justify-between">
                              <span className="font-label-caps text-xs uppercase tracking-wider bg-surface-container px-2.5 py-0.5 rounded text-secondary">
                                {item.category}
                              </span>
                            </div>
                          </div>
                        </motion.article>
                      );
                    })
                  ) : (
                    <motion.div 
                      id="menu_empty_state"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="col-span-12 flex flex-col items-center justify-center py-20 text-center"
                    >
                      <span className="material-symbols-outlined text-5xl text-secondary/40 mb-4">restaurant</span>
                      <h3 className="font-headline-sm text-headline-sm text-on-background mb-2">Çok Yakında</h3>
                      <p className="font-body-md text-body-md text-secondary max-w-sm">
                        Bu kategorideki yeni özel tariflerimiz ve lezzetlerimiz çok yakında menümüzde yerini alacaktır.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {currentTab === 'hikaye' && (
            <motion.div
              key="hikaye"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="flex-grow"
            >
              {/* Editorial Hero Section */}
              <section id="story_hero" className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 md:py-24 mt-20">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
                  {/* Video Showcase - made even taller downwards as requested */}
                  <div className="md:col-span-6 h-[85vh] md:h-[115vh] bg-surface-container rounded-lg overflow-hidden relative shadow-lg border border-surface-variant/20 mx-auto w-full max-w-lg md:max-w-none">
                    <video 
                      id="story_video"
                      src="https://i.imgur.com/GmPiEBG.mp4" 
                      autoPlay 
                      loop 
                      muted 
                      playsInline 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                    />
                  </div>
                  {/* Brand Story Text */}
                  <div id="story_text_block" className="md:col-span-5 md:col-start-8 flex flex-col justify-center py-12 md:py-0 pl-0 md:pl-6">
                    <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-8 leading-tight">
                      Hikayemiz
                    </h1>
                    <div className="space-y-6 text-on-surface-variant font-body-lg text-body-lg leading-relaxed">
                      <p>
                        Suadiye'nin kalbinde, Bağdat Caddesi'ne adım atar atmaz karşınıza çıkan Rush, kahve tutkunları ve iyi yemek arayanlar için özel olarak tasarlanmıştır.
                      </p>
                      <p>
                        Sabahın erken saatlerinden gece yarısına kadar brunch'tan all day menüye kadar her anınıza eşlik ediyoruz.
                      </p>
                      <p className="italic font-semibold text-primary/80">
                        "Mimariden tabağa uzanan ince detaylarla, her ziyaretinizde kendinizi evinizde hissettirecek bir ortam yarattık."
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Testimonials Section */}
              <section id="testimonials_section" className="bg-surface-container-low py-24 border-t border-b border-surface-variant/20">
                <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
                  {/* Informing users that reviews are from Google Reviews + Brand Badge */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-12 border-b border-surface-variant/20 pb-6">
                    <div>
                      <h2 className="font-headline-md text-headline-md text-primary">
                        Müşterilerimiz Ne Diyor?
                      </h2>
                      <p className="font-body-md text-secondary mt-1">
                        Google Yorumlar'dan derlenen gerçek müşteri deneyimleri
                      </p>
                    </div>
                    <div className="flex items-center gap-2 bg-surface-container px-4 py-2 rounded-full border border-surface-variant/20 w-fit">
                      <svg className="w-5 h-5 text-[#F4B400]" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12.24 10.285V13.4h6.86c-.277 1.56-1.602 4.585-6.86 4.585-4.54 0-8.24-3.765-8.24-8.4s3.7-8.4 8.24-8.4c2.58 0 4.307 1.095 5.298 2.045l2.465-2.37C18.435 1.21 15.62 0 12.24 0 5.58 0 0 5.37 0 12s5.58 12 12.24 12c6.96 0 11.57-4.89 11.57-11.79 0-.795-.085-1.4-.195-1.925H12.24z"/>
                      </svg>
                      <span className="font-label-caps text-xs tracking-wider text-on-surface-variant font-bold">Google Reviews</span>
                      <div className="flex text-[#F4B400] text-sm ml-1">★ ★ ★ ★ ★</div>
                    </div>
                  </div>
                  
                  {/* Grid layout ensuring all customer reviews are fully visible (with round image boxes removed as requested) */}
                  <div id="testimonials_grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
                    {testimonials.map((t, idx) => (
                      <div 
                        id={`testimonial_card_${idx}`}
                        key={idx} 
                        className="bg-background p-8 rounded-lg shadow-[0_4px_32px_rgba(37,36,36,0.04)] hover:-translate-y-1 transition-all duration-300 border border-surface-variant/10 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-4 mb-4">
                            <div>
                              <h3 className="font-headline-sm text-base md:text-lg text-on-background font-bold">{t.name}</h3>
                              <span className="text-[11px] text-secondary tracking-wide flex items-center gap-1 mt-0.5">
                                <svg className="w-3.5 h-3.5 text-[#F4B400]" viewBox="0 0 24 24" fill="currentColor">
                                  <path d="M12.24 10.285V13.4h6.86c-.277 1.56-1.602 4.585-6.86 4.585-4.54 0-8.24-3.765-8.24-8.4s3.7-8.4 8.24-8.4c2.58 0 4.307 1.095 5.298 2.045l2.465-2.37C18.435 1.21 15.62 0 12.24 0 5.58 0 0 5.37 0 12s5.58 12 12.24 12c6.96 0 11.57-4.89 11.57-11.79 0-.795-.085-1.4-.195-1.925H12.24z"/>
                                </svg>
                                Google Yerel Rehber
                              </span>
                            </div>
                            <div className="flex text-primary shrink-0">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <span 
                                  key={i} 
                                  className="material-symbols-outlined text-base" 
                                  style={{ fontVariationSettings: "'FILL' 1" }}
                                >
                                  {i < Math.floor(t.rating) ? 'star' : 'star_half'}
                                </span>
                              ))}
                            </div>
                          </div>
                          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                            {t.comment}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {currentTab === 'ulasim' && (
            <motion.div
              key="ulasim"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="flex-grow pt-32 pb-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full"
            >
              {/* Header Section */}
              <header id="contact_header" className="mb-16 md:mb-24 text-center md:text-left">
                <h1 className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-primary mb-4">
                  Ulaşım &amp; İletişim
                </h1>
                <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
                  Bize ulaşın, ziyaret edin veya sipariş verin. Suadiye'nin kalbinde, her anınıza eşlik etmek için buradayız.
                </p>
              </header>

              {/* Info Grid Layout */}
              <div id="contact_grid" className="grid grid-cols-1 md:grid-cols-12 gap-gutter mb-24">
                {/* Contact Details (7 columns on desktop) */}
                <div className="md:col-span-7 space-y-12 pr-0 md:pr-12">
                  {/* Address Block */}
                  <section id="address_block" className="group">
                    <div className="flex items-start space-x-4">
                      <div className="mt-1 flex-shrink-0 text-primary-container">
                        <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                          location_on
                        </span>
                      </div>
                      <div>
                        <h2 className="font-headline-sm text-headline-sm text-tertiary mb-2">Adres</h2>
                        <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                          Suadiye, Kazım Özalp Sk. Bağdat Rezidans<br />
                          No: 6-8A, 34740<br />
                          Kadıköy/İstanbul
                        </p>
                      </div>
                    </div>
                  </section>
                  
                  <hr className="border-t border-surface-variant/30 w-full" />
                  
                  {/* Hours Block */}
                  <section id="hours_block" className="group">
                    <div className="flex items-start space-x-4">
                      <div className="mt-1 flex-shrink-0 text-primary-container">
                        <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                          schedule
                        </span>
                      </div>
                      <div className="w-full">
                        <h2 className="font-headline-sm text-headline-sm text-tertiary mb-4">Çalışma Saatleri</h2>
                        <ul className="space-y-3 font-body-md text-body-md text-on-surface-variant max-w-md">
                          <li className="flex justify-between items-center py-1 border-b border-surface-variant/10">
                            <span className="font-semibold text-secondary">Haftanın Her Günü</span>
                            <span>09:00 – 02:00</span>
                          </li>
                          <li className="flex justify-between items-center py-1 border-b border-surface-variant/10">
                            <span className="font-semibold text-secondary">Brunch & Kahvaltı</span>
                            <span>09:00 – 16:00</span>
                          </li>
                          <li className="flex justify-between items-center py-1">
                            <span className="font-semibold text-secondary">Mutfak & Mutfak Menüsü</span>
                            <span>12:00 – 01:30</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </section>
                  
                  <hr className="border-t border-surface-variant/30 w-full" />
                  
                  {/* Social Block */}
                  <section id="social_block" className="group">
                    <div className="flex items-start space-x-4">
                      <div className="mt-1 flex-shrink-0 text-primary-container">
                        <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                          alternate_email
                        </span>
                      </div>
                      <div>
                        <h2 className="font-headline-sm text-headline-sm text-tertiary mb-2">Sosyal Medya</h2>
                        <a 
                          id="instagram_link"
                          className="inline-flex items-center space-x-2 font-body-md text-body-md text-primary hover:text-primary-container transition-colors font-semibold" 
                          href="https://instagram.com/rushsuadiye" 
                          rel="noopener noreferrer" 
                          target="_blank"
                        >
                          <span>@rushsuadiye</span>
                          <span className="material-symbols-outlined text-sm">open_in_new</span>
                        </a>
                      </div>
                    </div>
                  </section>
                </div>

                {/* Online Ordering Actions (4 columns on desktop, 1 col gap) */}
                <div id="ordering_block" className="md:col-start-9 md:col-span-4 mt-12 md:mt-0 flex flex-col justify-start space-y-6">
                  {/* Requested Image placed beautifully above Online Ordering */}
                  <div className="w-full overflow-hidden rounded-xl shadow-md border border-surface-variant/10 bg-surface-container">
                    <img 
                      src="https://i.imgur.com/jkC6osh.png" 
                      alt="Rush Suadiye Showcase" 
                      referrerPolicy="no-referrer"
                      className="w-full h-auto object-cover select-none pointer-events-none"
                    />
                  </div>

                  <div className="bg-surface-container-low p-8 rounded-xl shadow-[0_4px_32px_rgba(37,36,36,0.04)] border border-surface-variant/10">
                    <h3 className="font-headline-sm text-headline-sm text-tertiary mb-2 text-center">Online Sipariş</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant mb-6 text-center text-sm leading-relaxed">
                      Lezzetlerimizi Yemeksepeti ile kapınıza sipariş verin.
                    </p>
                    <div className="w-full">
                      {/* Yemeksepeti */}
                      <a 
                        id="order_yemeksepeti"
                        className="w-full flex items-center justify-center py-3.5 px-6 rounded-full bg-[#EA004B] text-white font-label-caps text-sm hover:opacity-95 transition-all duration-300 shadow-md hover:shadow-lg text-center font-bold tracking-wider gap-2 group" 
                        href="https://www.yemeksepeti.com/restaurant/jc91/rush-jc91"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>Yemeksepeti'nden Sipariş Ver</span>
                        <span className="material-symbols-outlined text-base group-hover:translate-x-0.5 transition-transform">open_in_new</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Full Width Map Embed */}
              <section id="map_section" className="w-full h-[500px] rounded-xl overflow-hidden relative shadow-[0_4px_32px_rgba(37,36,36,0.04)] border border-surface-variant/20">
                {/* Decorative overlay to blend map slightly with aesthetic */}
                <div className="absolute inset-0 pointer-events-none mix-blend-multiply opacity-10 bg-primary z-10" />
                <iframe 
                  id="map_iframe"
                  title="Rush Suadiye Harita Konumu" 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3012.336494951167!2d29.083161075677533!3d40.95661602157147!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cac712b07e9d41%3A0xcab0d715d2ab005!2sBa%C4%9Fdat%20Cd.%20No%3A401%2C%2034740%20Kad%C4%B1k%C3%B6y%2F%C4%B0stanbul!5e0!3m2!1sen!2str!4v1700000000000!5m2!1sen!2str" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  className="relative z-0"
                />
              </section>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer id="app_footer" className="w-full py-12 bg-surface-container-low border-t border-surface-variant/20 transition-opacity duration-200 mt-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto items-start font-label-caps text-label-caps">
          <div className="col-span-1 md:col-span-1 mb-8 md:mb-0">
            <img 
              src="https://i.imgur.com/0Zt7mU7.png" 
              alt="Rush Suadiye Logo" 
              referrerPolicy="no-referrer"
              className="h-16 md:h-20 w-auto object-contain mb-4 select-none"
            />
            <p className="text-on-surface-variant/80 normal-case font-medium">
              © 2024 Rush Suadiye. Designed by{' '}
              <a 
                id="footer_tt_studyo_link"
                href="https://ttstudyo.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:underline font-semibold text-on-surface-variant hover:text-primary transition-colors"
              >
                TT Stüdyo
              </a>
            </p>
          </div>
          
          <div className="col-span-1 flex flex-col gap-2">
            <span className="text-on-surface-variant">Çalışma Saatleri</span>
            <span className="text-secondary normal-case">Haftanın her günü: 09:00 - 02:00</span>
          </div>

          <div className="col-span-1 flex flex-col gap-2">
            <span className="text-on-surface-variant">Sosyal Medya</span>
            <a 
              id="footer_insta_link"
              className="text-secondary hover:text-primary transition-colors hover:opacity-80 normal-case" 
              href="https://instagram.com/rushsuadiye" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              Instagram
            </a>
            <a 
              id="footer_twitter_link"
              className="text-secondary hover:text-primary transition-colors hover:opacity-80 normal-case" 
              href="https://twitter.com" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              Twitter
            </a>
          </div>

          <div className="col-span-1 flex flex-col gap-2">
            <span className="text-on-surface-variant">İletişim &amp; Lokasyon</span>
            <button 
              id="footer_contact_btn"
              onClick={() => handleTabChange('ulasim')}
              className="text-secondary hover:text-primary transition-colors hover:opacity-80 text-left cursor-pointer normal-case"
            >
              Ulaşım Sayfası
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
