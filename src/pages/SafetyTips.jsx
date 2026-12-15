
import React, { useState } from 'react';
import { Search, Bookmark } from 'lucide-react';
import SafetyCard from '../components/SafetyCard';
import { useLanguage } from '../utils/useLanguage';

function SafetyTips() {
  const { language, t } = useLanguage();

  const tipsData = {
    en: [
      { id: 1, title: "Stay Aware of Surroundings", description: "Avoid distractions such as keeping headphones on high volume or staring continuously at your phone when walking in unfamiliar or quiet areas." },
      { id: 2, title: "Keep Your Phone Charged", description: "Always ensure your mobile phone has sufficient battery charge and carry a portable power bank when going outside for extended periods." },
      { id: 3, title: "Share Trip Details", description: "When taking a cab or public transit late at night, share your live location or vehicle details with a trusted family member or friend." },
      { id: 4, title: "Trust Your Instincts", description: "If a location, person, or situation feels uncomfortable or unsafe, leave immediately and head toward a well-lit, populated public space." },
      { id: 5, title: "Secure Personal Data Online", description: "Avoid posting your real-time location or daily routine schedules publicly on social media platforms to maintain digital privacy." },
      { id: 6, title: "Keep Emergency Contacts Accessible", description: "Save emergency helpline numbers on speed dial and familiarize yourself with basic quick-access safety features on your smartphone." },
      { id: 7, title: "Plan Routes in Advance", description: "Before traveling to new locations, research safe commute options, well-lit pathways, and nearby public transit points beforehand." },
      { id: 8, title: "Stay Confident & Assertive", description: "Walk with a confident posture and maintain clear body language. Assertiveness often deters unwanted attention in public settings." },
      { id: 9, title: "Carry a Personal Safety Alarm", description: "Keep a loud whistle, personal safety alarm, or authorized self-defense tool like pepper spray in an easily reachable pocket for quick access." },
      { id: 10, title: "Verify Ride & Driver Details", description: "Before boarding any cab or rideshare, match the vehicle registration number and driver details with the app, and check that child locks are off." },
      { id: 11, title: "Secure Doors & Entryways", description: "Lock your doors immediately after entering your home or vehicle, and always verify visitors through a peephole or intercom before opening." },
      { id: 12, title: "Identify Safe Havens Along Routes", description: "Take note of 24-hour pharmacies, hospitals, police booths, and busy shops along your regular commute where you can seek immediate help if needed." }
    ],

    hi: [
      { id: 1, title: "आस-पास के माहौल के प्रति सजग रहें", description: "अनजान या शांत इलाकों में चलते समय हेडफ़ोन की तेज़ आवाज़ या लगातार फ़ोन देखने जैसे विकर्षणों से बचें।" },
      { id: 2, title: "अपना फोन हमेशा चार्ज रखें", description: "सुनिश्चित करें कि आपके मोबाइल फोन में पर्याप्त चार्ज है और लंबी यात्राओं में पोर्टेबल पावर बैंक साथ रखें।" },
      { id: 3, title: "यात्रा का विवरण साझा करें", description: "देर रात कैब या सार्वजनिक वाहन लेते समय किसी विश्वसनीय परिजन के साथ अपनी लाइव लोकेशन साझा करें।" },
      { id: 4, title: "अपनी अंतरात्मा पर भरोसा रखें", description: "यदि कोई स्थान या व्यक्ति असहज या असुरक्षित लगे, तो तुरंत वहां से हटकर भीड़भाड़ वाली जगह पर जाएं।" },
      { id: 5, title: "व्यक्तिगत डेटा ऑनलाइन सुरक्षित रखें", description: "डिजिटल गोपनीयता बनाए रखने के लिए सोशल मीडिया पर अपनी रीयल-टाइम लोकेशन सार्वजनिक रूप से पोस्ट न करें।" },
      { id: 6, title: "आपातकालीन संपर्क तुरंत सुलभ रखें", description: "आपातकालीन हेल्पलाइन नंबरों को स्पीड डायल पर रखें और स्मार्टफोन के सुरक्षा फीचर्स से परिचित हों।" },
      { id: 7, title: "रास्तों की पहले से योजना बनाएं", description: "नए स्थानों पर जाने से पहले सुरक्षित आवागमन विकल्पों, अच्छी रोशनी वाले रास्तों और पारगमन बिंदुओं की जांच करें।" },
      { id: 8, title: "आत्मविश्वासी और स्पष्ट रहें", description: "आत्मविश्वास के साथ चलें और स्पष्ट बॉडी लैंग्वेज रखें। दृढ़ता अक्सर अवांछित ध्यान को रोकती है।" },
      { id: 9, title: "व्यक्तिगत सुरक्षा अलार्म साथ रखें", description: "आपात स्थिति में तुरंत उपयोग के लिए एक तेज़ सीटी, व्यक्तिगत सुरक्षा अलार्म या अधिकृत पेपर स्प्रे आसानी से मिलने वाली जेब में रखें।" },
      { id: 10, title: "कैब और ड्राइवर का विवरण जांचें", description: "किसी भी कैब में बैठने से पहले ऐप पर वाहन नंबर और ड्राइवर का विवरण मिलान करें, और जांचें कि चाइल्ड लॉक बंद हो।" },
      { id: 11, title: "दरवाजे और प्रवेश द्वार सुरक्षित रखें", description: "घर या वाहन में प्रवेश करने के तुरंत बाद दरवाजे लॉक करें और खोलने से पहले पीपहोल या इंटरकॉम से आगंतुक की पुष्टि करें।" },
      { id: 12, title: "रास्ते में सुरक्षित स्थानों की पहचान रखें", description: "अपने नियमित मार्ग पर 24 घंटे खुले रहने वाले मेडिकल स्टोर, अस्पताल, पुलिस बूथ और व्यस्त दुकानों की जानकारी रखें ताकि जरूरत पड़ने पर मदद मिल सके।" }
    ],

    pa: [
      { id: 1, title: "ਆਪਣੇ ਆਲੇ-ਦੁਆਲੇ ਪ੍ਰਤੀ ਸੁਚੇਤ ਰਹੋ", description: "ਅਣਜਾਣ ਜਾਂ ਸ਼ਾਂਤ ਥਾਵਾਂ 'ਤੇ ਚੱਲਦੇ ਸਮੇਂ ਹੈੱਡਫ਼ੋਨ ਦੀ ਉੱਚੀ ਆਵਾਜ਼ ਜਾਂ ਫ਼ੋਨ 'ਤੇ ਲਗਾਤਾਰ ਧਿਆਨ ਦੇਣ ਤੋਂ ਬਚੋ।" },
      { id: 2, title: "ਆਪਣਾ ਫ਼ੋਨ ਚਾਰਜ ਰੱਖੋ", description: "ਹਮੇਸ਼ਾ ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਤੁਹਾਡੇ ਮੋਬਾਈਲ ਫ਼ੋਨ ਵਿੱਚ ਲੋੜੀਂਦੀ ਬੈਟਰੀ ਹੈ ਅਤੇ ਪਾਵਰ ਬੈਂਕ ਨਾਲ ਰੱਖੋ।" },
      { id: 3, title: "ਸਫ਼ਰ ਦੇ ਵੇਰਵੇ ਸਾਂਝੇ ਕਰੋ", description: "ਦੇਰ ਰਾਤ ਕੈਬ ਜਾਂ ਜਨਤਕ ਆਵਾਜਾਈ ਲੈਂਦੇ ਸਮੇਂ ਆਪਣੇ ਪਰਿਵਾਰ ਨਾਲ ਲਾਈਵ ਲੋਕੇਸ਼ਨ ਸਾਂਝੀ ਕਰੋ।" },
      { id: 4, title: "ਆਪਣੀ ਅੰਦਰੂਨੀ ਆਵਾਜ਼ 'ਤੇ ਭਰੋਸਾ ਕਰੋ", description: "ਜੇਕਰ ਕੋਈ ਥਾਂ ਜਾਂ ਵਿਅਕਤੀ ਅਸੁਰੱਖਿਅਤ ਜਾਪੇ, ਤਾਂ ਤੁਰੰਤ ਰੌਸ਼ਨੀ ਅਤੇ ਭੀੜ ਵਾਲੀ ਥਾਂ ਵੱਲ ਜਾਓ।" },
      { id: 5, title: "ਆਨਲਾਈਨ ਨਿੱਜੀ ਡੇਟਾ ਸੁਰੱਖਿਅਤ ਰੱਖੋ", description: "ਸੋਸ਼ਲ ਮੀਡੀਆ 'ਤੇ ਆਪਣੀ ਲਾਈਵ ਲੋਕੇਸ਼ਨ ਜਾਂ ਰੋਜ਼ਾਨਾ ਰੁਟੀਨ ਸਾਂਝੀ ਕਰਨ ਤੋਂ ਬਚੋ।" },
      { id: 6, title: "ਐਮਰਜੈਂਸੀ ਸੰਪਰਕ ਤੁਰੰਤ ਉਪਲਬਧ ਰੱਖੋ", description: "ਐਮਰਜੈਂਸੀ ਨੰਬਰ ਸਪੀਡ ਡਾਇਲ 'ਤੇ ਰੱਖੋ ਅਤੇ ਫ਼ੋਨ ਦੇ ਸੁਰੱਖਿਆ ਫੀਚਰਾਂ ਦੀ ਵਰਤੋਂ ਸਿੱਖੋ।" },
      { id: 7, title: "ਪਹਿਲਾਂ ਤੋਂ ਰੂਟਾਂ ਦੀ ਯੋਜਨਾ ਬਣਾਓ", description: "ਨਵੀਆਂ ਥਾਵਾਂ 'ਤੇ ਜਾਣ ਤੋਂ ਪਹਿਲਾਂ ਸੁਰੱਖਿਅਤ ਰਸਤਿਆਂ ਅਤੇ ਰੌਸ਼ਨੀ ਵਾਲੇ ਮਾਰਗਾਂ ਬਾਰੇ ਪਤਾ ਕਰੋ।" },
      { id: 8, title: "ਆਤਮਵਿਸ਼ਵਾਸ ਅਤੇ ਦ੍ਰਿੜ੍ਹ ਰਹੋ", description: "ਆਤਮਵਿਸ਼ਵਾਸ ਨਾਲ ਚੱਲੋ ਅਤੇ ਸਪਸ਼ਟ ਸਰੀਰਕ ਭਾਸ਼ਾ ਰੱਖੋ। ਦ੍ਰਿੜ੍ਹਤਾ ਅਣਚਾਹੇ ਧਿਆਨ ਨੂੰ ਰੋਕਦੀ ਹੈ।" },
      { id: 9, title: "ਨਿੱਜੀ ਸੁਰੱਖਿਆ ਅਲਾਰਮ ਨਾਲ ਰੱਖੋ", description: "ਐਮਰਜੈਂਸੀ ਵਿੱਚ ਤੁਰੰਤ ਵਰਤੋਂ ਲਈ ਉੱਚੀ ਸੀਟੀ, ਨਿੱਜੀ ਸੁਰੱਖਿਆ ਅਲਾਰਮ ਜਾਂ ਅਧਿਕਾਰਤ ਪੇਪਰ ਸਪਰੇਅ ਆਸਾਨੀ ਨਾਲ ਮਿਲਣ ਵਾਲੀ ਜੇਬ ਵਿੱਚ ਰੱਖੋ।" },
      { id: 10, title: "ਕੈਬ ਅਤੇ ਡਰਾਈਵਰ ਦੇ ਵੇਰਵੇ ਜਾਂਚੋ", description: "ਕਿਸੇ ਵੀ ਕੈਬ ਵਿੱਚ ਬੈਠਣ ਤੋਂ ਪਹਿਲਾਂ ਐਪ ਨਾਲ ਗੱਡੀ ਦਾ ਨੰਬਰ ਅਤੇ ਡਰਾਈਵਰ ਦੇ ਵੇਰਵੇ ਮਿਲਾਓ, ਅਤੇ ਜਾਂਚੋ ਕਿ ਚਾਈਲਡ ਲੌਕ ਬੰਦ ਹੋਵੇ।" },
      { id: 11, title: "ਦਰਵਾਜ਼ੇ ਅਤੇ ਪ੍ਰਵੇਸ਼ ਦੁਆਰ ਸੁਰੱਖਿਅਤ ਰੱਖੋ", description: "ਘਰ ਜਾਂ ਗੱਡੀ ਵਿੱਚ ਦਾਖਲ ਹੋਣ ਤੋਂ ਤੁਰੰਤ ਬਾਅਦ ਦਰਵਾਜ਼ੇ ਲੌਕ ਕਰੋ ਅਤੇ ਖੋਲ੍ਹਣ ਤੋਂ ਪਹਿਲਾਂ ਪੀਪਹੋਲ ਜਾਂ ਇੰਟਰਕੌਮ ਰਾਹੀਂ ਵਿਅਕਤੀ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ।" },
      { id: 12, title: "ਰਸਤੇ ਵਿੱਚ ਸੁਰੱਖਿਅਤ ਥਾਵਾਂ ਦੀ ਪਛਾਣ ਰੱਖੋ", description: "ਆਪਣੇ ਰੋਜ਼ਾਨਾ ਰਸਤੇ 'ਤੇ 24 ਘੰਟੇ ਖੁੱਲ੍ਹੇ ਰਹਿਣ ਵਾਲੇ ਮੈਡੀਕਲ ਸਟੋਰ, ਹਸਪਤਾਲ, ਪੁਲਿਸ ਬੂਥ ਅਤੇ ਭੀੜ ਵਾਲੀਆਂ ਦੁਕਾਨਾਂ ਬਾਰੇ ਜਾਣਕਾਰੀ ਰੱਖੋ।" }
    ],
    es: [
      { id: 1, title: "Mantente Atenta a Tu Entorno", description: "Evita distracciones como usar auriculares a volumen alto o mirar continuamente el teléfono al caminar por zonas desconocidas o tranquilas." },
      { id: 2, title: "Mantén Tu Teléfono Cargado", description: "Asegúrate siempre de tener suficiente batería en el móvil y lleva una batería portátil cuando salgas por períodos largos." },
      { id: 3, title: "Comparte los Detalles del Viaje", description: "Al tomar un taxi o transporte público de noche, comparte tu ubicación en tiempo real o los datos del vehículo con un familiar o amigo de confianza." },
      { id: 4, title: "Confía en Tu Instinto", description: "Si un lugar, persona o situación te resulta incómoda o insegura, sal de inmediato y dirígete a un espacio público bien iluminado y concurrido." },
      { id: 5, title: "Protege Tus Datos en Línea", description: "Evita publicar tu ubicación en tiempo real o rutinas diarias de manera pública en redes sociales para cuidar tu privacidad digital." },
      { id: 6, title: "Ten Listos los Contactos de Emergencia", description: "Guarda números de emergencia en marcación rápida y familiarízate con los accesos rápidos de seguridad de tu teléfono." },
      { id: 7, title: "Planifica Tus Rutas con Anticipación", description: "Antes de ir a lugares nuevos, revisa opciones de transporte seguras, calles bien iluminadas y paradas cercanas." },
      { id: 8, title: "Camina con Seguridad y Firmeza", description: "Mantén una postura segura y lenguaje corporal claro. La firmeza suele disuadir la atención no deseada en lugares públicos." },
      { id: 9, title: "Lleva una Alarma Personal de Seguridad", description: "Guarda un silbato potente, alarma personal o herramienta autorizada de autodefensa en un bolsillo de fácil acceso." },
      { id: 10, title: "Verifica los Datos del Vehículo y Conductor", description: "Antes de subir a un taxi o viaje compartido, comprueba la matrícula y los datos del conductor en la app y verifica que el seguro infantil esté desactivado." },
      { id: 11, title: "Asegura Puertas y Accesos", description: "Cierra con llave de inmediato al entrar a tu casa o vehículo y confirma siempre quién llama antes de abrir la puerta." },
      { id: 12, title: "Identifica Puntos Seguros en Tu Ruta", description: "Ubica farmacias 24 horas, hospitales, puestos policiales y tiendas concurridas a lo largo de tu trayecto diario para pedir ayuda si la necesitas." }
    ],
    raj: [
      { id: 1, title: "आस-पास रा माहौल सूं चौकन्ना रहो", description: "अणजाण या सूनसान जगहां चालता टेम तेज आवाज में हेडफोन लगावणो या लगातार फोन देखणो टालो।" },
      { id: 2, title: "आपरौ फोन हमेसा चार्ज राखो", description: "बारै निकलता टेम पक्को करो कै थारै फोन में पूरी बैटरी है अर लंबा सफर में पावर बैंक सागै राखो।" },
      { id: 3, title: "सफर री जाणकारी साझा करो", description: "रात रा कैब या बस सूं सफर करता टेम भरोसेमंद घरवाळां या दोस्तों सागै आपरी लाइव लोकेशन शेयर करो।" },
      { id: 4, title: "आपरा मन री आवाज पर भरोसो करो", description: "जे कोई जगाह, मिनख या हालत असुरक्षित लागै तो तुरंत उठै सूं हट'र उजास अर भीड़भाड़ आळी जगाह जाओ।" },
      { id: 5, title: "ऑनलाइन निजी डेटा सुरक्षित राखो", description: "डिजिटल गोपनीयता राखण खातर सोशल मीडिया पर आपरी लाइव लोकेशन या रोज री दिनचर्या शेयर मत करो।" },
      { id: 6, title: "इमरजेंसी नंबर तुरंत तैयार राखो", description: "इमरजेंसी हेल्पलाइन नंबरां नै स्पीड डायल पर सेव राखो अर फोन रा सुरक्षा फीचर चलावणो सीखो।" },
      { id: 7, title: "रस्ता री पेहला सूं योजना बणाओ", description: "नयी जगाह जावण सूं पेहला सुरक्षित सवारी रा विकल्प, उजास आळा रस्ता अर नजदीकी बस स्टैंड देख ल्यो।" },
      { id: 8, title: "हिम्मत अर भरोसे सूं चलो", description: "पूरा आत्मविश्वास सागै चलो अर मजबूत हावभाव राखो। दृढ़ता सूं अणचाह्यो ध्यान टळै है।" },
      { id: 9, title: "निजी सुरक्षा अलार्म सागै राखो", description: "संकट रा टेम फटाफट काम लेवण खातर तेज सीटी, सुरक्षा अलार्म या अधिकृत पेपर स्प्रे हाथ लागती जेब में राखो।" },
      { id: 10, title: "कैब अर ड्राइवर री जाणकारी जांचो", description: "किसी भी कैब में बैठण सूं पेहला ऐप सूं गाड़ी रो नंबर अर ड्राइवर री जाणकारी मिलाओ, अर चाइल्ड लॉक बंद राखो।" },
      { id: 11, title: "दरवाजा अर अंदर आवण रा रास्ता बंद राखो", description: "घर या गाड़ी में घुसतां ही तुरंत दरवाजा लॉक करो अर खोलण सूं पेहला पीपहोल या इंटरकॉम सूं पक्को करो।" },
      { id: 12, title: "रस्ता में सुरक्षित जगहां री पिछाण राखो", description: "आपरा रोज रा रस्ता पर 24 घंटा खुलण आळी दवाई री दुकान, अस्पताल, पुलिस चौकी अर भीड़ आळी दुकानां रो ध्यान राखो।" }
    ]
  };

  const initialTips = tipsData[language] || tipsData.en;

  const [searchQuery, setSearchQuery] = useState('');
  const [savedTipIds, setSavedTipIds] = useState([]);

  const toggleSaveTip = (tipId) => {
    if (savedTipIds.includes(tipId)) {
      setSavedTipIds(savedTipIds.filter(id => id !== tipId));
    } else {
      setSavedTipIds([...savedTipIds, tipId]);
    }
  };

  const filteredTips = initialTips.filter((tip) =>
    tip.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tip.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const savedTipsList = initialTips.filter((tip) =>
    savedTipIds.includes(tip.id)
  );

  return (
    <div className="safety-tips-page">
      <div className="tips-header text-center">
        <div className="container">
          <h1 className="section-title">{t.safetyTips.title}</h1>
          <p className="section-subtitle">
            {t.safetyTips.subtitle}
          </p>

          <div className="search-box-wrapper">
            <Search className="search-icon" size={20} />
            <input
              type="text"
              className="search-input"
              placeholder={t.safetyTips.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />

            {searchQuery && (
              <button
                className="clear-search-btn"
                onClick={() => setSearchQuery('')}
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="container">
        <div style={{ marginBottom: '50px' }}>
          <h2 className="section-title" style={{ fontSize: '1.6rem', marginBottom: '20px' }}>
            {t.safetyTips.allTips} ({filteredTips.length})
          </h2>

          {filteredTips.length > 0 ? (
            <div className="tips-grid">
              {filteredTips.map((tip) => (
                <SafetyCard
                  key={tip.id}
                  id={tip.id}
                  title={tip.title}
                  description={tip.description}
                  isSaved={savedTipIds.includes(tip.id)}
                  onToggleSave={toggleSaveTip}
                />
              ))}
            </div>
          ) : (
            <div className="no-results-card text-center">
              <p>{t.safetyTips.noTips}</p>
            </div>
          )}
        </div>

        <div className="saved-tips-section page-section" style={{ borderTop: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
            <Bookmark size={24} style={{ color: 'var(--primary)' }} />
            <h2 className="section-title" style={{ fontSize: '1.6rem', margin: 0 }}>
              {t.safetyTips.savedTips} ({savedTipsList.length})
            </h2>
          </div>

          {savedTipsList.length > 0 ? (
            <div className="tips-grid">
              {savedTipsList.map((tip) => (
                <SafetyCard
                  key={tip.id}
                  id={tip.id}
                  title={tip.title}
                  description={tip.description}
                  isSaved={true}
                  onToggleSave={toggleSaveTip}
                />
              ))}
            </div>
          ) : (
            <div className="no-results-card text-center" style={{ padding: '30px' }}>
              <p>No saved tips yet. Click "Save Tip" on any card to bookmark it here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default SafetyTips;
