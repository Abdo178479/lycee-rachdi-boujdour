
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Admissions } from './pages/Admissions';
import { Chatbot } from './components/Chatbot';
import { Staff } from './pages/Staff';
import { StudentVoice } from './pages/StudentVoice';
import { BacSimulator } from './pages/BacSimulator';
import { Page, Language, BlogPost, UserRole } from './types';
import { X, ChevronLeft, ChevronRight, Calendar, User, Printer } from 'lucide-react';

// Initial Data
const initialPosts: BlogPost[] = [
    {
        id: 6,
        date: "21/11/2025",
        category: "ثقافة",
        title: "أمسية ثقافية ماتعة احتفالا بشهر اللغة العربية",
        content: `📌الزمان:21/11/2025
🏢المكان:قاعة العروض والأنشطة التربوية
🛑الحدث:بمبادرة من الأستاذ كركش الحبيب نظم الفريق التربوي لمادة اللغة العربية أمسية ثقافية ماتعة احتفالا بشهر اللغة العربية
🔷📍🔶تفاصيل الأمسية:تم تنظيم مسابقة ثقافية تنافسية باللغة العربية في عدة مراحل استهدفت أقسام الجذوع المشتركة من خلال مشاركة 18 تلميذا منتدبا عن الأقسام 
🔶🟢🔷السيدات والسادة الأساتذة الفاعلين:
🖌️الأستاذ كركش الحبيب
🖌️الأستاذة الصالحي سهام
🖌️الأستاذ لحميدي الهيبة
🖌️الأستاذة الغالي سناء
🖌️الأستاذة فيراس الحبيبة
🔶🟣🔷تنشيط فقرات المسابقة: الأستاذ كركش الحبيب
🔶🔴🔷الإعداد التقني:الأستاذ فريدي عبد الله
📌الإشراف: السيد مدير المؤسسة
⚧️التنسيق:السيد الناظر`,
        images: [
            "images/588747773_1470339848428928_5689992659388426810_n.jpg",
            "images/586579282_1470340381762208_4743201009774629928_n.jpg",
            "images/587102323_1470339571762289_7823683143231642663_n.jpg",
            "images/585849160_1470339561762290_4036938255521462639_n.jpg"
            
        ],
        status: 'approved',
        authorRole: 'nadir'
    },
    {
        id: 5,
        date: "14/11/2025",
        category: "المكتبة المتنقلة",
        title: "تلاميذ الثانوية يستفيدون من مبادرة المكتبة المتنقلة",
        content: `🛑ثلميذات وتلاميذ الثانوية التاهيلية الراشدي يستفيدون من قراءة الكتب بلغات مختلفة وفي مجالات متنوعة من مبادرة 🔶 المكتبة المتنقلة🔷 التي تستضيفها المؤسسة أيام 14/13/12 نونبر 2025 في إطار الشراكة مع المركز الثقافي ببوجدور
🟣الاشراف العام على المبادرة:السيد مدير المؤسسة
🟢تنسيق عملياتها الإجرائية:السيد الناظر
🔴المراقبة:السادة الحراس العامون`,
        images: [
            "images/582417839_1459803486149231_7635567402364662705_n.jpg",
            "images/581307684_1459803466149233_383525170191430509_n.jpg"
        ],
        status: 'approved',
        authorRole: 'admin'
    },
    {
        id: 1,
        date: "21/11/2025",
        category: "تحدي القراءة",
        title: "ورشات تأطيرية للتلاميذ المشاركين في تحدي القراءة العربي",
        content: `الزمان: 21/11/2025
        المكان: ثانوية احمد بن محمد الراشدي
        الحدث: ورشات تأطيرية للتلاميذ الراغبين في المشاركة في محطات النسخة 10 من مسابقة تحدي القراءة العربي.
        
        التأطير: السادة الأساتذة الافاضل:
        - محمد حادق
        - يحي الجدياني
        - الحبيب كركش
        - السالك التروزي`,
        images: ["images/588563949_1468764088586504_755992616833538228_n.jpg",
            "images/587702401_1468764071919839_4203766185815172342_n.jpg"
        ],
        status: 'approved',
        authorRole: 'teacher'
    },
    {
        id: 2,
        date: "18/11/2025",
        category: "عيد الاستقلال",
        title: "احتفالات ذكرى عيد الاستقلال المجيد",
        content: "الاستاذ التروزي السالك يشارك في تنشيط الندوة العلمية التي نظمت بمناسبة الذكرى 70 لعيد الاستقلال المجيد وذلك يوم الثلاثاء 18 نونبر 2025 بالقاعة متعددة الوسائط بمدينة بوجدور.",
        images: ["images/584292894_1466055485524031_6047648873136734253_n.jpg",
            "images/583944520_1466055498857363_1900660150657517659_n.jpg",
            "images/584288150_1466055478857365_9036668615109234785_n.jpg"
        ],
        status: 'approved',
        authorRole: 'teacher'
    },
    {
        id: 3,
        date: "20/11/2025",
        category: "الرياضة المدرسية",
        title: "نتائج مشرفة لفرق ثانوية احمد بن محمد الراشدي",
        content: `نتائج مشرفة لفرق ثانوية احمد بن محمد الراشدي التأهيلة في الدوري الكروي المدرسي الذي نظمته المديرية الإقليمية بوجدور.
        3 تتويجات من اصل 4 مشاركات:
        - المرتبة الاولى في كرة اليد ذكور
        - المرتبة الثانية في كرة السلة اناث
        - المرتبة الثالتة في كرة القدم اناث
        
        شكرا جزيلا لاطرنا وتلاميذنا وهنيئا لفرقنا.`,
        images: ["images/586181028_1467729198689993_8475410681451051360_n.jpg",
            "images/584905211_1467728938690019_3552516716698440663_n.jpg",

        ],
        status: 'approved',
        authorRole: 'admin'
    },
    {
        id: 4,
        date: "14/11/2025",
        category: "أندية تربوية",
        title: "نادي الفكر والإبداع يستضيف جمعية ولاد البلاد",
        content: `في إطار برنامج عمله السنوي نادي الفكر والإبداع برئاسة الاستاذ حادق محمد يستضيف اعضاء جمعية ولاد البلاد للفن والمسرح.
        ورشات تدريبية في مجال المسرح لفائدة اعضاء النادي.
        رئيس النادي: الاستاذ حادق محمد.`,
        images: ["images/581673776_1462519092544337_7680896973695501638_n.jpg",
            "images/581045741_1462519342544312_2688179507374547915_n.jpg",
            "images/584424139_1462519109211002_6662807436016128136_n.jpg"
        ],
        status: 'approved',
        authorRole: 'teacher'

    },
    {
        id: 5,
        date: "27/11/2025",
        category: "فعاليات",
        title: "تكريم الاستاذ الزين سعيد بحفل وداع مهني",
        content:'وبحضور السيد رئيس جمعية أمهات وآباء وأولياء أمور تلاميذ المؤسسة؛نظم الطاقم الإداري والتقني واعوان الخدمة حفل التكريم والشكر والتنويه على شرف السيد الحارس العام المقتدر الاستاذ الزين سعيد',
        images : ["images/591405046_1474098534719726_3630455329821383349_n.jpg",
            "images/590249537_1474098544719725_2822162786173588717_n.jpg",
            "images/591405046_1474098534719726_3630455329821383349_n.jpg",
            "images/591405642_1474098594719720_2056638756125433707_n.jpg"
        ],
        status: 'approved',
        authorRole: 'teacher'
    },



];

