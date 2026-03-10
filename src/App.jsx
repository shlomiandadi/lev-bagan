import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  Leaf, MapPin, Gift, ArrowRight, ArrowLeft, 
  Sparkles, MessageCircle, Phone, 
  Navigation, Facebook, Star, Quote, X, ChevronRight, ChevronLeft,
  AlignJustify, TreePine, CircleDot, Droplet, Flower, Shovel,
  ArrowUpRight
} from 'lucide-react';

// === רכיב אנימציית העלים המרחפים ===
const FloatingLeaves = () => {
  const leaves = useMemo(() => Array.from({ length: 15 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    animationDuration: `${15 + Math.random() * 20}s`,
    animationDelay: `${Math.random() * 15}s`,
    size: 20 + Math.random() * 30,
    opacity: 0.05 + Math.random() * 0.15,
    sway: (Math.random() - 0.5) * 250,
    rot: Math.random() * 360 + 180,
  })), []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {leaves.map(leaf => (
        <Leaf 
          key={leaf.id}
          className="falling-leaf text-emerald-200"
          style={{
            left: leaf.left,
            width: leaf.size,
            height: leaf.size,
            animationDuration: leaf.animationDuration,
            animationDelay: leaf.animationDelay,
            '--max-opacity': leaf.opacity,
            '--sway': leaf.sway,
            '--rot': leaf.rot,
          }}
        />
      ))}
    </div>
  );
};

