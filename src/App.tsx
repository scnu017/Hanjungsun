import React, { useState, useMemo } from 'react';
import {
  ShoppingBag,
  Calendar,
  Clock,
  MapPin,
  ShieldCheck,
  Snowflake,
  Truck,
  Check,
  Plus,
  Minus,
  X,
  ArrowRight,
  Building2,
  FileText,
  Printer,
  Download,
  AlertTriangle,
  Coffee,
  Sparkles,
  Store,
  ChevronRight,
  ThermometerSnowflake,
} from 'lucide-react';

type Lang = 'en' | 'kr';
type PageView = 'home' | 'catalog' | 'coldchain' | 'pickup' | 'b2b';
type ChannelType = 'delivery' | 'pickup' | 'seoul_station';
type FilterType = 'all' | ChannelType;

interface RatioLayer {
  labelEn: string;
  labelKr: string;
  percent: number;
  color: string;
  textColor?: string;
}

interface MenuItem {
  id: string;
  nameEn: string;
  nameKr: string;
  price: number;
  channel: ChannelType;
  tag: string;
  allergensEn: string;
  allergensKr: string;
  image: string;
  pairingEn: string;
  pairingKr: string;
  descriptionEn: string;
  descriptionKr: string;
  doughThickness: string;
  layers: [RatioLayer, RatioLayer, RatioLayer];
}

interface GiftSet {
  id: string;
  nameEn: string;
  nameKr: string;
  subtitleEn: string;
  subtitleKr: string;
  pieces: number;
  price: number;
  channel: 'delivery' | 'pickup';
  contentsEn: string;
  contentsKr: string;
  image: string;
}

interface CartItem {
  id: string;
  nameEn: string;
  nameKr: string;
  price: number;
  quantity: number;
  fulfillment: 'delivery' | 'pickup';
  image: string;
}

interface DirectStore {
  id: string;
  nameEn: string;
  nameKr: string;
  districtEn: string;
  districtKr: string;
  hours: string;
  noteEn: string;
  noteKr: string;
}

const IMAGES = {
  hero: '/src/assets/images/hero_hanjungsun_flagship_1795762796332.jpg',
  strawberry: '/src/assets/images/mochi_fresh_strawberry_1795762796981.jpg',
  peach: '/src/assets/images/mochi_peach_yogurt_1795762797055.jpg',
  dubai: '/src/assets/images/mochi_dubai_pistachio_1795762797561.jpg',
  injeolmi: '/src/assets/images/mochi_seoul_injeolmi_1795762798358.jpg',
  mandarin: '/src/assets/images/mochi_whole_mandarin_1795762799208.jpg',
  muscat: '/src/assets/images/mochi_shine_muscat_1795762799205.jpg',
  bojagi: '/src/assets/images/hanji_bojagi_packaging_1795762800445.jpg',
};

const DIRECT_STORES: DirectStore[] = [
  {
    id: 'seongsu',
    nameEn: 'Seongsu Flagship Store',
    nameKr: '성수 플래그십 스토어 (본점)',
    districtEn: 'Seongdong-gu, Seoul · Est. 2023',
    districtKr: '서울 성동구 연무장길 · 2023년 본점',
    hours: '10:30 – 20:30',
    noteEn: 'Full handmade lineup & Hanji pouch gift bar',
    noteKr: '전 메뉴 매일 새벽 4시 직송 및 한지 파우치 기프트 바',
  },
  {
    id: 'seoul-station',
    nameEn: 'Seoul Station Branch',
    nameKr: '서울역점',
    districtEn: 'Yongsan-gu, Seoul · KTX Concourse',
    districtKr: '서울 용산구 · KTX 역사 내',
    hours: '09:00 – 21:00',
    noteEn: 'Home to Seoul Injeolmi Chapssaltteok Exclusive',
    noteKr: '서울 인절미 찹쌀떡 단독 판매 지점',
  },
  {
    id: 'shinsegae-gangnam',
    nameEn: 'Shinsegae Dept. Store Gangnam',
    nameKr: '신세계백화점 강남점',
    districtEn: 'Seocho-gu, Seoul · Sweet Park B1',
    districtKr: '서울 서초구 · 스위트파크 B1',
    hours: '10:30 – 20:00',
    noteEn: 'Morning batch sold out typically within 90 min',
    noteKr: '오픈 후 평균 90분 내 일일 수량 완판',
  },
  {
    id: 'the-hyundai-seoul',
    nameEn: 'The Hyundai Seoul',
    nameKr: '더현대 서울점',
    districtEn: 'Yeouido, Seoul · Tasty Seoul B1',
    districtKr: '서울 영등포구 여의도 · B1 테이스티 서울',
    hours: '10:30 – 20:00',
    noteEn: 'Tourist tax-free & Hanji gift wrapping available',
    noteKr: '외국인 관광객 택스프리 및 한지 선물 포장 지원',
  },
  {
    id: 'hyundai-trade-center',
    nameEn: 'Hyundai Dept. Store Trade Center',
    nameKr: '현대백화점 무역센터점',
    districtEn: 'Gangnam-gu, Seoul · Samseong B1',
    districtKr: '서울 강남구 삼성동 · B1 식품관',
    hours: '10:30 – 20:00',
    noteEn: 'Corporate VIP pickup desk nearby COEX',
    noteKr: '코엑스 인근 기업 VIP 픽업 데스크 운영',
  },
  {
    id: 'hyundai-pangyo',
    nameEn: 'Hyundai Dept. Store Pangyo',
    nameKr: '현대백화점 판교점',
    districtEn: 'Seongnam, Gyeonggi · B1 Food Hall',
    districtKr: '경기 성남시 분당구 · B1 식품관',
    hours: '10:30 – 20:00',
    noteEn: 'Tech-valley group pickup reservation point',
    noteKr: '판교 테크노밸리 단체 예약 픽업 거점',
  },
  {
    id: 'lotte-jamsil',
    nameEn: 'Lotte World Mall Jamsil',
    nameKr: '롯데월드몰 잠실점',
    districtEn: 'Songpa-gu, Seoul · B1 Gourmet',
    districtKr: '서울 송파구 · B1 고메 에비뉴',
    hours: '10:30 – 22:00',
    noteEn: 'Extended evening pickup slot at 17:00',
    noteKr: '오후 17:00 타임슬롯 추가 수량 배정 매장',
  },
  {
    id: 'lotte-main',
    nameEn: 'Lotte Dept. Store Main Branch',
    nameKr: '롯데백화점 본점',
    districtEn: 'Jung-gu, Seoul · Myeongdong B1',
    districtKr: '서울 중구 명동 · B1 식품관',
    hours: '10:30 – 20:00',
    noteEn: 'Global visitor concierge & bilingual guide',
    noteKr: '명동 글로벌 방문객 전용 다국어 안내 제공',
  },
];

const MENU_ITEMS: MenuItem[] = [
  {
    id: 'strawberry',
    nameEn: 'Fresh Strawberry Chapssaltteok',
    nameKr: '생딸기 찹쌀떡',
    price: 4500,
    channel: 'pickup',
    tag: '#Juicy_Fresh_Strawberry',
    allergensEn: 'None',
    allergensKr: '알레르기 유발 물질 없음',
    image: IMAGES.strawberry,
    pairingEn: 'Boseong Sejak First-Flush Green Tea',
    pairingKr: '보성 세작 첫물 녹차',
    descriptionEn:
      'Whole seasonal Seolhyang strawberry encased in lightly sweetened domestic red bean paste and 3mm translucent glutinous rice dough.',
    descriptionKr:
      '국내산 설향 생딸기 통원물을 저당 국내산 팥앙금과 3mm 얇은 찹쌀피로 감싼 한정선의 시그니처입니다.',
    doughThickness: '3.0 mm',
    layers: [
      { labelEn: '3mm Rice Dough', labelKr: '3mm 찹쌀피', percent: 15, color: '#EFECE6', textColor: '#1E1E1E' },
      { labelEn: 'Red Bean Paste', labelKr: '수제 팥앙금', percent: 25, color: '#5D3A3A', textColor: '#FFFFFF' },
      { labelEn: 'Fresh Strawberry', labelKr: '통 생딸기', percent: 60, color: '#C83E3B', textColor: '#FFFFFF' },
    ],
  },
  {
    id: 'peach-yogurt',
    nameEn: 'Peach Yogurt Chapssaltteok',
    nameKr: '복숭아 요거트 찹쌀떡',
    price: 5500,
    channel: 'delivery',
    tag: '#Creamy_Peach_Gelato',
    allergensEn: 'Milk',
    allergensKr: '우유',
    image: IMAGES.peach,
    pairingEn: 'Iced Earl Grey or Floral Oolong Tea',
    pairingKr: '아이스 얼그레이 또는 화향 우롱차',
    descriptionEn:
      'Sun-ripened Korean white peach surrounded by dense Greek yogurt cream. Engineered for -40°C flash freezing with gelato-like silkiness upon partial thaw.',
    descriptionKr:
      '잘 익은 국내산 백도 복숭아와 꾸덕한 그릭 요거트 크림의 조화. -40°C 급속 냉동 후 반해동 시 젤라또 같은 식감을 선사합니다.',
    doughThickness: '3.2 mm',
    layers: [
      { labelEn: 'Rice Dough', labelKr: '찹쌀피', percent: 20, color: '#EFECE6', textColor: '#1E1E1E' },
      { labelEn: 'Greek Yogurt', labelKr: '그릭 요거트', percent: 30, color: '#D8CFC2', textColor: '#1E1E1E' },
      { labelEn: 'Peach Core', labelKr: '국내산 복숭아', percent: 50, color: '#E38A7B', textColor: '#FFFFFF' },
    ],
  },
  {
    id: 'dubai-style',
    nameEn: 'Dubai-Style Chapssaltteok',
    nameKr: '두바이 스타일 찹쌀떡',
    price: 6500,
    channel: 'delivery',
    tag: '#Crispy_Pistachio_Dubai',
    allergensEn: 'Milk, Tree Nuts, Wheat',
    allergensKr: '우유, 견과류, 밀',
    image: IMAGES.dubai,
    pairingEn: 'Single-Origin Espresso or Americano',
    pairingKr: '싱글 오리진 에스프레소 / 아메리카노',
    descriptionEn:
      'Toasted golden kataifi pastry folded into stone-ground pistachio spread and wrapped in dark Belgian chocolate ganache and cocoa rice dough.',
    descriptionKr:
      '바삭하게 구운 카다이프와 진한 피스타치오 스프레드, 벨기에 다크 초콜릿 가나슈가 3mm 코코아 찹쌀피 속에서 어우러집니다.',
    doughThickness: '3.0 mm',
    layers: [
      { labelEn: 'Cocoa Dough', labelKr: '코코아 찹쌀피', percent: 15, color: '#6E564B', textColor: '#FFFFFF' },
      { labelEn: 'Pistachio & Kataifi', labelKr: '피스타치오·카다이프', percent: 45, color: '#4A6B53', textColor: '#FFFFFF' },
      { labelEn: 'Dark Chocolate', labelKr: '다크 초콜릿', percent: 40, color: '#2B211E', textColor: '#FFFFFF' },
    ],
  },
  {
    id: 'seoul-injeolmi',
    nameEn: 'Seoul Injeolmi Chapssaltteok',
    nameKr: '서울 인절미 찹쌀떡',
    price: 4500,
    channel: 'seoul_station',
    tag: '#Nutty_Roasted_Grains',
    allergensEn: 'Soy, Tree Nuts',
    allergensKr: '대두, 견과류',
    image: IMAGES.injeolmi,
    pairingEn: 'Warm Roasted Barley Tea or Matcha Latte',
    pairingKr: '따뜻한 보리차 또는 유기농 말차 라떼',
    descriptionEn:
      'Exclusively crafted for travelers at Seoul Station. Whole roasted Gongju chestnut and black sesame aroma layered with red bean paste and roasted soybean kinako.',
    descriptionKr:
      '서울역점 단독 출시작. 공주 알밤과 고소한 흑임자, 국내산 팥앙금을 듬뿍 채우고 고운 콩고물을 입혀 한국적 풍미를 극대화했습니다.',
    doughThickness: '3.5 mm',
    layers: [
      { labelEn: 'Injeolmi Dough', labelKr: '콩고물 찹쌀피', percent: 30, color: '#D6B985', textColor: '#1E1E1E' },
      { labelEn: 'Red Bean Paste', labelKr: '수제 팥앙금', percent: 40, color: '#5D3A3A', textColor: '#FFFFFF' },
      { labelEn: 'Chestnut & Sesame', labelKr: '공주밤·흑임자', percent: 30, color: '#33312E', textColor: '#FFFFFF' },
    ],
  },
  {
    id: 'whole-mandarin',
    nameEn: 'Whole Mandarin Chapssaltteok',
    nameKr: '통귤 찹쌀떡',
    price: 4000,
    channel: 'pickup',
    tag: '#Sweet_Whole_Mandarin',
    allergensEn: 'None',
    allergensKr: '알레르기 유발 물질 없음',
    image: IMAGES.mandarin,
    pairingEn: 'Jeju Chamomile or Cold-Brew Green Tea',
    pairingKr: '제주 캐모마일 또는 냉침 녹차',
    descriptionEn:
      'An entire hand-peeled sweet baby mandarin nested inside delicate white kidney bean paste so bright citrus juice bursts against thin rice dough.',
    descriptionKr:
      '한 알씩 손으로 껍질과 섬유질을 손질한 고당도 통귤을 깔끔한 백앙금과 3mm 찹쌀피로 감싸 상큼한 과즙이 입안 가득 퍼집니다.',
    doughThickness: '3.0 mm',
    layers: [
      { labelEn: '3mm Rice Dough', labelKr: '3mm 찹쌀피', percent: 15, color: '#EFECE6', textColor: '#1E1E1E' },
      { labelEn: 'White Bean Paste', labelKr: '백앙금', percent: 25, color: '#E8DFCE', textColor: '#1E1E1E' },
      { labelEn: 'Whole Mandarin', labelKr: '통 제주 감귤', percent: 60, color: '#D97B29', textColor: '#FFFFFF' },
    ],
  },
  {
    id: 'shine-muscat',
    nameEn: 'Shine Muscat Yogurt Chapssaltteok',
    nameKr: '샤인머스캣 요거트 찹쌀떡',
    price: 6000,
    channel: 'pickup',
    tag: '#Popping_ShineMuscat',
    allergensEn: 'Milk',
    allergensKr: '우유',
    image: IMAGES.muscat,
    pairingEn: 'Sparkling Jasmine Tea or Dry Riesling',
    pairingKr: '스파클링 자스민 티 또는 화이트 티',
    descriptionEn:
      'Three crisp, high-Brix seedless Shine Muscat berries cushioned in velvety yogurt cream and ultra-thin hand-rolled glutinous rice dough.',
    descriptionKr:
      '고당도 씨 없는 샤인머스캣 3알을 부드러운 요거트 크림과 3mm 얇은 찹쌀피로 감싸 톡 터지는 식감을 완성했습니다.',
    doughThickness: '3.0 mm',
    layers: [
      { labelEn: '3mm Rice Dough', labelKr: '3mm 찹쌀피', percent: 15, color: '#EFECE6', textColor: '#1E1E1E' },
      { labelEn: 'Yogurt Cream', labelKr: '요거트 크림', percent: 25, color: '#E4E2DC', textColor: '#1E1E1E' },
      { labelEn: '3 Shine Muscats', labelKr: '샤인머스캣 3알', percent: 60, color: '#4A6B53', textColor: '#FFFFFF' },
    ],
  },
];