// --- Lightbox Component ---
const Lightbox = ({ src, onClose }: { src: string; onClose: () => void }) => {
  return (
    <div className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center animate-fade-in" onClick={onClose}>
      <button className="absolute top-4 right-4 text-white p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors" onClick={onClose}>
        <X size={32} />
      </button>
      <img src={src} alt="Full Screen" className="max-h-[95vh] max-w-[95vw] object-contain rounded shadow-2xl" onClick={(e) => e.stopPropagation()} />
    </div>
  );
};

// --- Post Detail Component ---
const PostDetail = ({ post, onBack, language }: { post: BlogPost; onBack: () => void; language: Language }) => {
    const isRTL = language === 'ar';
    return (
        <div className={`max-w-5xl mx-auto py-12 px-4 animate-fade-in ${isRTL ? 'text-right' : 'text-left'}`} dir={isRTL ? 'rtl' : 'ltr'}>
            <button onClick={onBack} className="flex items-center gap-2 text-school-blue font-bold mb-8 hover:underline text-sm uppercase tracking-wide">
               {isRTL ? <ChevronRight size={18} /> : <ChevronLeft size={18} />} 
               {isRTL ? 'العودة للرئيسية' : 'Retour à l\'accueil'}
            </button>
            
            <div className="bg-white rounded-xl shadow-soft border border-gray-100 p-8 md:p-12">
                <div className="mb-8">
                    <span className="inline-block px-3 py-1 bg-school-gold/10 text-school-gold rounded-full text-xs font-bold mb-4 uppercase tracking-wider border border-school-gold/20">{post.category}</span>
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">{post.title}</h1>
                    
                    <div className="flex flex-wrap items-center gap-6 text-gray-500 text-sm font-medium border-b border-gray-100 pb-8">
                        <div className="flex items-center gap-2"><Calendar size={16} className="text-school-blue" /> {post.date}</div>
                        <div className="flex items-center gap-2">
                            <User size={16} className="text-school-blue" /> 
                            <span className="text-gray-700">
                                {post.authorRole === 'admin' ? 'Abderahmane Zahiry (Admin)' : (post.authorRole === 'nadir' ? 'Surveillant' : 'Professeur')}
                            </span>
                            {post.authorRole === 'admin' && (
                                <a href="https://abderahmane.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-xs bg-gray-100 px-2 py-1 rounded ml-2 hover:bg-school-blue hover:text-white transition-colors">
                                    Portfolio
                                </a>
                            )}
                        </div>
                    </div>
                </div>

                <div className="prose prose-lg max-w-none text-gray-700 font-normal mb-10 whitespace-pre-line leading-relaxed">
                    {post.content}
                </div>

                {post.images.length > 0 && (
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {post.images.map((img, idx) => (
                            <div key={idx} className="rounded-lg overflow-hidden border border-gray-200 shadow-sm">
                                <img src={img} alt={`Detail ${idx}`} className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500" />
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

// --- Contact Component ---
const Contact = ({ language }: { language: Language }) => {
    const isRTL = language === 'ar';
    return (
        <div className="animate-fade-in py-20 bg-gray-50 min-h-[60vh] flex flex-col items-center justify-center text-center px-4" dir={isRTL ? 'rtl' : 'ltr'}>
            <div className="bg-white p-12 rounded-2xl shadow-elegant border border-gray-200 max-w-3xl w-full">
                <h1 className="text-3xl font-bold text-gray-900 mb-6">{isRTL ? 'اتصل بنا' : 'Contactez-nous'}</h1>
                <p className="text-lg text-gray-600 mb-10 max-w-xl mx-auto">
                    {isRTL ? 'نسعد بتواصلكم معنا عبر الهاتف أو البريد الإلكتروني للإجابة على استفساراتكم' : 'Nous sommes à votre écoute pour toute question ou information.'}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                    <div className={`flex items-center gap-4 text-gray-700 bg-gray-50 p-6 rounded-xl border border-gray-200 hover:border-school-blue transition-colors ${isRTL ? 'flex-row-reverse text-right' : ''}`}>
                        <div className="p-3 bg-white rounded-full shadow-sm text-school-blue"><Printer size={20} /></div>
                        <div>
                            <div className="text-xs text-gray-400 font-bold uppercase">Fax</div>
                            <div className="font-bold">0528896371</div>
                        </div>
                    </div>
                     <div className={`flex items-center gap-4 text-gray-700 bg-gray-50 p-6 rounded-xl border border-gray-200 hover:border-school-blue transition-colors ${isRTL ? 'flex-row-reverse text-right' : ''}`}>
                         <div className="p-3 bg-white rounded-full shadow-sm text-school-blue"><Printer size={20} /></div>
                        <div>
                            <div className="text-xs text-gray-400 font-bold uppercase">Mobile</div>
                            <div className="font-bold">+212 61900387</div>
                        </div>
                    </div>
                    <div className={`flex items-center gap-4 text-gray-700 bg-gray-50 p-6 rounded-xl border border-gray-200 hover:border-school-blue transition-colors ${isRTL ? 'flex-row-reverse text-right' : ''}`}>
                        <div className="p-3 bg-white rounded-full shadow-sm text-school-blue"><User size={20} /></div>
                        <div>
                            <div className="text-xs text-gray-400 font-bold uppercase">Email</div>
                            <div className="font-bold">lyceerachidi@gmail.com</div>
                        </div>
                    </div>
                    <div className={`flex items-center gap-4 text-gray-700 bg-gray-50 p-6 rounded-xl border border-gray-200 hover:border-school-blue transition-colors ${isRTL ? 'flex-row-reverse text-right' : ''}`}>
                         <div className="p-3 bg-white rounded-full shadow-sm text-school-blue"><Calendar size={20} /></div>
                        <div>
                            <div className="text-xs text-gray-400 font-bold uppercase">Adresse</div>
                            <div className="font-bold">Cite Administrative Boujdour</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Page>('home');
  const [language, setLanguage] = useState<Language>('ar'); // Default to Arabic
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [posts, setPosts] = useState<BlogPost[]>(initialPosts);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  const handlePostClick = (post: BlogPost) => {
      setSelectedPost(post);
      setActiveTab('post-detail');
  };

  // Filter posts for Home Page (Only Approved)
  const visiblePosts = posts.filter(p => p.status === 'approved');

  const renderPage = () => {
    switch (activeTab) {
      case 'home':
        return <Home setPage={setActiveTab} language={language} posts={visiblePosts} onPostClick={handlePostClick} onImageClick={setLightboxImage} />;
      case 'admissions':
        return <Admissions />;
      case 'contact':
        return <Contact language={language} />;
      case 'staff':
        return <Staff language={language} onImageClick={setLightboxImage} />;
      case 'student-voice':
        return <StudentVoice language={language} />;
      case 'calculator':
        return <BacSimulator language={language} />;
      case 'post-detail':
        return selectedPost ? <PostDetail post={selectedPost} onBack={() => setActiveTab('home')} language={language} /> : <Home setPage={setActiveTab} language={language} posts={visiblePosts} onPostClick={handlePostClick} onImageClick={setLightboxImage} />;
      default:
        return <Home setPage={setActiveTab} language={language} posts={visiblePosts} onPostClick={handlePostClick} onImageClick={setLightboxImage} />;
    }
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans text-gray-900 bg-gray-50 selection:bg-school-gold selection:text-white ${language === 'ar' ? 'font-sans' : ''}`}>
      <Header 
        activeTab={activeTab === 'post-detail' ? 'home' : activeTab} 
        setActiveTab={setActiveTab} 
        language={language} 
        setLanguage={setLanguage} 
      />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer setPage={setActiveTab} />
      <Chatbot />
      
      {lightboxImage && (
          <Lightbox src={lightboxImage} onClose={() => setLightboxImage(null)} />
      )}
    </div>
  );
};

export default App;