export default function App() {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const instagramSliderRef = useRef(null);

  const scrollInstagram = (direction) => {
    if (instagramSliderRef.current) {
      // גלילה ימינה או שמאלה (מתחשב ב-RTL)
      const scrollAmount = direction === 'left' ? -360 : 360;
      instagramSliderRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const galleryImages = [
    "https://res.cloudinary.com/dzobulriy/image/upload/v1773137954/430587794_497c6a98-b398-43a1-80b6-7416319b6875_d9merv.jpg",
    "https://res.cloudinary.com/dzobulriy/image/upload/v1773137954/434e5ebb5_691c4392-033b-4021-bfeb-cfbbe4342c4d_e2fa22.jpg",
    "https://res.cloudinary.com/dzobulriy/image/upload/v1773137954/682d55af4_2301a29f-4656-4726-b676-f2f07de1becf_ap5fhq.jpg",
    "https://res.cloudinary.com/dzobulriy/image/upload/v1773137954/1b1dd7a88_d8f13252-6524-4cf5-aa57-279d187f1387_jus6q1.jpg",
    "https://res.cloudinary.com/dzobulriy/image/upload/v1773137954/3b866c9bc_11557724-94c6-48af-ba80-25afe415c9dd_tc1jgt.jpg",
    "https://res.cloudinary.com/dzobulriy/image/upload/v1773137955/4fae3a045_545f8fb8-e532-4c77-adf9-5fe254b44eee_miad69.jpg"
  ];

  const products = [
    { title: "דשא סינטטי", desc: "מהמובילים בשוק", icon: AlignJustify },
    { title: "עצים וצמחים", desc: "מגוון רחב", icon: TreePine },
    { title: "אבני דרך ותיחום", desc: "עיצוב מושלם", icon: CircleDot },
    { title: "מערכות השקיה", desc: "פתרונות מתקדמים", icon: Droplet },
    { title: "כדים דקורטיביים", desc: "עיצוב ייחודי", icon: Flower },
    { title: "תערובות שתילה", desc: "איכות מעולה", icon: Shovel },
  ];

  const instagramReels = [
    "https://www.instagram.com/reel/DQW8QuNiUxL/embed",
    "https://www.instagram.com/reel/DNvtJZi2Lw7/embed",
    "https://www.instagram.com/reel/DNtLulOWqug/embed",
    "https://www.instagram.com/reel/DNn-t2IuejH/embed",
    "https://www.instagram.com/reel/DNlaCqYoGyG/embed",
    "https://www.instagram.com/reel/DNgQS8KKCfL/embed",
    "https://www.instagram.com/reel/DMVlSaNoUIc/embed"
  ];

  const testimonials = [
    { name: "שירן כהן", text: "שירות מדהים! יוסי עזר לנו לבחור את הצמחים המושלמים למרפסת שלנו. סבלנות ומקצועיות ברמה הגבוהה ביותר. מומלץ בחום!" },
    { name: "אבי מזרחי", text: "משתלה יפהפייה עם מבחר עצום של דשא סינטטי ועצי פרי. קנינו מערכת השקיה והמחירים היו הוגנים מאוד. נחזור שוב!" },
    { name: "משפחת לוי", text: "הגענו במקרה דרך גוגל וקיבלנו את ההנחה המובטחת! חוויית קנייה נהדרת, הצוות אדיב והצמחים באיכות מדהימה." }
  ];

  // עיצובים גלובליים, פונטים ואנימציות
  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      @import url('https://fonts.googleapis.com/css2?family=Assistant:wght@300;400;600;700;800&display=swap');
      body {
        font-family: 'Assistant', sans-serif;
        margin: 0;
        padding: 0;
        background-color: #f4f7f5;
      }

      /* === עיצוב פס הגלילה הראשי === */
      ::-webkit-scrollbar { width: 12px; }
      ::-webkit-scrollbar-track { background: #e8f3ec; }
      ::-webkit-scrollbar-thumb {
        background-color: #10b981;
        border-radius: 20px;
        border: 3px solid #e8f3ec;
      }
      ::-webkit-scrollbar-thumb:hover { background-color: #059669; }

      .hide-scrollbar::-webkit-scrollbar { display: none; }
      .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

      @keyframes fall {
        0% { top: -10%; transform: translateX(0px) rotate(0deg); opacity: 0; }
        10% { opacity: var(--max-opacity); }
        90% { opacity: var(--max-opacity); }
        100% { top: 110%; transform: translateX(calc(var(--sway) * 1px)) rotate(calc(var(--rot) * 1deg)); opacity: 0; }
      }
      .falling-leaf { position: absolute; animation: fall linear infinite; }
      
      @keyframes fadeInUp {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
      }
      .animate-fade-in-up { animation: fadeInUp 0.8s ease-out forwards; }
      
      .glass {
        background: rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        border: 1px solid rgba(255, 255, 255, 0.2);
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <div dir="rtl" className="min-h-screen text-gray-800 antialiased selection:bg-emerald-200 selection:text-emerald-900 bg-[#f4f7f5] overflow-x-hidden">
      
      {/* ================= HERO SECTION ================= */}
      <section className="relative h-[95vh] min-h-[750px] flex items-center justify-center text-center px-4">
        <div 
          className="absolute inset-0 bg-cover bg-center md:bg-fixed z-0"
          style={{ backgroundImage: "url('https://res.cloudinary.com/dzobulriy/image/upload/v1773137954/4fae3a045_545f8fb8-e532-4c77-adf9-5fe254b44eee_1_oagko3.jpg')" }}
        />
        <div className="absolute inset-0 bg-black/40 z-0" />
        <div className="absolute inset-x-0 bottom-[-2px] h-72 bg-gradient-to-t from-[#f4f7f5] to-transparent z-0 pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center max-w-4xl mx-auto animate-fade-in-up mt-8">
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white px-6 py-2.5 rounded-full mb-8 shadow-lg">
            <MapPin className="w-4 h-4 text-emerald-300" />
            <span className="text-sm md:text-base font-medium tracking-wide drop-shadow-md">בכניסה למושב שיבולים, תחנת דלק אדיב אנרגיה</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-white tracking-tight drop-shadow-[0_5px_15px_rgba(0,0,0,0.5)] mb-4">
            הלב שבגן
          </h1>
          <h2 className="text-xl md:text-2xl font-light text-emerald-50 tracking-widest drop-shadow-md mb-8 flex items-center gap-3">
            <span>משתלה ומרכז גינון</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            <span>מושב שיבולים</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-100 max-w-2xl leading-relaxed drop-shadow-md mb-12 hidden md:block">
            מגוון רחב של מוצרים לגינה באיכות גבוהה ובמחירים תחרותיים. <br/> שירות אישי, מקצועי וסבלני.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-5 w-full justify-center">
            <a href="https://wa.me/972524640031" target="_blank" rel="noreferrer" 
               className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 shadow-[0_10px_30px_rgba(37,211,102,0.3)] hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(37,211,102,0.5)] w-full sm:w-auto min-w-[220px]">
              <MessageCircle className="w-6 h-6" />
              <span dir="ltr">WhatsApp</span>
            </a>
            <a href="tel:088661755" 
               className="flex items-center justify-center gap-3 bg-white hover:bg-gray-50 text-emerald-950 px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.15)] hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(0,0,0,0.25)] w-full sm:w-auto min-w-[220px]">
              <Phone className="w-6 h-6 text-emerald-600" />
              <span dir="ltr">08-866-1755</span>
            </a>
          </div>
        </div>
      </section>

      {/* ================= YOSSI BIO CARD ================= */}
      <section className="bg-[#f4f7f5] py-24 px-6 relative z-10 overflow-hidden">
        <div className="absolute top-10 right-10 w-64 h-64 bg-emerald-200/30 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-10 left-10 w-48 h-48 bg-yellow-200/30 rounded-full blur-3xl -z-10" />

        <div className="max-w-6xl mx-auto mt-8">
          <div className="relative bg-white rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-12 border border-emerald-50 hover:shadow-[0_20px_60px_rgba(16,185,129,0.1)] transition-shadow duration-500">
            <Leaf className="absolute -top-10 -right-10 w-48 h-48 text-emerald-50 opacity-60 transform rotate-45 pointer-events-none" />

            <div className="flex-1 text-center md:text-right relative z-10 space-y-6 md:pr-8">
              <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full font-semibold text-sm mb-2 border border-emerald-100">
                <Sparkles className="w-4 h-4 text-emerald-500" />
                מומחיות. אהבה. אדמה.
              </div>
              <h3 className="text-4xl md:text-5xl font-extrabold text-emerald-950 tracking-tight">
                נעים מאוד, <span className="text-emerald-700">אני יוסי.</span>
              </h3>
              <p className="text-gray-700 text-xl leading-relaxed">
                בעל <span className="font-bold text-emerald-800">8 תעודות</span> בתחום הגינון וההשקייה, עם ניסיון של למעלה מ-<span className="font-bold text-emerald-800">10 שנים</span> במגזר הפרטי והציבורי.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                האהבה לאדמה ולצומח מנחה אותי בכל פרויקט. אני כאן בשבילכם לכל שאלה, התייעצות או עצה, כדי שנוכל להפריח יחד את השממה!
              </p>
              
              <div className="pt-6 flex items-center justify-center md:justify-start gap-4">
                <div className="h-1 w-12 bg-emerald-400 rounded-full"></div>
                <span className="text-emerald-900 font-bold tracking-wide">יוסי בנימין, מנהל המשתלה</span>
              </div>
            </div>

            <div className="relative shrink-0 mb-8 md:mb-0">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-[2.5rem] md:-rotate-3 overflow-hidden border-8 border-white shadow-2xl transition-transform hover:rotate-0 duration-500 relative z-10">
                <img 
                  src="https://res.cloudinary.com/dzobulriy/image/upload/v1773138424/714c8e255_freepik__-__84980_ncv23c.png" 
                  alt="יוסי בנימין" 
                  className="w-full h-full object-cover scale-105"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 md:-left-8 z-20 bg-gradient-to-br from-yellow-300 to-yellow-500 text-yellow-950 font-bold px-6 py-4 rounded-2xl shadow-xl flex flex-col items-center justify-center transform md:-rotate-6 border-4 border-white hover:rotate-0 transition-transform duration-300">
                <span className="text-4xl md:text-5xl leading-none font-black drop-shadow-sm">+10</span>
                <span className="text-sm md:text-base tracking-wide mt-1">שנות ניסיון</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= PRODUCTS GRID ================= */}
      <section className="relative py-40 px-6 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center md:bg-fixed z-0"
          style={{ backgroundImage: "url('https://res.cloudinary.com/dzobulriy/image/upload/v1773137954/1b1dd7a88_d8f13252-6524-4cf5-aa57-279d187f1387_jus6q1.jpg')" }}
        />
        <div className="absolute inset-0 bg-[#064e3b]/70 backdrop-blur-sm z-0" />
        <div className="absolute inset-x-0 top-[-2px] h-72 bg-gradient-to-b from-[#f4f7f5] to-transparent z-0 pointer-events-none" />
        <div className="absolute inset-x-0 bottom-[-2px] h-72 bg-gradient-to-t from-[#f4f7f5] to-transparent z-0 pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto flex flex-col items-center">
          <h4 className="text-emerald-300 font-semibold tracking-widest mb-3 text-lg drop-shadow-md">המוצרים שלנו</h4>
          <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-16 text-center drop-shadow-lg">מה תמצאו אצלנו</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 w-full">
            {products.map((prod, idx) => (
              <div key={idx} className="bg-[#fcfcfc] p-8 md:p-10 rounded-3xl shadow-xl hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 flex flex-col items-center text-center group border border-emerald-900/10">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm border border-emerald-50 group-hover:scale-110 group-hover:bg-emerald-50 transition-all duration-300">
                  <prod.icon className="w-8 h-8 text-emerald-800" strokeWidth={1.5} />
                </div>
                <h4 className="text-2xl font-bold text-emerald-950 mb-2">{prod.title}</h4>
                <p className="text-gray-500 text-lg">{prod.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SPECIAL GOOGLE OFFER BANNER ================= */}
      <section className="relative py-28 px-6 flex flex-col items-center overflow-hidden bg-[#f4f7f5]">
        <div 
          className="absolute inset-0 bg-cover bg-center md:bg-fixed z-0 opacity-20"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1416879598555-523e1e626e29?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')" }}
        />
        <div className="relative z-10 w-full max-w-5xl">
          <div className="bg-gradient-to-r from-emerald-900 via-[#064e3b] to-emerald-900 rounded-[3rem] p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-10 border border-yellow-400/30 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-400/10 rounded-full blur-3xl -z-10 group-hover:bg-yellow-400/20 transition-colors duration-700" />
            <Leaf className="absolute -bottom-10 -left-10 w-64 h-64 text-emerald-800 opacity-50 transform -rotate-12 pointer-events-none" />

            <div className="flex flex-col md:flex-row items-center md:items-start gap-8 text-center md:text-right relative z-10 w-full md:w-auto">
              <div className="w-24 h-24 shrink-0 rounded-full bg-gradient-to-br from-yellow-300 to-yellow-500 flex items-center justify-center shadow-[0_0_30px_rgba(250,204,21,0.4)] border-4 border-emerald-900">
                <Gift className="w-12 h-12 text-yellow-950" strokeWidth={1.5} />
              </div>
              
              <div className="space-y-4">
                <div className="inline-block bg-yellow-400/10 border border-yellow-400/30 text-yellow-300 px-4 py-1.5 rounded-full font-semibold text-sm tracking-wide mb-2">
                  הטבה בלעדית
                </div>
                <h3 className="text-4xl md:text-5xl font-black text-white tracking-tight">
                  הגעתם דרך גוגל? <span className="text-yellow-400">הרווחתם!</span>
                </h3>
                <p className="text-xl md:text-2xl text-emerald-100 font-light">
                  קונים מעל 1,500 ₪ ומקבלים <strong className="text-yellow-400 font-bold bg-yellow-400/10 px-3 py-1 rounded-lg">10% הנחה</strong> במעמד התשלום.
                </p>
              </div>
            </div>

            <div className="relative z-10 shrink-0 w-full md:w-auto mt-6 md:mt-0">
              <a href="https://wa.me/972524640031?text=היי,%20הגעתי%20דרך%20גוגל%20ואשמח%20לממש%20את%20הטבת%20ה-10%25!" target="_blank" rel="noreferrer" 
                 className="flex items-center justify-center gap-3 bg-yellow-400 hover:bg-yellow-300 text-yellow-950 px-8 py-5 rounded-full font-bold text-xl transition-all duration-300 shadow-[0_10px_20px_rgba(250,204,21,0.3)] hover:-translate-y-1 hover:shadow-[0_15px_30px_rgba(250,204,21,0.4)] w-full">
                <span>למימוש בוואטסאפ</span>
                <MessageCircle className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className="bg-[#f4f7f5] py-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-200/40 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-yellow-200/40 rounded-full blur-3xl -z-10" />

        <div className="max-w-6xl mx-auto flex flex-col items-center relative z-20">
            <h3 className="text-4xl font-bold mb-12 text-emerald-900 text-center">מה הלקוחות שלנו מספרים?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
                {testimonials.map((t, idx) => (
                    <div key={idx} className="bg-white p-8 rounded-[2rem] shadow-xl border border-emerald-50 relative hover:-translate-y-2 transition-transform duration-300">
                        <Quote className="w-10 h-10 text-emerald-100 absolute top-6 right-6" />
                        <div className="flex gap-1 mb-4 relative z-10">
                            {[1,2,3,4,5].map(star => <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />)}
                        </div>
                        <p className="text-gray-700 leading-relaxed mb-6 relative z-10">"{t.text}"</p>
                        <div className="font-bold text-emerald-900 relative z-10">- {t.name}</div>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* ================= GALLERY ================= */}
      <section className="bg-[#064e3b] pt-48 pb-48 w-full flex flex-col items-center relative overflow-hidden">
        <div className="absolute inset-x-0 top-[-2px] h-72 bg-gradient-to-b from-[#f4f7f5] to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-x-0 bottom-[-2px] h-72 bg-gradient-to-t from-[#fafafa] to-transparent z-10 pointer-events-none" />
        <FloatingLeaves />

        <div className="w-full max-w-7xl mx-auto relative z-20">
            <h3 className="text-4xl md:text-5xl font-extrabold mb-16 text-white text-center drop-shadow-md">גלריית המשתלה</h3>
            <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 px-8 md:px-12 pb-12 hide-scrollbar relative w-full">
                <div className="shrink-0 w-2 md:w-8"></div>
                {galleryImages.map((imgSrc, idx) => (
                  <div 
                    key={idx} 
                    onClick={() => setLightboxIndex(idx)}
                    className="cursor-pointer snap-center shrink-0 w-[280px] h-[380px] sm:w-[320px] sm:h-[440px] rounded-[2rem] overflow-hidden shadow-2xl relative group border border-white/10"
                  >
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                      <img src={imgSrc} alt={`תמונה ${idx + 1}`} className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-[1.20] transition-transform duration-700" />
                  </div>
                ))}
                <div className="shrink-0 w-2 md:w-8"></div>
            </div>
            <div className="flex items-center justify-center gap-3 text-emerald-100/90 mt-4 drop-shadow-md">
                <ArrowRight className="w-5 h-5" />
                <span className="text-sm font-medium tracking-wide">החליקו לצפייה בגלריה</span>
                <ArrowLeft className="w-5 h-5" />
            </div>
        </div>
      </section>

      {/* ================= INSTAGRAM FEED ================= */}
      <section className="bg-[#fafafa] py-28 px-6 w-full flex flex-col items-center relative z-20">
        <div className="text-center mb-12 space-y-2">
            <h3 className="text-3xl md:text-4xl font-extrabold text-[#064e3b]">עקבו אחרינו באינסטגרם</h3>
            <a href="https://www.instagram.com/lev_bagan" target="_blank" rel="noreferrer" className="text-gray-500 hover:text-gray-800 flex items-center justify-center gap-1 transition-colors text-sm font-medium mx-auto">
                <ArrowUpRight className="w-4 h-4" />
                <span dir="ltr">@lev_bagan</span>
            </a>
        </div>
        <div className="w-full max-w-6xl mx-auto relative group">
            <div className="hidden md:flex absolute -right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white rounded-full shadow-md items-center justify-center cursor-pointer hover:bg-gray-50 border border-gray-100 transition-colors" onClick={() => scrollInstagram('right')}>
                <ChevronRight className="w-6 h-6 text-gray-700" />
            </div>
            <div className="hidden md:flex absolute -left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white rounded-full shadow-md items-center justify-center cursor-pointer hover:bg-gray-50 border border-gray-100 transition-colors" onClick={() => scrollInstagram('left')}>
                <ChevronLeft className="w-6 h-6 text-gray-700" />
            </div>
            <div ref={instagramSliderRef} className="flex overflow-x-auto snap-x snap-mandatory gap-5 px-2 pb-8 hide-scrollbar">
                {instagramReels.map((embedUrl, idx) => (
                  <div key={idx} className="snap-center shrink-0 w-[320px] md:w-[340px] h-[625px] bg-white rounded-xl border border-[#dbdbdb] flex flex-col shadow-[0_10px_20px_rgba(0,0,0,0.05)] overflow-hidden hover:-translate-y-1 transition-transform duration-300">
                      <iframe src={embedUrl} className="w-full h-full border-none outline-none bg-white" scrolling="no" allow="encrypted-media" title={`Instagram Reel ${idx + 1}`} />
                  </div>
                ))}
            </div>
        </div>
      </section>

      {/* ================= CONTACT & ACTIONS ================= */}
      <section className="bg-gradient-to-b from-[#064e3b] to-[#022c22] pt-40 pb-24 px-6 flex flex-col items-center text-center relative overflow-hidden">
        <div className="absolute inset-x-0 top-[-2px] h-72 bg-gradient-to-b from-[#fafafa] to-transparent z-10 pointer-events-none" />
        <FloatingLeaves />
        <div className="relative z-20 w-full max-w-3xl">
          <h3 className="text-4xl md:text-5xl font-bold mb-16 text-white drop-shadow-md">מחכים לראותכם!</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
              <a href="https://wa.me/972524640031" target="_blank" rel="noreferrer" className="group flex flex-col items-center justify-center bg-white/10 hover:bg-[#25D366] text-white p-10 rounded-[2rem] border border-white/10 hover:border-transparent transition-all duration-300 shadow-xl hover:shadow-[#25D366]/50 backdrop-blur-sm">
                  <MessageCircle className="w-12 h-12 mb-4 text-[#25D366] group-hover:text-white transition-colors" />
                  <span className="font-bold text-2xl mb-2">וואטסאפ</span>
                  <span className="text-emerald-100 group-hover:text-white/90 text-lg" dir="ltr">052-464-0031</span>
              </a>
              <a href="tel:088661755" className="group flex flex-col items-center justify-center bg-white/10 hover:bg-emerald-500 text-white p-10 rounded-[2rem] border border-white/10 hover:border-transparent transition-all duration-300 shadow-xl hover:shadow-emerald-500/50 backdrop-blur-sm">
                  <Phone className="w-12 h-12 mb-4 text-emerald-400 group-hover:text-white transition-colors" />
                  <span className="font-bold text-2xl mb-2">חייגו אלינו</span>
                  <span className="text-emerald-100 group-hover:text-white/90 text-lg" dir="ltr">08-866-1755</span>
              </a>
              <a href="https://waze.com/ul?q=משתלת הלב שבגן" target="_blank" rel="noreferrer" className="group flex flex-col items-center justify-center bg-white/10 hover:bg-[#33ccff] text-white p-10 rounded-[2rem] border border-white/10 hover:border-transparent transition-all duration-300 shadow-xl hover:shadow-[#33ccff]/50 backdrop-blur-sm">
                  <Navigation className="w-12 h-12 mb-4 text-[#33ccff] group-hover:text-white transition-colors" />
                  <span className="font-bold text-2xl mb-2">ניווט בוויז</span>
                  <span className="text-emerald-100 group-hover:text-white/90 text-lg">משתלת הלב שבגן</span>
              </a>
              <a href="#" target="_blank" rel="noreferrer" className="group flex flex-col items-center justify-center bg-white/10 hover:bg-[#1877F2] text-white p-10 rounded-[2rem] border border-white/10 hover:border-transparent transition-all duration-300 shadow-xl hover:shadow-[#1877F2]/50 backdrop-blur-sm">
                  <Facebook className="w-12 h-12 mb-4 text-[#1877F2] group-hover:text-white transition-colors" />
                  <span className="font-bold text-2xl mb-2">פייסבוק</span>
                  <span className="text-emerald-100 group-hover:text-white/90 text-lg">עקבו אחרינו</span>
              </a>
          </div>
        </div>
      </section>

      <footer className="bg-[#022c22] py-8 text-center text-emerald-500 text-sm border-t border-white/5 relative z-20">
        <p>© {new Date().getFullYear()} כל הזכויות שמורות למשתלת הלב שבגן - מושב שיבולים.</p>
      </footer>

      {/* ================= LIGHTBOX MODAL ================= */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 backdrop-blur-sm" onClick={() => setLightboxIndex(null)}>
          <button className="absolute top-6 right-6 text-white/70 hover:text-white bg-black/50 p-2 rounded-full transition-all z-[110]" onClick={() => setLightboxIndex(null)}>
            <X className="w-8 h-8" />
          </button>
          <button className="absolute left-4 md:left-12 text-white/70 hover:text-white bg-black/50 p-3 rounded-full transition-all z-[110]" onClick={(e) => { e.stopPropagation(); setLightboxIndex((prev) => (prev + 1) % galleryImages.length); }}>
            <ChevronLeft className="w-8 h-8" />
          </button>
          <button className="absolute right-4 md:right-12 text-white/70 hover:text-white bg-black/50 p-3 rounded-full transition-all z-[110]" onClick={(e) => { e.stopPropagation(); setLightboxIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length); }}>
            <ChevronRight className="w-8 h-8" />
          </button>
          <img src={galleryImages[lightboxIndex]} alt="תמונה מוגדלת" className="max-h-[90vh] max-w-[90vw] object-contain rounded-xl shadow-2xl animate-fade-in" onClick={(e) => e.stopPropagation()} />
          <div className="absolute bottom-6 text-white/50 text-sm tracking-widest font-mono">{lightboxIndex + 1} / {galleryImages.length}</div>
        </div>
      )}
    </div>
  );
}