const GIFT_SETS: GiftSet[] = [
  {
    id: 'set-filial-6',
    nameEn: "Elders' Filial Gift 6-Piece Set",
    nameKr: '부모님 효도 선물 6구 세트',
    subtitleEn: 'Traditional Hanji Pouch Box · Best for Respectful Gifting',
    subtitleKr: '전통 한지 파우치 패키지 · 어르신 맞춤 저당 구성',
    pieces: 6,
    price: 29500,
    channel: 'pickup',
    contentsEn: '2x Fresh Strawberry, 2x Whole Mandarin, 2x Seoul Injeolmi / Red Bean',
    contentsKr: '생딸기 2 · 통귤 2 · 서울 인절미/팥 2 (매장 픽업 추천)',
    image: IMAGES.strawberry,
  },
  {
    id: 'set-homecafe-4',
    nameEn: 'Trendy Home-Cafe 4-Piece Set',
    nameKr: '트렌디 홈카페 4구 세트',
    subtitleEn: '-40°C Nationwide Insulated Delivery Ready',
    subtitleKr: '전국 -40°C 급속 냉동 새벽배송 전용 구성',
    pieces: 4,
    price: 23500,
    channel: 'delivery',
    contentsEn: '2x Dubai-Style Pistachio, 2x Peach Yogurt (Insulated Pack + Thawing Guide)',
    contentsKr: '두바이 스타일 2 · 복숭아 요거트 2 (아이스팩 & 해동 가이드 동봉)',
    image: IMAGES.dubai,
  },
  {
    id: 'set-vip-12',
    nameEn: 'VIP Hanji Bojagi 12-Piece Set',
    nameKr: 'VIP 한지 보자기 12구 세트',
    subtitleEn: 'Hand-Tied Matcha Silk Bojagi & Embossed Seal',
    subtitleKr: '말차빛 실크 보자기 매듭 & 한지 인장 태그 포함',
    pieces: 12,
    price: 64000,
    channel: 'pickup',
    contentsEn: 'Full 6-Flavor Artisanal Assortment (2 pcs each) in Ceremonial Bojagi',
    contentsKr: '한정선 6종 전 메뉴 각 2구씩 총 12구 VIP 보자기 포장',
    image: IMAGES.bojagi,
  },
];

const TIMESLOTS = ['11:00', '13:00', '15:00', '17:00'];

function formatKRW(amount: number, lang: Lang) {
  return lang === 'kr'
    ? `${amount.toLocaleString('ko-KR')}원`
    : `${amount.toLocaleString('en-US')} KRW`;
}

function getUpcomingDates(): { iso: string; labelEn: string; labelKr: string }[] {
  const days = [];
  const base = new Date('2026-11-27T09:00:00');
  const weekdaysEn = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const weekdaysKr = ['일', '월', '화', '수', '목', '금', '토'];
  for (let i = 0; i < 6; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const iso = d.toISOString().slice(0, 10);
    const m = d.getMonth() + 1;
    const dateNum = d.getDate();
    const w = d.getDay();
    days.push({
      iso,
      labelEn: i === 0 ? `Today (${m}/${dateNum} ${weekdaysEn[w]})` : `${m}/${dateNum} (${weekdaysEn[w]})`,
      labelKr: i === 0 ? `오늘 (${m}/${dateNum} ${weekdaysKr[w]})` : `${m}/${dateNum} (${weekdaysKr[w]})`,
    });
  }
  return days;
}

function ImageWithFallback({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EFECE6] text-[#5C5C5C] p-6 text-center ${className ?? ''}`}
      >
        <Sparkles className="w-6 h-6 mb-2 text-[#4A6B53]" />
        <span className="text-xs font-medium">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [activeView, setActiveView] = useState<PageView>('home');
  const [showNotice, setShowNotice] = useState(true);

  // Catalog & Cross-Section State
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [selectedMenuId, setSelectedMenuId] = useState<string>('strawberry');

  // Cart & Drawer State
  const [cart, setCart] = useState<CartItem[]>([
    {
      id: 'set-homecafe-4',
      nameEn: 'Trendy Home-Cafe 4-Piece Set',
      nameKr: '트렌디 홈카페 4구 세트',
      price: 23500,
      quantity: 1,
      fulfillment: 'delivery',
      image: IMAGES.dubai,
    },
  ]);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartToast, setCartToast] = useState<string | null>(null);
  const [checkoutName, setCheckoutName] = useState('');
  const [checkoutPhone, setCheckoutPhone] = useState('');
  const [checkoutAddress, setCheckoutAddress] = useState('');
  const [orderConfirmation, setOrderConfirmation] = useState<{
    orderNumber: string;
    total: number;
    itemsCount: number;
  } | null>(null);

  // Cold Chain Thawing Guide Toggle
  const [thawMode, setThawMode] = useState<'room' | 'fridge'>('room');

  // Store Pickup Reservation State
  const upcomingDates = useMemo(() => getUpcomingDates(), []);
  const [selectedStoreId, setSelectedStoreId] = useState<string>('seongsu');
  const [selectedDate, setSelectedDate] = useState<string>(upcomingDates[0].iso);
  const [selectedSlot, setSelectedSlot] = useState<string>('13:00');
  const [pickupBoxes, setPickupBoxes] = useState<number>(2);
  const [pickupCustomerName, setPickupCustomerName] = useState('');
  const [pickupCustomerPhone, setPickupCustomerPhone] = useState('');
  const [slotInventory, setSlotInventory] = useState<Record<string, number>>(() => {
    const map: Record<string, number> = {};
    DIRECT_STORES.forEach((store, sIdx) => {
      upcomingDates.forEach((d, dIdx) => {
        TIMESLOTS.forEach((slot, tIdx) => {
          const key = `${store.id}_${d.iso}_${slot}`;
          if (tIdx === 0 && dIdx === 0 && sIdx % 2 === 0) {
            map[key] = 0;
          } else {
            map[key] = 8 + ((sIdx * 7 + dIdx * 5 + tIdx * 11) % 28);
          }
        });
      });
    });
    return map;
  });
  const [reservationReceipt, setReservationReceipt] = useState<{
    code: string;
    storeNameEn: string;
    storeNameKr: string;
    date: string;
    slot: string;
    boxes: number;
    customerName: string;
  } | null>(null);

  // B2B Bulk Quote Calculator State
  const [b2bSets, setB2bSets] = useState<number>(120);
  const [b2bPiecesPerSet, setB2bPiecesPerSet] = useState<6 | 12>(6);
  const [b2bBojagi, setB2bBojagi] = useState<boolean>(true);
  const [b2bLogoCard, setB2bLogoCard] = useState<boolean>(true);
  const [b2bThankYouCard, setB2bThankYouCard] = useState<boolean>(true);
  const [b2bCompanyName, setB2bCompanyName] = useState<string>('Seongsu Design Partners');
  const [b2bCustomMessage, setB2bCustomMessage] = useState<string>(
    'Wishing our partners warmth and prosperity.'
  );
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);

  const isKr = lang === 'kr';

  const filteredMenu = useMemo(() => {
    if (activeFilter === 'all') return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.channel === activeFilter);
  }, [activeFilter]);

  const activeMenu = useMemo(() => {
    return MENU_ITEMS.find((m) => m.id === selectedMenuId) ?? MENU_ITEMS[0];
  }, [selectedMenuId]);

  const totalCartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const hasDeliveryItems = useMemo(
    () => cart.some((item) => item.fulfillment === 'delivery'),
    [cart]
  );

  const shippingFee = hasDeliveryItems && cartSubtotal > 0 && cartSubtotal < 60000 ? 4000 : 0;
  const cartTotal = cartSubtotal + shippingFee;

  // B2B Calculations synced to 10,000 daily pieces Capa
  const DAILY_CAPA = 10000;
  const b2bTotalPieces = b2bSets * b2bPiecesPerSet;
  const b2bCapaPercent = Math.round((b2bTotalPieces / DAILY_CAPA) * 1000) / 10;
  const b2bBaseSetPrice = b2bPiecesPerSet === 6 ? 29000 : 57000;
  const b2bBojagiFeePerSet = b2bBojagi ? 3000 : 0;
  const b2bUnitTotal = b2bBaseSetPrice + b2bBojagiFeePerSet;
  const b2bSubtotal = b2bSets * b2bUnitTotal;
  const b2bVolumeDiscountRate = b2bSets >= 300 ? 0.08 : b2bSets >= 150 ? 0.05 : 0;
  const b2bDiscountAmount = Math.round(b2bSubtotal * b2bVolumeDiscountRate);
  const b2bFinalTotal = b2bSubtotal - b2bDiscountAmount;

  function navigateToView(view: PageView, options?: { filter?: FilterType; storeId?: string; menuId?: string }) {
    if (options?.filter) {
      setActiveFilter(options.filter);
      const matching =
        options.filter === 'all'
          ? MENU_ITEMS
          : MENU_ITEMS.filter((m) => m.channel === options.filter);
      if (matching.length > 0 && !matching.some((m) => m.id === selectedMenuId)) {
        setSelectedMenuId(matching[0].id);
      }
    }
    if (options?.menuId) {
      setSelectedMenuId(options.menuId);
    }
    if (options?.storeId) {
      setSelectedStoreId(options.storeId);
      setReservationReceipt(null);
    }
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function triggerCartToast(label: string) {
    setCartToast(label);
    setTimeout(() => {
      setCartToast((prev) => (prev === label ? null : prev));
    }, 2600);
  }

  function addToCart(item: {
    id: string;
    nameEn: string;
    nameKr: string;
    price: number;
    fulfillment: 'delivery' | 'pickup';
    image: string;
  }) {
    setOrderConfirmation(null);
    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) {
        return prev.map((c) => (c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c));
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    triggerCartToast(isKr ? `${item.nameKr} 장바구니에 담김` : `Added ${item.nameEn}`);
  }

  function updateCartQuantity(id: string, delta: number) {
    setCart((prev) =>
      prev
        .map((c) => (c.id === id ? { ...c, quantity: Math.max(0, c.quantity + delta) } : c))
        .filter((c) => c.quantity > 0)
    );
  }

  function handleCheckoutSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!checkoutName.trim() || !checkoutPhone.trim() || cart.length === 0) return;
    const code = `HJS-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderConfirmation({
      orderNumber: code,
      total: cartTotal,
      itemsCount: totalCartCount,
    });
    setCart([]);
  }

  function handleReservationSubmit(e: React.FormEvent) {
    e.preventDefault();
    const key = `${selectedStoreId}_${selectedDate}_${selectedSlot}`;
    const available = slotInventory[key] ?? 0;
    if (available < pickupBoxes) return;

    setSlotInventory((prev) => ({
      ...prev,
      [key]: Math.max(0, (prev[key] ?? 0) - pickupBoxes),
    }));

    const store = DIRECT_STORES.find((s) => s.id === selectedStoreId) ?? DIRECT_STORES[0];
    const randomCode = `HJS-${selectedStoreId.slice(0, 2).toUpperCase()}-${selectedSlot.replace(':', '')}-${Math.floor(
      100 + Math.random() * 899
    )}`;

    setReservationReceipt({
      code: randomCode,
      storeNameEn: store.nameEn,
      storeNameKr: store.nameKr,
      date: selectedDate,
      slot: selectedSlot,
      boxes: pickupBoxes,
      customerName: pickupCustomerName.trim() || (isKr ? '방문 고객' : 'Guest Pickup'),
    });
  }

  function handleDownloadQuoteFile() {
    const content = [
      'HANJUNGSUN (한정선) — OFFICIAL B2B CORPORATE QUOTE',
      '======================================================',
      `Quote Reference: HJS-B2B-2026-1127`,
      `Client Organization: ${b2bCompanyName || 'Corporate Partner'}`,
      `Package Configuration: ${b2bPiecesPerSet}-Piece Artisanal Chapssaltteok Box`,
      `Order Quantity: ${b2bSets} Sets (${b2bTotalPieces.toLocaleString()} pieces total)`,
      `Daily Artisanal Capa Allocation: ${b2bCapaPercent}% of 10,000 pcs/day workshop capacity`,
      `Traditional Hanji Bojagi Wrap (+3,000 KRW/set): ${b2bBojagi ? 'Included' : 'Not Selected'}`,
      `Complimentary Corporate Logo Sleeve: ${b2bLogoCard ? 'Included (0 KRW)' : 'Not Selected'}`,
      `Complimentary Custom Thank-You Card: ${b2bThankYouCard ? 'Included (0 KRW)' : 'Not Selected'}`,
      b2bThankYouCard && b2bCustomMessage ? `Card Message: "${b2bCustomMessage}"` : '',
      '------------------------------------------------------',
      `Subtotal: ${b2bSubtotal.toLocaleString()} KRW`,
      `Volume Discount (${Math.round(b2bVolumeDiscountRate * 100)}%): -${b2bDiscountAmount.toLocaleString()} KRW`,
      `Estimated Total (VAT Included): ${b2bFinalTotal.toLocaleString()} KRW`,
      '======================================================',
      '100% HQ Direct Workshop Production (Seongsu Flagship HQ)',
      'Authentic Direct Channels Only — 8 Domestic Official Stores',
    ]
      .filter(Boolean)
      .join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `HANJUNGSUN_B2B_Quote_${b2bSets}sets.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function getChannelLabel(channel: ChannelType) {
    if (channel === 'delivery') {
      return isKr ? '전국 -40°C 냉동택배 가능' : 'Nationwide Delivery Available';
    }
    if (channel === 'seoul_station') {
      return isKr ? '서울역점 단독' : 'Seoul Station Exclusive';
    }
    return isKr ? '매장 픽업 전용' : 'Store Pickup Only';
  }

  const navItems: { id: PageView; labelEn: string; labelKr: string }[] = [
    { id: 'home', labelEn: 'Brand Philosophy', labelKr: '브랜드 홈' },
    { id: 'catalog', labelEn: 'Recipe & Ratio Catalog', labelKr: '메뉴 · 단면 도감' },
    { id: 'coldchain', labelEn: 'Cold-Chain & 8 Stores', labelKr: '콜드체인 · 직영매장' },
    { id: 'pickup', labelEn: 'Store Pickup', labelKr: '매장 픽업 예약' },
    { id: 'b2b', labelEn: 'B2B Bulk Quote', labelKr: 'B2B 기업 견적' },
  ];

  return (
    <div
      lang={isKr ? 'ko' : 'en'}
      data-lang={lang}
      className="min-h-screen bg-[#FAF8F5] text-[#1E1E1E] flex flex-col"
    >
      {/* 1. Slim Authenticity Notice Strip */}
      {showNotice && (
        <div className="bg-[#1E1E1E] text-[#FAF8F5] border-b border-black/10">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-8 py-2 flex items-center justify-between gap-4 text-xs leading-snug">
            <p className="flex items-center gap-2 truncate">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D8B467] shrink-0" />
              <span className="truncate">
                {isKr
                  ? '[공식 안내] 한정선은 국내 직영 매장 8곳 및 본 공식 홈페이지에서만 정품을 판매합니다. (중국 상하이 등 해외 유사·모조 상표 주의)'
                  : '[Official Notice] HANJUNGSUN sells authentic products exclusively at our 8 domestic direct stores and this official website. (Beware of overseas counterfeit trademarks and copycat stores)'}
              </span>
            </p>
            <button
              type="button"
              onClick={() => setShowNotice(false)}
              aria-label={isKr ? '공지 닫기' : 'Dismiss notice'}
              className="text-[#FAF8F5]/70 hover:text-white transition-colors shrink-0 p-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Top Navigation Bar (Focused Multi-View Switcher) */}
      <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-sm border-b border-[#1E1E1E]/10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigateToView('home')}
            className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#1E1E1E] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isKr ? '한정선 HANJUNGSUN' : 'HANJUNGSUN 한정선'}
          </button>

          {/* Zone 2: Desktop Multi-View Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium"
          >
            {navItems.map((nav) => {
              const isActive = activeView === nav.id;
              return (
                <button
                  key={nav.id}
                  type="button"
                  onClick={() => navigateToView(nav.id)}
                  className={`py-5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'border-[#1E1E1E] text-[#1E1E1E] font-semibold'
                      : 'border-transparent text-[#5C5C5C] hover:text-[#1E1E1E]'
                  }`}
                >
                  {isKr ? nav.labelKr : nav.labelEn}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Language Toggle & Bag Action */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setLang(isKr ? 'en' : 'kr')}
              className="px-3 py-1.5 text-xs font-medium border border-[#1E1E1E]/20 rounded-md text-[#1E1E1E] hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isKr ? 'EN / 한국어' : 'KR / EN'}
            </button>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold bg-[#1E1E1E] text-white rounded-md hover:bg-[#333333] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>{isKr ? '장바구니' : 'Bag'}</span>
              <span className="font-mono-num">({totalCartCount})</span>
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Compact Single-Line Tab Bar (keeps every destination 1-tap away on mobile) */}
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-[#1E1E1E]/8 bg-white/80 overflow-x-auto"
        >
          <div className="px-4 flex items-center gap-5 min-w-max">
            {navItems.map((nav) => {
              const isActive = activeView === nav.id;
              return (
                <button
                  key={nav.id}
                  type="button"
                  onClick={() => navigateToView(nav.id)}
                  className={`py-2.5 text-xs border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'border-[#C83E3B] text-[#1E1E1E] font-semibold'
                      : 'border-transparent text-[#5C5C5C]'
                  }`}
                >
                  {isKr ? nav.labelKr : nav.labelEn}
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      {/* Subtle Floating Cart Feedback Toast */}
      {cartToast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 bg-[#1E1E1E] text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 text-sm"
        >
          <Check className="w-4 h-4 text-[#8FB996] shrink-0" />
          <span>{cartToast}</span>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="text-xs underline underline-offset-2 text-[#E5C886] hover:text-white cursor-pointer"
          >
            {isKr ? '보기' : 'View'}
          </button>
        </div>
      )}

      {/* MAIN FOCUSED WORKSPACE */}
      <main className="flex-1">
        {/* ============================================================
            VIEW 1: HOME / BRAND PHILOSOPHY OVERVIEW (Concise & Breathable)
           ============================================================ */}
        {activeView === 'home' && (
          <>
            {/* Hero Section */}
            <section className="max-w-[1320px] mx-auto px-4 sm:px-8 pt-8 pb-10 lg:pt-12 lg:pb-14">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                {/* Hero Copy Column */}
                <div className="lg:col-span-6 flex flex-col justify-between py-2">
                  <div>
                    <p className="text-xs font-medium tracking-wide text-[#5C5C5C] mb-4">
                      {isKr
                        ? '성수 본점 2023년 오픈 · 30년 장인정신 · 전통 한옥과 한지 미학'
                        : 'Seongsu Flagship Est. 2023 · 30 Years of Craftsmanship · Hanok & Hanji Aesthetic'}
                    </p>

                    <h1
                      className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold leading-[1.2] tracking-tight text-[#1E1E1E] mb-6"
                      style={{ textWrap: 'balance' }}
                    >
                      {isKr
                        ? '100% 국내산 재료와 3mm 얇은 찹쌀피로 빚은 통생과일 찹쌀떡 — 30년 장인의 집념으로 완성한 K-디저트의 기준'
                        : '100% Domestic Ingredients and Whole Fresh Fruit Wrapped in a 3mm Thin Rice Dough — The Standard of K-Dessert Perfected by 30 Years of Artisanal Dedication'}
                    </h1>

                    <p className="text-base sm:text-[17px] text-[#5C5C5C] leading-relaxed max-w-xl mb-8">
                      {isKr
                        ? '매일 새벽 4시, 수작업으로 빚어내는 일일 10,000개 한정 생산. 긴 웨이팅 없이 원하는 시간대 매장 픽업 예약부터 전국 -40°C 아이스박스 직배송까지 바로 만나보세요.'
                        : 'A limited batch of 10,000 pieces handcrafted every morning at 4:00 AM. Skip the waiting lines—pick up at your preferred time or receive fresh delivery right at your doorstep.'}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => navigateToView('pickup')}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#C83E3B] text-white text-sm font-semibold rounded-md hover:bg-[#B23431] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>{isKr ? '매장 픽업 타임슬롯 예약' : 'Book Store Pickup Timeslot'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateToView('catalog', { filter: 'delivery' })}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white border border-[#1E1E1E]/25 text-[#1E1E1E] text-sm font-semibold rounded-md hover:border-[#1E1E1E] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Snowflake className="w-4 h-4 text-[#4A6B53]" />
                      <span>
                        {isKr ? '전국 -40°C 보냉 배송 주문' : 'Order Nationwide -40°C Insulated Delivery'}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Hero Photography Column */}
                <div className="lg:col-span-6">
                  <div className="relative h-full min-h-[300px] sm:min-h-[390px] lg:min-h-[440px] rounded-xl overflow-hidden bg-[#EFECE6]">
                    <ImageWithFallback
                      src={IMAGES.hero}
                      alt={
                        isKr
                          ? '한지 위에 놓인 한정선 수제 생딸기 찹쌀떡 단면과 전통 찻잔'
                          : 'HANJUNGSUN handmade fresh strawberry chapssaltteok halved on Hanji paper beside celadon teacup'
                      }
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-6 text-white">
                      <p className="text-xs text-white/85 mb-1">
                        {isKr
                          ? '성수 본점 일일 수제 생산 공정'
                          : 'Seongsu Flagship Morning Artisanal Batch'}
                      </p>
                      <p className="text-sm font-medium">
                        {isKr
                          ? '통생과일 60% · 저당 수제 앙금 25% · 3mm 얇은 찹쌀피 15%'
                          : '60% Whole Fresh Fruit · 25% Low-Sugar Paste · 15% 3mm Rice Dough'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Trust Metrics Dashboard */}
              <div className="mt-10 bg-white border border-[#1E1E1E]/10 rounded-xl grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#1E1E1E]/10">
                <div className="p-6">
                  <div className="font-mono-num text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-1">
                    2,500+
                  </div>
                  <div className="text-sm font-medium text-[#1E1E1E]">
                    {isKr ? '일평균 방문객' : 'Daily Visitors'}
                  </div>
                  <div className="text-xs text-[#5C5C5C] mt-1">
                    {isKr ? '매장 일평균 매출 1,800만 원 이상' : 'Over 18M KRW avg. daily store sales'}
                  </div>
                </div>

                <div className="p-6">
                  <div className="font-mono-num text-2xl sm:text-3xl font-semibold text-[#C83E3B] mb-1">
                    {isKr ? '2시간 완판' : 'Sold Out in 2 Hrs'}
                  </div>
                  <div className="text-sm font-medium text-[#1E1E1E]">
                    {isKr ? '오픈 후 일일 물량 소진' : 'Daily Batch Sell-Out Speed'}
                  </div>
                  <div className="text-xs text-[#5C5C5C] mt-1">
                    {isKr ? '사전 픽업 예약으로 대기 없이 수령' : 'Eliminate wait lines via slot pre-booking'}
                  </div>
                </div>

                <div className="p-6">
                  <div className="font-mono-num text-2xl sm:text-3xl font-semibold text-[#4A6B53] mb-1">
                    +145% YoY
                  </div>
                  <div className="text-sm font-medium text-[#1E1E1E]">
                    {isKr ? '연매출 235억 원 달성' : '23.5 Billion KRW Annual Revenue'}
                  </div>
                  <div className="text-xs text-[#5C5C5C] mt-1">
                    {isKr ? '2023년 성수 본점 시작 이후 고속 성장' : 'Rapid flagship & department store growth'}
                  </div>
                </div>

                <div className="p-6">
                  <div className="font-mono-num text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-1">
                    10,000 pcs
                  </div>
                  <div className="text-sm font-medium text-[#1E1E1E]">
                    {isKr ? '일일 수제 최대 생산 Capa' : 'Daily Artisanal Production Capa'}
                  </div>
                  <div className="text-xs text-[#5C5C5C] mt-1">
                    {isKr ? '매일 새벽 4시 본사 직영 위생 공방 제조' : 'Hand-rolled daily at 4:00 AM HQ workshop'}
                  </div>
                </div>
              </div>
            </section>

            {/* Quick Purpose Selector (Guides Users to Their Exact Need Immediately) */}
            <section className="bg-white border-y border-[#1E1E1E]/10 py-12">
              <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                  <div>
                    <p className="text-xs font-medium text-[#4A6B53] mb-1.5">
                      {isKr ? '방문 목적별 빠른 이동' : 'Choose Your Experience'}
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E1E1E]">
                      {isKr
                        ? '원하시는 이용 방식을 선택해 바로 시작하세요'
                        : 'Select How You Would Like to Experience HANJUNGSUN'}
                    </h2>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                  {[
                    {
                      view: 'catalog' as PageView,
                      kickerEn: 'Taste & Ratio Explorer',
                      kickerKr: '메뉴 · 3D 단면 비교',
                      titleEn: 'Explore All 6 Flavors',
                      titleKr: '6종 단면 비율 & 배송 주문',
                      descEn:
                        'Inspect each fruit-to-dough golden ratio and order -40°C insulated sets.',
                      descKr:
                        '과일·앙금·3mm 찹쌀피 비율을 비교하고 전국 배송/선물 세트를 담아보세요.',
                      ctaEn: 'Open Catalog',
                      ctaKr: '도감 열기',
                    },
                    {
                      view: 'pickup' as PageView,
                      kickerEn: 'Skip the 2-Hour Queue',
                      kickerKr: '웨이팅 없는 현장 수령',
                      titleEn: 'Reserve Store Timeslot',
                      titleKr: '직영 8개점 픽업 예약',
                      descEn:
                        'Pick Seongsu, Seoul Station, or department store branches with live slot stock.',
                      descKr:
                        '성수 본점, 서울역, 백화점 지점별 잔여 수량을 보고 시간대를 확정하세요.',
                      ctaEn: 'Book Slot',
                      ctaKr: '예약하기',
                    },
                    {
                      view: 'coldchain' as PageView,
                      kickerEn: 'Freshness & Authenticity',
                      kickerKr: '위생 공정 & 정품 인증',
                      titleEn: '-40°C Cold-Chain & Stores',
                      titleKr: '콜드체인 · 정품 직영 안내',
                      descEn:
                        'See our 04:00 AM–02:00 PM workshop timeline and verify official branches.',
                      descKr:
                        '새벽 4시 제조부터 급속 냉동, 국내 정품 직영점 8곳의 위치를 확인하세요.',
                      ctaEn: 'Verify Process',
                      ctaKr: '공정 확인',
                    },
                    {
                      view: 'b2b' as PageView,
                      kickerEn: 'Corporate & Events',
                      kickerKr: '기업·단체 대량 답례품',
                      titleEn: '1-Min B2B Auto Quote',
                      titleKr: '50~500세트 B2B 견적',
                      descEn:
                        'Real-time 10,000-pc Capa check, Bojagi wrapping & instant PDF quote.',
                      descKr:
                        '일일 10,000개 생산 Capa 연동 수량 산출 및 공식 기업 견적서를 발급합니다.',
                      ctaEn: 'Calculate Quote',
                      ctaKr: '견적 산출',
                    },
                  ].map((card) => (
                    <button
                      key={card.view}
                      type="button"
                      onClick={() => navigateToView(card.view)}
                      className="text-left p-6 rounded-xl bg-[#FAF8F5] border border-[#1E1E1E]/10 hover:border-[#1E1E1E] transition-colors flex flex-col justify-between cursor-pointer group"
                    >
                      <div>
                        <p className="text-xs font-medium text-[#4A6B53] mb-1.5">
                          {isKr ? card.kickerKr : card.kickerEn}
                        </p>
                        <h3 className="text-lg font-semibold text-[#1E1E1E] mb-2">
                          {isKr ? card.titleKr : card.titleEn}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#5C5C5C] leading-relaxed mb-5">
                          {isKr ? card.descKr : card.descEn}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E1E1E] group-hover:text-[#C83E3B] transition-colors">
                        <span>{isKr ? card.ctaKr : card.ctaEn}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* Brand Philosophy & Curated Gift Sets Preview */}
            <section className="max-w-[1320px] mx-auto px-4 sm:px-8 py-14">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-14">
                <div className="lg:col-span-6">
                  <p className="text-xs font-medium text-[#4A6B53] mb-2">
                    {isKr ? '브랜드 철학 · 한지 & 한옥의 미학' : 'Brand Philosophy · Hanok & Hanji Craft'}
                  </p>
                  <h2
                    className="font-display text-2xl sm:text-3xl font-semibold text-[#1E1E1E] leading-snug mb-4"
                    style={{ textWrap: 'balance' }}
                  >
                    {isKr
                      ? '한옥의 여백과 한지 파우치에 담아낸 30년 수제 찹쌀떡의 미학'
                      : 'Three Decades of Craftsmanship Reinterpreted Through Hanok Calm & Hanji Pouches'}
                  </h2>
                  <p className="text-sm sm:text-base text-[#5C5C5C] leading-relaxed">
                    {isKr
                      ? '2023년 성수 플래그십 스토어에서 출발한 한정선(HANJUNGSUN)은 100% 국내산 찹쌀과 과일 원물, 30년 장인의 손끝에서 탄생하는 3mm 얇은 찹쌀피로 K-디저트의 새로운 표준을 세웠습니다. 모든 제품은 전통 한지 파우치와 보자기 패키지에 담아 정성을 전합니다.'
                      : 'Born in Seongsu-dong in 2023, HANJUNGSUN unites 30 years of Korean rice-cake mastery with contemporary minimalism. Every piece pairs 100% domestic ingredients with translucent 3mm hand-rolled rice dough and traditional Hanji paper pouch packaging.'}
                  </p>
                </div>

                <div className="lg:col-span-6 p-6 rounded-xl bg-white border border-[#C83E3B]/25">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-[#C83E3B] shrink-0 mt-0.5" />
                    <div className="space-y-2">
                      <h3 className="text-sm font-semibold text-[#C83E3B]">
                        {isKr
                          ? '정품 판매처 안내 (상하이 등 해외 매장 무관)'
                          : 'Official Authenticity Verification (No Overseas Branches)'}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#5C5C5C] leading-relaxed">
                        {isKr
                          ? '한정선은 현재 중국 상하이를 포함한 해외 매장을 일절 운영하지 않습니다. 국내 직영 8개 매장(성수·서울역·신세계강남·더현대서울·무역센터·판교·잠실·롯데본점) 및 본 공식 홈페이지에서만 정품을 만나보실 수 있습니다.'
                          : 'HANJUNGSUN does NOT operate any overseas stores—including locations using our name in Shanghai, China. Authentic products are sold exclusively at our 8 domestic direct locations and this official site.'}
                      </p>
                      <button
                        type="button"
                        onClick={() => navigateToView('coldchain')}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E1E1E] underline underline-offset-4 hover:text-[#C83E3B] cursor-pointer"
                      >
                        <span>{isKr ? '직영 8개 매장 전체 보기' : 'View All 8 Official Domestic Stores'}</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* One-Click Curated Gift Sets */}
              <div className="pt-10 border-t border-[#1E1E1E]/10">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                  <div>
                    <p className="text-xs font-medium text-[#4A6B53] mb-1.5">
                      {isKr ? '한지 파우치 & 전통 보자기 큐레이션' : 'Hanji Pouch & Bojagi Curated Editions'}
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E1E1E]">
                      {isKr ? '가장 많이 찾는 시그니처 선물 세트' : 'Curated Gift Sets (One-Click Order)'}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigateToView('catalog')}
                    className="text-xs font-semibold text-[#1E1E1E] hover:text-[#C83E3B] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>{isKr ? '단품 6종 및 단면 비율 전체 보기' : 'Explore Individual Flavors & Ratios'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {GIFT_SETS.map((gift) => (
                    <div
                      key={gift.id}
                      className="bg-white border border-[#1E1E1E]/10 rounded-xl overflow-hidden flex flex-col justify-between"
                    >
                      <div className="aspect-[16/10] bg-[#EFECE6] overflow-hidden">
                        <ImageWithFallback
                          src={gift.image}
                          alt={isKr ? gift.nameKr : gift.nameEn}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <p className="text-xs text-[#5C5C5C] mb-1">
                            {isKr ? gift.subtitleKr : gift.subtitleEn}
                          </p>
                          <div className="flex items-baseline justify-between gap-2 mb-2">
                            <h4 className="text-base font-semibold text-[#1E1E1E]">
                              {isKr ? gift.nameKr : gift.nameEn}
                            </h4>
                            <span className="font-mono-num text-sm font-semibold text-[#1E1E1E] shrink-0">
                              {formatKRW(gift.price, lang)}
                            </span>
                          </div>
                          <p className="text-xs text-[#5C5C5C] leading-relaxed mb-4">
                            {isKr ? gift.contentsKr : gift.contentsEn}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            addToCart({
                              id: gift.id,
                              nameEn: gift.nameEn,
                              nameKr: gift.nameKr,
                              price: gift.price,
                              fulfillment: gift.channel,
                              image: gift.image,
                            })
                          }
                          className="w-full py-2.5 px-4 bg-[#FAF8F5] border border-[#1E1E1E]/20 text-[#1E1E1E] text-xs font-semibold rounded-md hover:bg-[#1E1E1E] hover:text-white transition-colors cursor-pointer"
                        >
                          {isKr ? `${gift.nameKr} 담기` : `Add ${gift.nameEn}`}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {/* ============================================================
            VIEW 2: INTERACTIVE RECIPE CATALOG & 3D CROSS-SECTION VIEWER
           ============================================================ */}
        {activeView === 'catalog' && (
          <section className="py-10 sm:py-14 max-w-[1320px] mx-auto px-4 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 pb-6 border-b border-[#1E1E1E]/10">
              <div>
                <p className="text-xs font-medium text-[#C83E3B] mb-2">
                  {isKr ? '시그니처 메뉴 & 3D 단면 황금비율 도감' : 'Signature Lineup & Cross-Section Ratio Viewer'}
                </p>
                <h1
                  className="font-display text-3xl sm:text-4xl font-semibold text-[#1E1E1E]"
                  style={{ textWrap: 'balance' }}
                >
                  {isKr
                    ? '3mm 찹쌀피 속 통생과일의 단면 비율을 직접 확인하세요'
                    : 'Inspect the Golden Ratio Inside Every 3mm Rice Dough Layer'}
                </h1>
              </div>

              {/* Interactive Channel Filter Tabs */}
              <div
                role="tablist"
                aria-label={isKr ? '판매 채널 필터' : 'Channel Filter'}
                className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EFECE6] rounded-lg self-start md:self-auto"
              >
                {(
                  [
                    { id: 'all', labelEn: 'All (6)', labelKr: '전체 (6)' },
                    { id: 'delivery', labelEn: 'Nationwide Delivery Available', labelKr: '전국 배송 가능' },
                    { id: 'pickup', labelEn: 'Store Pickup Only', labelKr: '매장 픽업 전용' },
                    { id: 'seoul_station', labelEn: 'Seoul Station Exclusive', labelKr: '서울역 단독' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeFilter === tab.id}
                    onClick={() => {
                      setActiveFilter(tab.id);
                      const matching =
                        tab.id === 'all'
                          ? MENU_ITEMS
                          : MENU_ITEMS.filter((m) => m.channel === tab.id);
                      if (matching.length > 0 && !matching.some((m) => m.id === selectedMenuId)) {
                        setSelectedMenuId(matching[0].id);
                      }
                    }}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeFilter === tab.id
                        ? 'bg-white text-[#1E1E1E] shadow-xs'
                        : 'text-[#5C5C5C] hover:text-[#1E1E1E]'
                    }`}
                  >
                    {isKr ? tab.labelKr : tab.labelEn}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: Product Lineup Grid */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {filteredMenu.map((item) => {
                  const isActive = activeMenu.id === item.id;
                  return (
                    <article
                      key={item.id}
                      onClick={() => setSelectedMenuId(item.id)}
                      className={`group bg-white rounded-xl overflow-hidden border transition-all duration-150 cursor-pointer flex flex-col ${
                        isActive
                          ? 'border-[#1E1E1E] ring-1 ring-[#1E1E1E]'
                          : 'border-[#1E1E1E]/10 hover:-translate-y-0.5 hover:border-[#1E1E1E]/30'
                      }`}
                    >
                      <div className="aspect-[4/3] bg-[#EFECE6] overflow-hidden">
                        <ImageWithFallback
                          src={item.image}
                          alt={isKr ? item.nameKr : item.nameEn}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <p className="text-xs text-[#5C5C5C] mb-1.5">
                            <span>{getChannelLabel(item.channel)}</span>
                            <span aria-hidden="true"> · </span>
                            <span>{item.tag}</span>
                          </p>
                          <div className="flex items-baseline justify-between gap-2 mb-2">
                            <h2 className="text-base font-semibold text-[#1E1E1E]">
                              {isKr ? item.nameKr : item.nameEn}
                            </h2>
                            <span className="font-mono-num text-[15px] font-semibold text-[#1E1E1E] shrink-0">
                              {formatKRW(item.price, lang)}
                            </span>
                          </div>
                          <p className="text-xs text-[#5C5C5C] mb-3 font-mono-num">
                            {item.layers[0].percent}% {isKr ? item.layers[0].labelKr : item.layers[0].labelEn} :{' '}
                            {item.layers[1].percent}% {isKr ? item.layers[1].labelKr : item.layers[1].labelEn} :{' '}
                            {item.layers[2].percent}% {isKr ? item.layers[2].labelKr : item.layers[2].labelEn}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-[#1E1E1E]/8 flex items-center justify-between gap-2">
                          <span className="text-[11px] text-[#5C5C5C] truncate">
                            {isKr ? `알레르기: ${item.allergensKr}` : `Allergens: ${item.allergensEn}`}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              addToCart({
                                id: item.id,
                                nameEn: item.nameEn,
                                nameKr: item.nameKr,
                                price: item.price,
                                fulfillment: item.channel === 'delivery' ? 'delivery' : 'pickup',
                                image: item.image,
                              });
                            }}
                            className="px-3 py-1.5 text-xs font-medium bg-[#FAF8F5] border border-[#1E1E1E]/15 rounded-md hover:bg-[#1E1E1E] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            {isKr ? '+ 담기' : '+ Add'}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Right: Sticky 3D-Style Cross-Section Ratio Visualizer */}
              <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-white border border-[#1E1E1E]/12 rounded-xl p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div>
                    <p className="text-xs text-[#5C5C5C] mb-1">
                      {isKr ? '선택된 메뉴 단면 분석' : 'Active Cross-Section Analysis'} · {activeMenu.tag}
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-[#1E1E1E]">
                      {isKr ? activeMenu.nameKr : activeMenu.nameEn}
                    </h3>
                  </div>
                  <span className="font-mono-num text-lg font-semibold text-[#1E1E1E] shrink-0">
                    {formatKRW(activeMenu.price, lang)}
                  </span>
                </div>

                {/* 3D-Style Layered Cross-Section Graphic */}
                <div className="bg-[#FAF8F5] rounded-xl p-5 mb-6 border border-[#1E1E1E]/8">
                  <div className="flex items-center justify-between text-xs text-[#5C5C5C] mb-3">
                    <span>
                      {isKr ? '3D 입체 단면 비율 도식' : '3D Layered Cross-Section Graphic'}
                    </span>
                    <span className="font-mono-num">
                      {isKr ? `찹쌀피 두께 ${activeMenu.doughThickness}` : `Rice Dough ${activeMenu.doughThickness}`}
                    </span>
                  </div>

                  {(() => {
                    const [dough, paste, core] = activeMenu.layers;
                    const outerR = 92;
                    const pasteShare = (paste.percent + core.percent) / 100;
                    const coreShare = core.percent / 100;
                    const pasteR = Math.round(outerR * Math.sqrt(pasteShare));
                    const coreR = Math.round(outerR * Math.sqrt(coreShare));

                    return (
                      <div className="flex flex-col sm:flex-row items-center gap-6">
                        <svg
                          viewBox="0 0 240 210"
                          className="w-48 h-42 shrink-0"
                          aria-label={`${activeMenu.nameEn} cross section`}
                        >
                          <defs>
                            <radialGradient id="mochiShade" cx="38%" cy="32%" r="70%">
                              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
                              <stop offset="70%" stopColor="#000000" stopOpacity="0.04" />
                              <stop offset="100%" stopColor="#000000" stopOpacity="0.16" />
                            </radialGradient>
                            <filter id="softDrop" x="-10%" y="-10%" width="120%" height="125%">
                              <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#1E1E1E" floodOpacity="0.12" />
                            </filter>
                          </defs>

                          <ellipse cx="120" cy="188" rx="88" ry="12" fill="#1E1E1E" fillOpacity="0.08" />

                          <g filter="url(#softDrop)">
                            <circle
                              cx="120"
                              cy="104"
                              r={outerR}
                              fill={dough.color}
                              stroke="#1E1E1E"
                              strokeOpacity="0.14"
                              strokeWidth="1.5"
                            />
                            <circle cx="120" cy="104" r={outerR} fill="url(#mochiShade)" />
                          </g>

                          <circle
                            cx="120"
                            cy="106"
                            r={pasteR}
                            fill={paste.color}
                            stroke="#FFFFFF"
                            strokeOpacity="0.3"
                            strokeWidth="1"
                          />

                          <circle cx="120" cy="108" r={coreR} fill={core.color} />
                          <circle cx="120" cy="108" r={coreR} fill="url(#mochiShade)" />

                          <line x1="120" y1="108" x2="218" y2="108" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="1" />
                          <circle cx="120" cy="108" r="2.5" fill="#FFFFFF" />
                        </svg>

                        <div className="flex-1 w-full space-y-2.5">
                          {activeMenu.layers.map((layer, idx) => (
                            <div key={idx} className="flex items-center justify-between text-xs">
                              <div className="flex items-center gap-2">
                                <span
                                  className="w-3 h-3 rounded-xs border border-[#1E1E1E]/15 shrink-0"
                                  style={{ backgroundColor: layer.color }}
                                />
                                <span className="text-[#1E1E1E] font-medium">
                                  {isKr ? layer.labelKr : layer.labelEn}
                                </span>
                              </div>
                              <span className="font-mono-num font-semibold text-[#1E1E1E]">
                                {layer.percent}%
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })()}
                </div>

                {/* Golden Ratio Stacked Progress Bar */}
                <div className="mb-6">
                  <div className="flex items-center justify-between text-xs font-medium text-[#1E1E1E] mb-2">
                    <span>
                      {isKr ? '황금 배합 비율 바' : 'Cross-Section Golden Ratio Bar'}
                    </span>
                    <span className="font-mono-num text-[#5C5C5C]">100%</span>
                  </div>
                  <div className="h-8 w-full rounded-md overflow-hidden flex border border-[#1E1E1E]/10">
                    {activeMenu.layers.map((layer, idx) => (
                      <div
                        key={idx}
                        style={{
                          width: `${layer.percent}%`,
                          backgroundColor: layer.color,
                          color: layer.textColor ?? '#1E1E1E',
                        }}
                        className="h-full flex items-center justify-center text-[11px] font-mono-num font-semibold transition-all duration-300"
                        title={`${isKr ? layer.labelKr : layer.labelEn}: ${layer.percent}%`}
                      >
                        {layer.percent}%
                      </div>
                    ))}
                  </div>
                </div>

                <p className="text-sm text-[#5C5C5C] leading-relaxed mb-5">
                  {isKr ? activeMenu.descriptionKr : activeMenu.descriptionEn}
                </p>

                <div className="space-y-2.5 py-4 border-y border-[#1E1E1E]/10 text-xs mb-6">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[#5C5C5C] flex items-center gap-1.5">
                      <Coffee className="w-3.5 h-3.5 text-[#4A6B53]" />
                      {isKr ? '추천 페어링 음료' : 'Recommended Beverage Pairing'}
                    </span>
                    <span className="font-medium text-[#1E1E1E] text-right">
                      {isKr ? activeMenu.pairingKr : activeMenu.pairingEn}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[#5C5C5C]">
                      {isKr ? '알레르기 유발 물질' : 'Allergens'}
                    </span>
                    <span className="font-medium text-[#1E1E1E]">
                      {isKr ? activeMenu.allergensKr : activeMenu.allergensEn}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[#5C5C5C]">
                      {isKr ? '구매 채널' : 'Fulfillment Channel'}
                    </span>
                    <span className="font-medium text-[#C83E3B]">
                      {getChannelLabel(activeMenu.channel)}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      addToCart({
                        id: activeMenu.id,
                        nameEn: activeMenu.nameEn,
                        nameKr: activeMenu.nameKr,
                        price: activeMenu.price,
                        fulfillment: activeMenu.channel === 'delivery' ? 'delivery' : 'pickup',
                        image: activeMenu.image,
                      })
                    }
                    className="flex-1 py-3 px-4 bg-[#1E1E1E] text-white text-sm font-semibold rounded-md hover:bg-[#333333] transition-colors cursor-pointer"
                  >
                    {isKr ? '장바구니에 담기' : 'Add Piece to Bag'}
                  </button>
                  {activeMenu.channel !== 'delivery' && (
                    <button
                      type="button"
                      onClick={() =>
                        navigateToView('pickup', {
                          storeId: activeMenu.channel === 'seoul_station' ? 'seoul-station' : undefined,
                        })
                      }
                      className="py-3 px-4 bg-[#FAF8F5] border border-[#1E1E1E]/20 text-[#1E1E1E] text-sm font-medium rounded-md hover:border-[#1E1E1E] transition-colors cursor-pointer"
                    >
                      {isKr ? '픽업 예약' : 'Book Pickup'}
                    </button>
                  )}
                </div>
              </aside>
            </div>

            {/* One-Click Curated Gift Sets inside Catalog as well */}
            <div className="mt-14 pt-12 border-t border-[#1E1E1E]/10">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                <div>
                  <p className="text-xs font-medium text-[#4A6B53] mb-1.5">
                    {isKr ? '한지 파우치 & 전통 보자기 큐레이션' : 'Hanji Pouch & Bojagi Curated Editions'}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E1E1E]">
                    {isKr ? '원클릭 시그니처 선물 세트' : 'One-Click Curated Gift Sets'}
                  </h3>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {GIFT_SETS.map((gift) => (
                  <div
                    key={gift.id}
                    className="bg-white border border-[#1E1E1E]/10 rounded-xl overflow-hidden flex flex-col justify-between"
                  >
                    <div className="aspect-[16/10] bg-[#EFECE6] overflow-hidden">
                      <ImageWithFallback
                        src={gift.image}
                        alt={isKr ? gift.nameKr : gift.nameEn}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-xs text-[#5C5C5C] mb-1">
                          {isKr ? gift.subtitleKr : gift.subtitleEn}
                        </p>
                        <div className="flex items-baseline justify-between gap-2 mb-2">
                          <h4 className="text-base font-semibold text-[#1E1E1E]">
                            {isKr ? gift.nameKr : gift.nameEn}
                          </h4>
                          <span className="font-mono-num text-sm font-semibold text-[#1E1E1E] shrink-0">
                            {formatKRW(gift.price, lang)}
                          </span>
                        </div>
                        <p className="text-xs text-[#5C5C5C] leading-relaxed mb-4">
                          {isKr ? gift.contentsKr : gift.contentsEn}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          addToCart({
                            id: gift.id,
                            nameEn: gift.nameEn,
                            nameKr: gift.nameKr,
                            price: gift.price,
                            fulfillment: gift.channel,
                            image: gift.image,
                          })
                        }
                        className="w-full py-2.5 px-4 bg-[#FAF8F5] border border-[#1E1E1E]/20 text-[#1E1E1E] text-xs font-semibold rounded-md hover:bg-[#1E1E1E] hover:text-white transition-colors cursor-pointer"
                      >
                        {isKr ? `${gift.nameKr} 담기` : `Add ${gift.nameEn}`}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ============================================================
            VIEW 3: COLD-CHAIN 4-STEP SCIENCE & 8 OFFICIAL STORES
           ============================================================ */}
        {activeView === 'coldchain' && (
          <>
            <section className="bg-white border-b border-[#1E1E1E]/10 py-10 sm:py-16">
              <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
                <div className="max-w-3xl mb-10">
                  <p className="text-xs font-medium text-[#4A6B53] mb-2">
                    {isKr ? '위생 품질 보증 및 -40°C 콜드체인 공정' : 'Hygiene Assurance & -40°C Cold-Chain Science'}
                  </p>
                  <h1
                    className="font-display text-3xl sm:text-4xl font-semibold text-[#1E1E1E] leading-snug mb-4"
                    style={{ textWrap: 'balance' }}
                  >
                    {isKr
                      ? '당일 생산과 전국 배송이 만나는 과학: 직영 공방 4단계 콜드체인'
                      : 'The Science Where Same-Day Production Meets Nationwide Delivery: Direct Workshop 4-Step Cold Chain'}
                  </h1>
                  <p className="text-sm sm:text-base text-[#5C5C5C] leading-relaxed">
                    {isKr
                      ? '외주 위탁 생산 없이 본사 직영 위생 공방에서 당일 새벽 빚은 떡을 -40°C 초저온 급속 냉동하여 생과일 세포막 손상 없이 3mm 찹쌀피의 쫄깃함을 그대로 지켜냅니다.'
                      : 'By freezing morning-rolled pieces at -40°C within four hours of production inside our 100% HQ-managed workshop, ice crystals never rupture delicate fruit cell walls—preserving fresh juice and chewy 3mm dough upon thawing.'}
                  </p>
                </div>

                {/* 4-Step Chronological Timeline */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                  {[
                    {
                      step: 'STEP 1',
                      time: '04:00 AM',
                      titleEn: 'Same-Day Handcrafting',
                      titleKr: '당일 새벽 수제 제조',
                      descEn:
                        'Same-day handcrafting using 100% domestic ingredients at our directly-managed sanitary workshop.',
                      descKr:
                        '본사 직영 위생 공방에서 100% 국내산 재료만을 사용해 당일 전량 수작업으로 빚어냅니다.',
                      Icon: Sparkles,
                    },
                    {
                      step: 'STEP 2',
                      time: '08:00 AM',
                      titleEn: '-40°C Flash Freezing',
                      titleKr: '-40°C 초저온 급속 냉동',
                      descEn:
                        '-40°C ultra-low temperature flash freezing prevents cell membrane damage to preserve fresh fruit juice and 3mm dough chewiness upon thawing.',
                      descKr:
                        '-40°C 초저온 급속 동결로 과일 세포막 손상을 방지해, 해동 후에도 생과즙과 3mm 찹쌀피의 쫄깃함을 유지합니다.',
                      Icon: ThermometerSnowflake,
                    },
                    {
                      step: 'STEP 3',
                      time: '11:00 AM',
                      titleEn: 'Insulated Hygienic Seal',
                      titleKr: '정밀 보냉 밀봉 포장',
                      descEn:
                        'Precision insulated box and eco-friendly ice pack packaging, hygienically sealed with thawing guide.',
                      descKr:
                        '정밀 보냉 박스 및 친환경 아이스팩으로 위생 밀봉 포장하며 최적 해동 가이드 카드를 동봉합니다.',
                      Icon: ShieldCheck,
                    },
                    {
                      step: 'STEP 4',
                      time: '02:00 PM',
                      titleEn: 'Cold-Chain Dispatch',
                      titleKr: '전용 냉동 차량 출고',
                      descEn:
                        'Dedicated cold-chain vehicle dispatch for next-morning doorstep delivery nationwide.',
                      descKr:
                        '전용 콜드체인 냉동 차량으로 일괄 출고되어 다음 날 아침 문 앞까지 신선하게 도착합니다.',
                      Icon: Truck,
                    },
                  ].map((item) => (
                    <div
                      key={item.step}
                      className="bg-[#FAF8F5] border border-[#1E1E1E]/10 rounded-xl p-6 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-[#1E1E1E]/10">
                          <span className="font-mono-num text-xs font-semibold text-[#4A6B53]">
                            {item.step} · {item.time}
                          </span>
                          <item.Icon className="w-4 h-4 text-[#1E1E1E]" />
                        </div>
                        <h2 className="text-base font-semibold text-[#1E1E1E] mb-2">
                          {isKr ? item.titleKr : item.titleEn}
                        </h2>
                        <p className="text-xs sm:text-sm text-[#5C5C5C] leading-relaxed">
                          {isKr ? item.descKr : item.descEn}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Hygiene Promise Banner + Interactive Thawing Guide */}
                <div className="bg-[#FAF8F5] border border-[#1E1E1E]/15 rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                  <div className="space-y-2 max-w-2xl">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#4A6B53]">
                      <ShieldCheck className="w-4 h-4" />
                      <span>
                        {isKr
                          ? '100% 본사 직영 위생 관리 시스템 (OEM 외주 생산 없음) & 해동 가이드 동봉'
                          : '100% HQ Direct Hygiene Management System (No Third-Party Outsourcing) & Thawing Guide Included'}
                      </span>
                    </div>
                    <p className="text-sm text-[#1E1E1E] font-medium">
                      {thawMode === 'room'
                        ? isKr
                          ? '실온 해동 권장 (20~30분): 찹쌀피의 쫄깃함이 살아나고 속 필링은 젤라또처럼 시원한 최적의 식감'
                          : 'Room-Temp Thaw (20–30 min): Restores chewy 3mm rice dough while keeping yogurt & fruit centers delightfully chilled.'
                        : isKr
                        ? '냉장 해동 권장 (40~50분): 과즙이 풍부하게 살아나며 갓 빚은 듯한 부드러운 식감을 원하실 때 추천합니다'
                        : 'Refrigerator Thaw (40–50 min): Gentle thaw for full soft-serve creaminess and maximum fruit juiciness.'}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 p-1 bg-[#EFECE6] rounded-lg shrink-0">
                    <button
                      type="button"
                      onClick={() => setThawMode('room')}
                      className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                        thawMode === 'room'
                          ? 'bg-white text-[#1E1E1E] shadow-xs'
                          : 'text-[#5C5C5C] hover:text-[#1E1E1E]'
                      }`}
                    >
                      {isKr ? '실온 해동 (20분)' : 'Room Temp (20m)'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setThawMode('fridge')}
                      className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                        thawMode === 'fridge'
                          ? 'bg-white text-[#1E1E1E] shadow-xs'
                          : 'text-[#5C5C5C] hover:text-[#1E1E1E]'
                      }`}
                    >
                      {isKr ? '냉장 해동 (40분)' : 'Fridge Thaw (40m)'}
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Official 8 Direct Stores Directory + Overseas Counterfeit Notice */}
            <section className="max-w-[1320px] mx-auto px-4 sm:px-8 py-14">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                <div>
                  <p className="text-xs font-medium text-[#C83E3B] mb-1.5">
                    {isKr ? '공식 정품 판매 직영점 안내' : 'Official Domestic Direct Stores Registry'}
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E1E1E]">
                    {isKr ? '국내 직영 오프라인 매장 (8개 지점)' : '8 Official Domestic Direct Locations'}
                  </h2>
                </div>
                <span className="text-xs text-[#5C5C5C]">
                  {isKr ? '지점 카드를 누르면 해당 매장 픽업 예약으로 이동합니다' : 'Select any store card to jump straight to its pickup booking'}
                </span>
              </div>

              <div className="p-4 rounded-xl bg-white border border-[#C83E3B]/25 mb-8 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-[#C83E3B] shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm text-[#5C5C5C] leading-relaxed">
                  <strong className="text-[#C83E3B] font-semibold">
                    {isKr
                      ? '중국 상하이 등 해외 모조 매장 주의: '
                      : 'Beware of Overseas Counterfeits (Including Shanghai, China): '}
                  </strong>
                  {isKr
                    ? '한정선은 해외 지점을 일절 운영하지 않으며, 아래 국내 직영 8개 매장 및 본 공식 홈페이지에서만 정품을 판매합니다.'
                    : 'HANJUNGSUN operates zero overseas branches. Only the 8 domestic locations below and this official website carry authentic HANJUNGSUN products.'}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {DIRECT_STORES.map((store, idx) => (
                  <button
                    key={store.id}
                    type="button"
                    onClick={() => navigateToView('pickup', { storeId: store.id })}
                    className="text-left p-5 rounded-xl bg-white border border-[#1E1E1E]/10 hover:border-[#1E1E1E] transition-colors flex flex-col justify-between cursor-pointer group"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="font-mono-num text-xs font-semibold text-[#4A6B53]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <ChevronRight className="w-4 h-4 text-[#5C5C5C] group-hover:text-[#1E1E1E]" />
                      </div>
                      <h3 className="text-base font-semibold text-[#1E1E1E] mb-1">
                        {isKr ? store.nameKr : store.nameEn}
                      </h3>
                      <p className="text-xs text-[#5C5C5C] mb-2">
                        {isKr ? store.districtKr : store.districtEn}
                      </p>
                      <p className="font-mono-num text-xs text-[#1E1E1E] mb-3">{store.hours}</p>
                    </div>
                    <p className="text-xs text-[#4A6B53] pt-3 border-t border-[#1E1E1E]/8">
                      {isKr ? store.noteKr : store.noteEn}
                    </p>
                  </button>
                ))}
              </div>
            </section>
          </>
        )}

        {/* ============================================================
            VIEW 4: STORE TIMESLOT PRE-RESERVATION
           ============================================================ */}
        {activeView === 'pickup' && (
          <section className="py-10 sm:py-14 max-w-[1320px] mx-auto px-4 sm:px-8">
            <div className="max-w-2xl mb-8 pb-6 border-b border-[#1E1E1E]/10">
              <p className="text-xs font-medium text-[#C83E3B] mb-2">
                {isKr ? '웨이팅 없는 매장 픽업 사전 예약' : 'Store Timeslot Pre-Reservation'}
              </p>
              <h1
                className="font-display text-3xl sm:text-4xl font-semibold text-[#1E1E1E] leading-snug mb-3"
                style={{ textWrap: 'balance' }}
              >
                {isKr
                  ? '오픈 2시간 완판의 기다림 없이, 지정 시간대에 바로 수령하세요'
                  : 'Reserve Your Exact Pickup Timeslot Across All 8 Direct Stores'}
              </h1>
              <p className="text-sm sm:text-base text-[#5C5C5C]">
                {isKr
                  ? '생딸기·통귤·샤인머스캣 찹쌀떡은 당일 생과일 신선도 유지를 위해 지정 매장 픽업으로만 제공됩니다.'
                  : 'Fresh strawberry, whole mandarin, and Shine Muscat batches are reserved exclusively for direct store pickup to preserve peak orchard crispness.'}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Reservation Configurator */}
              <form
                onSubmit={handleReservationSubmit}
                className="lg:col-span-7 bg-white border border-[#1E1E1E]/12 rounded-xl p-6 sm:p-8 space-y-6"
              >
                <div>
                  <label
                    htmlFor="store-select"
                    className="block text-xs font-semibold text-[#1E1E1E] mb-2"
                  >
                    {isKr ? '1. 수령 매장 선택 (공식 직영 8개점)' : '1. Select Official Direct Store (8 Locations)'}
                  </label>
                  <select
                    id="store-select"
                    value={selectedStoreId}
                    onChange={(e) => {
                      setSelectedStoreId(e.target.value);
                      setReservationReceipt(null);
                    }}
                    className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#1E1E1E]/20 rounded-md text-sm font-medium text-[#1E1E1E] focus:outline-none focus:border-[#1E1E1E]"
                  >
                    {DIRECT_STORES.map((store) => (
                      <option key={store.id} value={store.id}>
                        {isKr ? `${store.nameKr} (${store.hours})` : `${store.nameEn} (${store.hours})`}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1E1E1E] mb-2">
                    {isKr ? '2. 픽업 날짜 선택' : '2. Select Pickup Date'}
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {upcomingDates.map((d) => (
                      <button
                        key={d.iso}
                        type="button"
                        onClick={() => {
                          setSelectedDate(d.iso);
                          setReservationReceipt(null);
                        }}
                        className={`px-3 py-2.5 text-xs font-medium rounded-md border transition-colors text-left font-mono-num cursor-pointer ${
                          selectedDate === d.iso
                            ? 'bg-[#1E1E1E] text-white border-[#1E1E1E]'
                            : 'bg-[#FAF8F5] text-[#1E1E1E] border-[#1E1E1E]/15 hover:border-[#1E1E1E]/40'
                        }`}
                      >
                        {isKr ? d.labelKr : d.labelEn}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1E1E1E] mb-2">
                    {isKr ? '3. 픽업 타임슬롯 & 실시간 잔여 수량' : '3. Select Timeslot & Live Remaining Stock'}
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {TIMESLOTS.map((slot) => {
                      const key = `${selectedStoreId}_${selectedDate}_${slot}`;
                      const remaining = slotInventory[key] ?? 0;
                      const isSoldOut = remaining === 0;
                      const isSelected = selectedSlot === slot;

                      return (
                        <button
                          key={slot}
                          type="button"
                          disabled={isSoldOut}
                          onClick={() => {
                            setSelectedSlot(slot);
                            setReservationReceipt(null);
                          }}
                          className={`p-3 rounded-lg border text-left transition-colors ${
                            isSoldOut
                              ? 'bg-[#FAF8F5] border-[#1E1E1E]/10 text-[#5C5C5C]/60 cursor-not-allowed'
                              : isSelected
                              ? 'bg-[#C83E3B]/8 border-[#C83E3B] text-[#1E1E1E] cursor-pointer'
                              : 'bg-white border-[#1E1E1E]/15 hover:border-[#1E1E1E]/45 cursor-pointer'
                          }`}
                        >
                          <div className="font-mono-num text-sm font-semibold mb-1 flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5" />
                            <span>{slot}</span>
                          </div>
                          <div
                            className={`font-mono-num text-xs ${
                              isSoldOut ? 'text-[#C83E3B]' : 'text-[#4A6B53]'
                            }`}
                          >
                            {isSoldOut
                              ? isKr
                                ? '마감 (Sold Out)'
                                : 'Sold Out'
                              : isKr
                              ? `${remaining}세트 남음`
                              : `${remaining} sets left`}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div>
                    <label className="block text-xs font-semibold text-[#1E1E1E] mb-1.5">
                      {isKr ? '예약 세트 수량 (4구/6구)' : 'Box Quantity'}
                    </label>
                    <div className="flex items-center border border-[#1E1E1E]/20 rounded-md bg-[#FAF8F5]">
                      <button
                        type="button"
                        onClick={() => setPickupBoxes((b) => Math.max(1, b - 1))}
                        className="p-2.5 text-[#1E1E1E] hover:bg-white cursor-pointer"
                        aria-label="Decrease boxes"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="flex-1 text-center font-mono-num text-sm font-semibold">
                        {pickupBoxes}
                      </span>
                      <button
                        type="button"
                        onClick={() => setPickupBoxes((b) => Math.min(10, b + 1))}
                        className="p-2.5 text-[#1E1E1E] hover:bg-white cursor-pointer"
                        aria-label="Increase boxes"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="pickup-name"
                      className="block text-xs font-semibold text-[#1E1E1E] mb-1.5"
                    >
                      {isKr ? '수령인 성함' : 'Pickup Name'}
                    </label>
                    <input
                      id="pickup-name"
                      type="text"
                      required
                      value={pickupCustomerName}
                      onChange={(e) => setPickupCustomerName(e.target.value)}
                      placeholder={isKr ? '예: 김지현' : 'e.g. Jihyun Kim'}
                      className="w-full px-3 py-2.5 text-sm bg-[#FAF8F5] border border-[#1E1E1E]/20 rounded-md focus:outline-none focus:border-[#1E1E1E]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="pickup-phone"
                      className="block text-xs font-semibold text-[#1E1E1E] mb-1.5"
                    >
                      {isKr ? '연락처' : 'Mobile / Contact'}
                    </label>
                    <input
                      id="pickup-phone"
                      type="tel"
                      required
                      value={pickupCustomerPhone}
                      onChange={(e) => setPickupCustomerPhone(e.target.value)}
                      placeholder="010-0000-0000"
                      className="w-full px-3 py-2.5 text-sm bg-[#FAF8F5] border border-[#1E1E1E]/20 rounded-md focus:outline-none focus:border-[#1E1E1E]"
                    />
                  </div>
                </div>

                {(() => {
                  const currentAvail =
                    slotInventory[`${selectedStoreId}_${selectedDate}_${selectedSlot}`] ?? 0;
                  const canBook = currentAvail >= pickupBoxes;
                  return (
                    <button
                      type="submit"
                      disabled={!canBook}
                      className={`w-full py-3.5 px-6 rounded-md text-sm font-semibold transition-colors ${
                        canBook
                          ? 'bg-[#C83E3B] text-white hover:bg-[#B23431] cursor-pointer'
                          : 'bg-[#EFECE6] text-[#5C5C5C] cursor-not-allowed'
                      }`}
                    >
                      {canBook
                        ? isKr
                          ? `${selectedSlot} 픽업 원클릭 확정하기`
                          : `Confirm ${selectedSlot} Pickup Reservation`
                        : isKr
                        ? '선택하신 타임슬롯 재고가 부족합니다'
                        : 'Insufficient stock in selected timeslot'}
                    </button>
                  );
                })()}
              </form>

              {/* Right: Store Summary / Instant Reservation Confirmation Voucher */}
              <div className="lg:col-span-5 bg-white border border-[#1E1E1E]/12 rounded-xl p-6 sm:p-8">
                {reservationReceipt ? (
                  <div className="space-y-5">
                    <div className="flex items-center gap-2 text-[#4A6B53] text-sm font-semibold">
                      <Check className="w-5 h-5" />
                      <span>
                        {isKr ? '매장 픽업 예약이 확정되었습니다' : 'Store Pickup Reservation Confirmed'}
                      </span>
                    </div>

                    <div className="p-5 bg-[#FAF8F5] rounded-lg border border-[#1E1E1E]/10 space-y-3">
                      <div className="flex items-center justify-between border-b border-[#1E1E1E]/10 pb-3">
                        <span className="text-xs text-[#5C5C5C]">
                          {isKr ? '예약 확인 번호' : 'Voucher Code'}
                        </span>
                        <span className="font-mono-num text-sm font-semibold text-[#1E1E1E]">
                          {reservationReceipt.code}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-[#5C5C5C]">{isKr ? '수령 지점' : 'Branch'}</span>
                        <span className="font-medium text-[#1E1E1E]">
                          {isKr ? reservationReceipt.storeNameKr : reservationReceipt.storeNameEn}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-[#5C5C5C]">{isKr ? '방문 일시' : 'Date & Slot'}</span>
                        <span className="font-mono-num font-medium text-[#1E1E1E]">
                          {reservationReceipt.date} · {reservationReceipt.slot}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-[#5C5C5C]">{isKr ? '예약 수량' : 'Reserved Boxes'}</span>
                        <span className="font-mono-num font-medium text-[#1E1E1E]">
                          {reservationReceipt.boxes} {isKr ? '세트' : 'boxes'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-[#5C5C5C]">{isKr ? '수령인' : 'Guest'}</span>
                        <span className="font-medium text-[#1E1E1E]">
                          {reservationReceipt.customerName}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-[#5C5C5C] leading-relaxed">
                      {isKr
                        ? '매장 내 픽업 전용 데스크에서 위 예약 번호를 제시하시면 대기 줄 없이 바로 수령하실 수 있습니다.'
                        : 'Present this voucher code at the Priority Pickup Desk to skip the regular waiting queue.'}
                    </p>

                    <button
                      type="button"
                      onClick={() => setReservationReceipt(null)}
                      className="w-full py-2.5 text-xs font-medium border border-[#1E1E1E]/20 rounded-md hover:border-[#1E1E1E] transition-colors cursor-pointer"
                    >
                      {isKr ? '추가 예약 진행하기' : 'Book Another Timeslot'}
                    </button>
                  </div>
                ) : (
                  (() => {
                    const store =
                      DIRECT_STORES.find((s) => s.id === selectedStoreId) ?? DIRECT_STORES[0];
                    const remaining =
                      slotInventory[`${selectedStoreId}_${selectedDate}_${selectedSlot}`] ?? 0;
                    return (
                      <div className="space-y-5">
                        <div className="flex items-start gap-3">
                          <Store className="w-5 h-5 text-[#4A6B53] shrink-0 mt-0.5" />
                          <div>
                            <p className="text-xs text-[#5C5C5C] mb-0.5">
                              {isKr ? '선택한 직영 지점 정보' : 'Selected Official Direct Branch'}
                            </p>
                            <h2 className="text-lg font-semibold text-[#1E1E1E]">
                              {isKr ? store.nameKr : store.nameEn}
                            </h2>
                          </div>
                        </div>

                        <div className="p-4 bg-[#FAF8F5] rounded-lg space-y-2 text-xs">
                          <div className="flex items-center gap-2 text-[#5C5C5C]">
                            <MapPin className="w-3.5 h-3.5 shrink-0" />
                            <span>{isKr ? store.districtKr : store.districtEn}</span>
                          </div>
                          <div className="flex items-center gap-2 text-[#5C5C5C]">
                            <Clock className="w-3.5 h-3.5 shrink-0" />
                            <span className="font-mono-num">
                              {isKr ? `영업시간 ${store.hours}` : `Hours: ${store.hours}`}
                            </span>
                          </div>
                          <p className="text-[#4A6B53] pt-1 font-medium">
                            {isKr ? store.noteKr : store.noteEn}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-[#1E1E1E]/10 space-y-2 text-sm">
                          <div className="flex items-center justify-between">
                            <span className="text-[#5C5C5C]">
                              {isKr ? '선택 일정' : 'Selected Slot'}
                            </span>
                            <span className="font-mono-num font-medium">
                              {selectedDate} · {selectedSlot}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-[#5C5C5C]">
                              {isKr ? '예약 가능 잔여 수량' : 'Slot Availability'}
                            </span>
                            <span className="font-mono-num font-semibold text-[#4A6B53]">
                              {remaining} {isKr ? '세트' : 'sets'}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })()
                )}
              </div>
            </div>
          </section>
        )}

        {/* ============================================================
            VIEW 5: B2B CORPORATE & GROUP BULK ORDER CALCULATOR
           ============================================================ */}
        {activeView === 'b2b' && (
          <section className="py-10 sm:py-14 max-w-[1320px] mx-auto px-4 sm:px-8">
            <div className="max-w-2xl mb-8 pb-6 border-b border-[#1E1E1E]/10">
              <p className="text-xs font-medium text-[#4A6B53] mb-2">
                {isKr ? '기업·단체 대량 주문 1분 자동 견적기' : 'B2B Corporate & Group Bulk Order Calculator'}
              </p>
              <h1
                className="font-display text-3xl sm:text-4xl font-semibold text-[#1E1E1E] leading-snug mb-3"
                style={{ textWrap: 'balance' }}
              >
                {isKr
                  ? '일일 10,000개 수제 Capa 실시간 연동 기업 답례품 견적'
                  : '1-Minute B2B Auto-Quote Synced with 10,000-Piece Daily Artisanal Capa'}
              </h1>
              <p className="text-sm sm:text-base text-[#5C5C5C]">
                {isKr
                  ? '최소 50세트부터 500세트까지 실시간 공방 생산 여력을 확인하고, 전통 보자기 포장 및 기업 로고·감사 메시지 카드를 즉시 산출하세요.'
                  : 'Configure 50 to 500 corporate gift sets against our 10,000-piece daily handcrafted workshop capacity, including traditional Bojagi wrapping and complimentary branding.'}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Controls */}
              <div className="lg:col-span-7 bg-white border border-[#1E1E1E]/12 rounded-xl p-6 sm:p-8 space-y-6">
                <div>
                  <label className="block text-xs font-semibold text-[#1E1E1E] mb-2">
                    {isKr ? '1. 기업 세트 구성 선택' : '1. Select Corporate Gift Box Configuration'}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      {
                        pcs: 6 as const,
                        titleEn: '6-Piece Executive Pouch Set',
                        titleKr: '6구 한지 파우치 임직원 세트',
                        price: 29000,
                      },
                      {
                        pcs: 12 as const,
                        titleEn: '12-Piece VIP Assortment Set',
                        titleKr: '12구 VIP 시그니처 세트',
                        price: 57000,
                      },
                    ].map((opt) => (
                      <button
                        key={opt.pcs}
                        type="button"
                        onClick={() => setB2bPiecesPerSet(opt.pcs)}
                        className={`p-4 rounded-lg border text-left transition-colors cursor-pointer ${
                          b2bPiecesPerSet === opt.pcs
                            ? 'bg-[#FAF8F5] border-[#1E1E1E]'
                            : 'bg-white border-[#1E1E1E]/12 hover:border-[#1E1E1E]/35'
                        }`}
                      >
                        <div className="text-sm font-semibold text-[#1E1E1E] mb-1">
                          {isKr ? opt.titleKr : opt.titleEn}
                        </div>
                        <div className="font-mono-num text-xs text-[#5C5C5C]">
                          {formatKRW(opt.price, lang)} / {isKr ? '세트' : 'set'}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between gap-4 mb-2">
                    <label
                      htmlFor="b2b-qty-input"
                      className="text-xs font-semibold text-[#1E1E1E]"
                    >
                      {isKr ? '2. 주문 수량 (50 ~ 500세트)' : '2. Set Quantity (50 – 500 sets)'}
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        id="b2b-qty-input"
                        type="number"
                        min={50}
                        max={500}
                        value={b2bSets}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          if (!Number.isNaN(val)) {
                            setB2bSets(Math.min(500, Math.max(50, val)));
                          }
                        }}
                        className="w-20 px-2.5 py-1 bg-[#FAF8F5] border border-[#1E1E1E]/25 rounded text-right font-mono-num text-sm font-semibold"
                      />
                      <span className="text-xs text-[#5C5C5C]">{isKr ? '세트' : 'sets'}</span>
                    </div>
                  </div>
                  <input
                    type="range"
                    min={50}
                    max={500}
                    step={5}
                    value={b2bSets}
                    onChange={(e) => setB2bSets(Number(e.target.value))}
                    className="w-full accent-[#4A6B53] cursor-pointer"
                    aria-label={isKr ? '주문 세트 수량 슬라이더' : 'Corporate set quantity slider'}
                  />
                  <div className="flex justify-between font-mono-num text-[11px] text-[#5C5C5C] mt-1">
                    <span>50 {isKr ? '세트' : 'sets'}</span>
                    <span>250 {isKr ? '세트' : 'sets'}</span>
                    <span>500 {isKr ? '세트' : 'sets'}</span>
                  </div>
                </div>

                {/* Real-Time Daily Capa Availability Meter */}
                <div className="p-4 bg-[#FAF8F5] rounded-lg border border-[#1E1E1E]/10">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-medium text-[#1E1E1E]">
                      {isKr
                        ? '일일 수제 생산 Capa (10,000개) 실시간 점유율'
                        : 'Real-Time Share of 10,000-pc Daily Artisanal Capa'}
                    </span>
                    <span className="font-mono-num font-semibold text-[#4A6B53]">
                      {b2bTotalPieces.toLocaleString()} / 10,000 pcs ({b2bCapaPercent}%)
                    </span>
                  </div>
                  <div className="h-2.5 w-full bg-[#EFECE6] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#4A6B53] transition-all duration-200"
                      style={{ width: `${Math.min(100, b2bCapaPercent)}%` }}
                    />
                  </div>
                  <p className="text-xs text-[#5C5C5C] mt-2">
                    {b2bTotalPieces <= 3000
                      ? isKr
                        ? '당일/익일 공방 배정 가능 (생산 여력 여유)'
                        : 'Immediate workshop slot available (1–2 business days dispatch)'
                      : isKr
                      ? '대량 배정 구간 — 최소 3영업일 전 사전 확정 권장'
                      : 'High-volume allocation — 3–4 business days advance scheduling recommended'}
                  </p>
                </div>

                <div className="space-y-3">
                  <span className="block text-xs font-semibold text-[#1E1E1E]">
                    {isKr ? '3. 패키징 및 기업 맞춤 옵션' : '3. Packaging & Complimentary Branding Options'}
                  </span>

                  <label className="flex items-center justify-between p-3.5 bg-[#FAF8F5] rounded-lg border border-[#1E1E1E]/12 cursor-pointer">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={b2bBojagi}
                        onChange={(e) => setB2bBojagi(e.target.checked)}
                        className="w-4 h-4 accent-[#4A6B53]"
                      />
                      <span className="text-sm font-medium text-[#1E1E1E]">
                        {isKr ? '전통 한지 보자기 수작업 매듭 포장' : 'Traditional Hanji Bojagi Hand-Wrapped Packaging'}
                      </span>
                    </div>
                    <span className="font-mono-num text-xs font-semibold text-[#1E1E1E]">
                      +3,000 KRW/{isKr ? '세트' : 'set'}
                    </span>
                  </label>

                  <label className="flex items-center justify-between p-3.5 bg-[#FAF8F5] rounded-lg border border-[#1E1E1E]/12 cursor-pointer">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={b2bLogoCard}
                        onChange={(e) => setB2bLogoCard(e.target.checked)}
                        className="w-4 h-4 accent-[#4A6B53]"
                      />
                      <span className="text-sm font-medium text-[#1E1E1E]">
                        {isKr ? '기업 로고 슬리브 / 스티커 맞춤 인쇄' : 'Complimentary Corporate Logo Sleeve & Seal'}
                      </span>
                    </div>
                    <span className="font-mono-num text-xs font-semibold text-[#4A6B53]">
                      {isKr ? '무료 (0원)' : 'Complimentary'}
                    </span>
                  </label>

                  <label className="flex items-center justify-between p-3.5 bg-[#FAF8F5] rounded-lg border border-[#1E1E1E]/12 cursor-pointer">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={b2bThankYouCard}
                        onChange={(e) => setB2bThankYouCard(e.target.checked)}
                        className="w-4 h-4 accent-[#4A6B53]"
                      />
                      <span className="text-sm font-medium text-[#1E1E1E]">
                        {isKr ? '한지 감사 메시지 카드 동봉' : 'Custom Hanji Thank-You Message Card'}
                      </span>
                    </div>
                    <span className="font-mono-num text-xs font-semibold text-[#4A6B53]">
                      {isKr ? '무료 (0원)' : 'Complimentary'}
                    </span>
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="b2b-company"
                      className="block text-xs font-semibold text-[#1E1E1E] mb-1.5"
                    >
                      {isKr ? '견적서 수신 기업/단체명' : 'Company / Organization Name'}
                    </label>
                    <input
                      id="b2b-company"
                      type="text"
                      value={b2bCompanyName}
                      onChange={(e) => setB2bCompanyName(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#1E1E1E]/20 rounded-md focus:outline-none focus:border-[#1E1E1E]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="b2b-msg"
                      className="block text-xs font-semibold text-[#1E1E1E] mb-1.5"
                    >
                      {isKr ? '감사 카드 문구 (선택)' : 'Custom Card Message (Optional)'}
                    </label>
                    <input
                      id="b2b-msg"
                      type="text"
                      value={b2bCustomMessage}
                      onChange={(e) => setB2bCustomMessage(e.target.value)}
                      disabled={!b2bThankYouCard}
                      className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#1E1E1E]/20 rounded-md focus:outline-none focus:border-[#1E1E1E] disabled:opacity-50"
                    />
                  </div>
                </div>
              </div>

              {/* Right Live Quote Summary */}
              <div className="lg:col-span-5 lg:sticky lg:top-24 bg-white border border-[#1E1E1E]/15 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b border-[#1E1E1E]/10 pb-4 mb-5">
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-[#4A6B53]" />
                      <span className="text-sm font-semibold text-[#1E1E1E]">
                        {isKr ? '실시간 자동 산출 견적서' : 'Instant Corporate Quote Summary'}
                      </span>
                    </div>
                    <span className="font-mono-num text-xs text-[#5C5C5C]">VAT Included</span>
                  </div>

                  <div className="space-y-3 text-sm mb-6">
                    <div className="flex justify-between">
                      <span className="text-[#5C5C5C]">
                        {isKr
                          ? `${b2bPiecesPerSet}구 기본 세트 (${b2bSets}세트)`
                          : `${b2bPiecesPerSet}-pc Base Set (${b2bSets} sets)`}
                      </span>
                      <span className="font-mono-num font-medium">
                        {formatKRW(b2bSets * b2bBaseSetPrice, lang)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#5C5C5C]">
                        {isKr ? '전통 한지 보자기 포장' : 'Traditional Hanji Bojagi Wrap'}
                      </span>
                      <span className="font-mono-num font-medium">
                        {b2bBojagi ? formatKRW(b2bSets * 3000, lang) : formatKRW(0, lang)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#5C5C5C]">
                        {isKr ? '기업 로고 & 감사 메시지 카드' : 'Logo Sleeve & Thank-You Card'}
                      </span>
                      <span className="font-mono-num text-[#4A6B53] font-medium">
                        {isKr ? '무료 지원' : 'Complimentary'}
                      </span>
                    </div>
                    {b2bDiscountAmount > 0 && (
                      <div className="flex justify-between text-[#C83E3B]">
                        <span>
                          {isKr
                            ? `대량 주문 기업 할인 (${Math.round(b2bVolumeDiscountRate * 100)}%)`
                            : `Volume Tier Discount (${Math.round(b2bVolumeDiscountRate * 100)}%)`}
                        </span>
                        <span className="font-mono-num font-medium">
                          -{formatKRW(b2bDiscountAmount, lang)}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-[#1E1E1E]/15 mb-6">
                    <div className="flex items-baseline justify-between">
                      <span className="text-sm font-semibold text-[#1E1E1E]">
                        {isKr ? '최종 예상 견적 금액' : 'Total Estimated Quote'}
                      </span>
                      <span className="font-mono-num text-2xl sm:text-3xl font-semibold text-[#1E1E1E]">
                        {formatKRW(b2bFinalTotal, lang)}
                      </span>
                    </div>
                    <p className="text-xs text-[#5C5C5C] mt-1 font-mono-num">
                      {isKr
                        ? `세트당 단가 ${formatKRW(Math.round(b2bFinalTotal / b2bSets), lang)} · 총 ${b2bTotalPieces.toLocaleString()}구`
                        : `Effective ${formatKRW(Math.round(b2bFinalTotal / b2bSets), lang)}/set · ${b2bTotalPieces.toLocaleString()} total pieces`}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setQuoteModalOpen(true)}
                  className="w-full py-3.5 px-5 bg-[#1E1E1E] text-white text-sm font-semibold rounded-md hover:bg-[#333333] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>
                    {isKr
                      ? '공식 기업 견적서 미리보기 / 다운로드'
                      : 'Preview / Download Official Corporate Quote'}
                  </span>
                </button>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#1E1E1E] text-[#FAF8F5] py-12 mt-auto">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <div className="font-display text-2xl font-semibold mb-2">
              {isKr ? '한정선 HANJUNGSUN' : 'HANJUNGSUN 한정선'}
            </div>
            <p className="text-xs text-[#FAF8F5]/70 max-w-md leading-relaxed">
              {isKr
                ? '성수 본점 플래그십 스토어 외 국내 8개 직영 매장 및 본 공식 웹사이트 운영 · 100% 본사 직영 위생 공방 매일 새벽 4시 수제 제조'
                : 'Seongsu Flagship HQ & 8 Official Domestic Direct Stores · 100% HQ-Managed Hygienic Workshop Handcrafted Daily at 4:00 AM'}
            </p>
          </div>
          <div className="flex flex-wrap gap-6 text-xs text-[#FAF8F5]/80">
            {navItems.map((nav) => (
              <button
                key={nav.id}
                type="button"
                onClick={() => navigateToView(nav.id)}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {isKr ? nav.labelKr : nav.labelEn}
              </button>
            ))}
          </div>
        </div>
      </footer>

      {/* Shopping Bag / Cart Slide-Over Drawer */}
      {cartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
          aria-label={isKr ? '장바구니' : 'Shopping Bag'}
        >
          <div className="w-full max-w-md bg-[#FAF8F5] h-full flex flex-col shadow-2xl border-l border-[#1E1E1E]/15">
            <div className="px-6 py-5 bg-white border-b border-[#1E1E1E]/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-[#1E1E1E]" />
                <h2 className="text-base font-semibold text-[#1E1E1E]">
                  {isKr ? `장바구니 (${totalCartCount})` : `Your Bag (${totalCartCount})`}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label={isKr ? '장바구니 닫기' : 'Close bag'}
                className="p-1.5 text-[#5C5C5C] hover:text-[#1E1E1E] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {orderConfirmation ? (
                <div className="bg-white border border-[#4A6B53]/30 rounded-xl p-6 space-y-4">
                  <div className="flex items-center gap-2 text-[#4A6B53] font-semibold text-sm">
                    <Check className="w-5 h-5" />
                    <span>
                      {isKr ? '주문이 정상 접수되었습니다' : 'Order Confirmed — Preparing Batch'}
                    </span>
                  </div>
                  <div className="text-xs text-[#5C5C5C] space-y-1.5 font-mono-num">
                    <p>
                      {isKr ? '주문 번호:' : 'Order ID:'}{' '}
                      <strong className="text-[#1E1E1E]">{orderConfirmation.orderNumber}</strong>
                    </p>
                    <p>
                      {isKr ? '결제 예정 금액:' : 'Total Amount:'}{' '}
                      <strong className="text-[#1E1E1E]">
                        {formatKRW(orderConfirmation.total, lang)}
                      </strong>
                    </p>
                  </div>
                  <p className="text-xs text-[#5C5C5C] leading-relaxed">
                    {isKr
                      ? '냉동 택배 상품은 오후 2시 전용 차량 출고되며, 픽업 전용 상품은 선택하신 직영 지점에서 수령 가능합니다.'
                      : 'Nationwide -40°C insulated items dispatch at 2:00 PM; store pickup items are held at your chosen direct store.'}
                  </p>
                </div>
              ) : cart.length === 0 ? (
                <div className="text-center py-14 text-sm text-[#5C5C5C]">
                  {isKr ? '장바구니가 비어 있습니다.' : 'Your bag is currently empty.'}
                </div>
              ) : (
                <>
                  {hasDeliveryItems && (
                    <div className="bg-white border border-[#1E1E1E]/10 rounded-lg p-3.5 text-xs">
                      <div className="flex justify-between mb-1.5">
                        <span className="text-[#5C5C5C]">
                          {cartSubtotal >= 60000
                            ? isKr
                              ? '-40°C 보냉 배송 무료 혜택 적용'
                              : 'Free -40°C Insulated Delivery Unlocked'
                            : isKr
                            ? `${formatKRW(60000 - cartSubtotal, lang)} 추가 시 보냉 배송 무료`
                            : `Add ${formatKRW(60000 - cartSubtotal, lang)} for free cold-chain shipping`}
                        </span>
                        <span className="font-mono-num font-semibold">
                          {Math.min(100, Math.round((cartSubtotal / 60000) * 100))}%
                        </span>
                      </div>
                      <div className="h-1.5 bg-[#EFECE6] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#4A6B53] transition-all"
                          style={{ width: `${Math.min(100, (cartSubtotal / 60000) * 100)}%` }}
                        />
                      </div>
                    </div>
                  )}

                  <div className="space-y-3">
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="bg-white border border-[#1E1E1E]/10 rounded-lg p-3.5 flex gap-3.5"
                      >
                        <ImageWithFallback
                          src={item.image}
                          alt={isKr ? item.nameKr : item.nameEn}
                          className="w-16 h-16 rounded-md object-cover shrink-0 bg-[#EFECE6]"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="text-sm font-semibold text-[#1E1E1E] truncate">
                              {isKr ? item.nameKr : item.nameEn}
                            </h4>
                            <span className="font-mono-num text-xs font-semibold shrink-0">
                              {formatKRW(item.price * item.quantity, lang)}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#5C5C5C] mt-0.5">
                            {item.fulfillment === 'delivery'
                              ? isKr
                                ? '-40°C 전국 보냉 배송 가능'
                                : '-40°C Nationwide Delivery'
                              : isKr
                              ? '매장 픽업 전용 (생과일)'
                              : 'Store Pickup Only (Fresh Fruit)'}
                          </p>
                          <div className="mt-2.5 flex items-center gap-2">
                            <div className="inline-flex items-center border border-[#1E1E1E]/15 rounded">
                              <button
                                type="button"
                                onClick={() => updateCartQuantity(item.id, -1)}
                                className="p-1 hover:bg-[#FAF8F5] cursor-pointer"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-2.5 font-mono-num text-xs font-medium">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateCartQuantity(item.id, 1)}
                                className="p-1 hover:bg-[#FAF8F5] cursor-pointer"
                                aria-label="Increase quantity"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <form id="bag-checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-3 pt-2">
                    <p className="text-xs font-semibold text-[#1E1E1E]">
                      {isKr ? '주문자 및 수령 정보' : 'Order & Recipient Details'}
                    </p>
                    <input
                      type="text"
                      required
                      value={checkoutName}
                      onChange={(e) => setCheckoutName(e.target.value)}
                      placeholder={isKr ? '수령인 성함' : 'Recipient Full Name'}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#1E1E1E]/20 rounded-md focus:outline-none focus:border-[#1E1E1E]"
                    />
                    <input
                      type="tel"
                      required
                      value={checkoutPhone}
                      onChange={(e) => setCheckoutPhone(e.target.value)}
                      placeholder={isKr ? '연락처 (010-0000-0000)' : 'Mobile Phone Number'}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#1E1E1E]/20 rounded-md focus:outline-none focus:border-[#1E1E1E]"
                    />
                    {hasDeliveryItems && (
                      <input
                        type="text"
                        required
                        value={checkoutAddress}
                        onChange={(e) => setCheckoutAddress(e.target.value)}
                        placeholder={isKr ? '전국 냉동택배 수령 주소' : 'Delivery Address (Cold-Chain)'}
                        className="w-full px-3 py-2 text-sm bg-white border border-[#1E1E1E]/20 rounded-md focus:outline-none focus:border-[#1E1E1E]"
                      />
                    )}
                  </form>
                </>
              )}
            </div>

            {cart.length > 0 && !orderConfirmation && (
              <div className="p-6 bg-white border-t border-[#1E1E1E]/10 space-y-3">
                <div className="flex justify-between text-xs text-[#5C5C5C]">
                  <span>{isKr ? '상품 합계' : 'Subtotal'}</span>
                  <span className="font-mono-num">{formatKRW(cartSubtotal, lang)}</span>
                </div>
                <div className="flex justify-between text-xs text-[#5C5C5C]">
                  <span>{isKr ? '-40°C 보냉 배송비' : '-40°C Insulated Shipping'}</span>
                  <span className="font-mono-num">
                    {shippingFee === 0 ? (isKr ? '무료' : 'Free') : formatKRW(shippingFee, lang)}
                  </span>
                </div>
                <div className="flex justify-between text-base font-semibold text-[#1E1E1E] pt-2 border-t border-[#1E1E1E]/10">
                  <span>{isKr ? '총 결제 금액' : 'Total'}</span>
                  <span className="font-mono-num">{formatKRW(cartTotal, lang)}</span>
                </div>
                <button
                  type="submit"
                  form="bag-checkout-form"
                  className="w-full py-3.5 bg-[#C83E3B] text-white text-sm font-semibold rounded-md hover:bg-[#B23431] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{isKr ? '주문 확정하기' : 'Place Official Order'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Official Corporate B2B Quote Preview / Download Modal */}
      {quoteModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
          aria-label={isKr ? '공식 기업 견적서 미리보기' : 'Official Corporate Quote Preview'}
        >
          <div className="w-full max-w-2xl bg-white rounded-xl shadow-2xl border border-[#1E1E1E]/15 overflow-hidden max-h-[90vh] flex flex-col">
            <div className="px-6 py-4 bg-[#FAF8F5] border-b border-[#1E1E1E]/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#4A6B53]" />
                <h3 className="text-sm font-semibold text-[#1E1E1E]">
                  {isKr ? '한정선 B2B 공식 기업 견적서' : 'HANJUNGSUN Official B2B Corporate Quote'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setQuoteModalOpen(false)}
                aria-label="Close quote modal"
                className="p-1 text-[#5C5C5C] hover:text-[#1E1E1E] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-sm">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#1E1E1E]/15 pb-5">
                <div>
                  <div className="font-display text-2xl font-semibold text-[#1E1E1E]">
                    HANJUNGSUN 한정선
                  </div>
                  <p className="text-xs text-[#5C5C5C] mt-1">
                    {isKr
                      ? '성수 본점 HQ 직영 기업 특판팀 · 100% 직영 공방 생산'
                      : 'Seongsu Flagship HQ Corporate Division · 100% Direct Workshop'}
                  </p>
                </div>
                <div className="text-xs text-[#5C5C5C] font-mono-num sm:text-right space-y-0.5">
                  <p>REF: HJS-B2B-2026-1127</p>
                  <p>
                    {isKr ? '수신:' : 'Client:'}{' '}
                    <strong className="text-[#1E1E1E]">
                      {b2bCompanyName || (isKr ? '기업 고객사' : 'Corporate Partner')}
                    </strong>
                  </p>
                  <p>{isKr ? '유효기간: 발행일로부터 14일' : 'Valid for 14 Days'}</p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-[#1E1E1E]/15 text-[#5C5C5C]">
                      <th className="py-2.5 font-medium">{isKr ? '품목 및 내역' : 'Item Description'}</th>
                      <th className="py-2.5 font-medium text-right">{isKr ? '수량' : 'Qty'}</th>
                      <th className="py-2.5 font-medium text-right">{isKr ? '단가' : 'Unit'}</th>
                      <th className="py-2.5 font-medium text-right">{isKr ? '금액' : 'Amount'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1E1E1E]/10">
                    <tr>
                      <td className="py-3">
                        <div className="font-medium text-[#1E1E1E]">
                          {isKr
                            ? `한정선 수제 찹쌀떡 ${b2bPiecesPerSet}구 기업 세트`
                            : `HANJUNGSUN Artisanal ${b2bPiecesPerSet}-Piece Corporate Box`}
                        </div>
                        <div className="text-xs text-[#5C5C5C]">
                          {isKr
                            ? `총 ${b2bTotalPieces.toLocaleString()}구 (일일 10,000개 Capa 중 ${b2bCapaPercent}% 배정)`
                            : `${b2bTotalPieces.toLocaleString()} total pieces (${b2bCapaPercent}% of 10,000/day Capa)`}
                        </div>
                      </td>
                      <td className="py-3 text-right font-mono-num">{b2bSets}</td>
                      <td className="py-3 text-right font-mono-num">
                        {formatKRW(b2bBaseSetPrice, lang)}
                      </td>
                      <td className="py-3 text-right font-mono-num font-medium">
                        {formatKRW(b2bSets * b2bBaseSetPrice, lang)}
                      </td>
                    </tr>
                    {b2bBojagi && (
                      <tr>
                        <td className="py-3">
                          {isKr ? '전통 한지 보자기 수작업 포장' : 'Traditional Hanji Bojagi Wrap'}
                        </td>
                        <td className="py-3 text-right font-mono-num">{b2bSets}</td>
                        <td className="py-3 text-right font-mono-num">{formatKRW(3000, lang)}</td>
                        <td className="py-3 text-right font-mono-num font-medium">
                          {formatKRW(b2bSets * 3000, lang)}
                        </td>
                      </tr>
                    )}
                    {b2bLogoCard && (
                      <tr>
                        <td className="py-3">
                          {isKr ? '기업 로고 슬리브/인장 맞춤 제작' : 'Custom Corporate Logo Sleeve'}
                        </td>
                        <td className="py-3 text-right font-mono-num">{b2bSets}</td>
                        <td className="py-3 text-right font-mono-num">0</td>
                        <td className="py-3 text-right font-mono-num text-[#4A6B53]">
                          {isKr ? '무료' : 'Complimentary'}
                        </td>
                      </tr>
                    )}
                    {b2bThankYouCard && (
                      <tr>
                        <td className="py-3">
                          <div>{isKr ? '맞춤 한지 감사 메시지 카드' : 'Custom Hanji Thank-You Card'}</div>
                          {b2bCustomMessage && (
                            <div className="text-xs text-[#5C5C5C] italic mt-0.5">
                              “{b2bCustomMessage}”
                            </div>
                          )}
                        </td>
                        <td className="py-3 text-right font-mono-num">{b2bSets}</td>
                        <td className="py-3 text-right font-mono-num">0</td>
                        <td className="py-3 text-right font-mono-num text-[#4A6B53]">
                          {isKr ? '무료' : 'Complimentary'}
                        </td>
                      </tr>
                    )}
                    {b2bDiscountAmount > 0 && (
                      <tr className="text-[#C83E3B]">
                        <td className="py-3" colSpan={3}>
                          {isKr
                            ? `대량 주문 할인 (${Math.round(b2bVolumeDiscountRate * 100)}%)`
                            : `Corporate Volume Discount (${Math.round(b2bVolumeDiscountRate * 100)}%)`}
                        </td>
                        <td className="py-3 text-right font-mono-num font-medium">
                          -{formatKRW(b2bDiscountAmount, lang)}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="p-4 bg-[#FAF8F5] rounded-lg flex items-center justify-between">
                <span className="font-semibold text-[#1E1E1E]">
                  {isKr ? '최종 견적 합계 (부가세 포함)' : 'Grand Total (VAT Included)'}
                </span>
                <span className="font-mono-num text-xl font-semibold text-[#1E1E1E]">
                  {formatKRW(b2bFinalTotal, lang)}
                </span>
              </div>
            </div>

            <div className="px-6 py-4 bg-[#FAF8F5] border-t border-[#1E1E1E]/10 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => window.print()}
                className="px-4 py-2 text-xs font-semibold border border-[#1E1E1E]/25 rounded-md text-[#1E1E1E] hover:bg-white transition-colors inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>{isKr ? '인쇄 / PDF 저장' : 'Print / Save PDF'}</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadQuoteFile}
                className="px-4 py-2 text-xs font-semibold bg-[#1E1E1E] text-white rounded-md hover:bg-[#333333] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{isKr ? '견적서 파일 다운로드' : 'Download Quote Sheet'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
