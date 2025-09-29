import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

// Language translations
const translations = {
  en: {
    // Header
    home: 'Home',
    sports: 'Sports',
    about: 'About',
    contact: 'Contact',
    login: 'Login',
    register: 'Register',
    dashboard: 'Dashboard',
    logout: 'Logout',
    
    // Sports Category
    sportsCategories: 'Sports Categories',
    exploreDescription: 'Explore different sports and their specific assessment tests designed by SAI experts',
    allSports: 'All Sports',
    learnMore: 'Learn More',
    startAssessment: 'Start Assessment',
    registerToStart: 'Register to Start',
    
    // Modal Content
    overview: 'Overview',
    keySkillsRequired: 'Key Skills Required',
    trainingTips: 'Training Tips',
    careerOpportunities: 'Career Opportunities',
    requirements: 'Requirements',
    gettingStarted: 'Getting Started',
    physical: 'Physical',
    mental: 'Mental',
    technical: 'Technical',
    backToSports: 'Back to Sports',
    
    // Common
    readyToShowcase: 'Ready to Showcase Your Talent?',
    joinThousands: 'Join thousands of athletes who are already using our platform to get discovered by SAI',
    registerNow: 'Register Now',
    siteName: 'SAI Talent',
    trainingRecommendationsNav: 'Training Recommendations',
    regionalAnalyticsNav: 'Regional Analytics',
    helpFaqNav: 'Help & FAQ',
    selectLanguage: 'Select Language',

    // How It Works
    howItWorks: 'How It Works',
    howItWorks_step1_title: 'Choose Your Sport',
    howItWorks_step1_desc: 'Select the sport category that matches your specialization or interest',
    howItWorks_step2_title: 'Record Your Performance',
    howItWorks_step2_desc: 'Use your smartphone to record the required fitness tests following our guidelines',
    howItWorks_step3_title: 'AI Analysis',
    howItWorks_step3_desc: 'Our AI system analyzes your video for accuracy, form, and performance metrics',
    howItWorks_step4_title: 'Get Results',
    howItWorks_step4_desc: 'Receive detailed performance analysis, benchmarking, and improvement suggestions',

    // Help & Support Center
    helpSupportCenter: 'Help & Support Center',
    helpSubtitle: 'Everything you need to know about recording and uploading your sports assessments',
    videoRecordingGuide: 'Video Recording Guide',
    frequentlyAskedQuestions: 'Frequently Asked Questions',
    troubleshooting: 'Troubleshooting',
    contactSupport: 'Contact Support',
    troubleshootingSubtitle: 'Solutions to the most common problems athletes encounter',
    followSteps: 'Follow these steps to record perfect assessment videos',
    whatToDo: 'What to do:',
    proTips: 'Pro Tips:',
    quickChecklist: 'Quick Pre-Recording Checklist',
    searchFaqsPlaceholder: 'Search FAQs...',
    noFaqsFound: 'No FAQs found matching your search. Try different keywords or browse all categories.'
    ,
    // Help checklist items
    goodLightingSetup: 'Good lighting setup',
    clearMovementSpace: 'Clear movement space',
    devicePositionedCorrectly: 'Device positioned correctly',
    appropriateClothing: 'Appropriate clothing',
    stableInternetConnection: 'Stable internet connection',
    practicedTheMovements: 'Practiced the movements'
    ,
    // Contact/support labels
    liveChat: 'Live Chat',
    emailSupport: 'Email Support',
    whatsappSupport: 'WhatsApp Support',
    available: 'Available',
    responseWithin: 'Response within',
    startChat: 'Start Chat',
    sendEmail: 'Send Email',
    messageUs: 'Message Us',
    contactHoursChat: '9 AM - 6 PM IST',
    contactHoursWhatsApp: '10 AM - 5 PM IST',
    sendUsMessage: 'Send us a message',
    yourName: 'Your Name',
    emailAddress: 'Email Address',
    issueCategory: 'Issue Category',
    selectCategory: 'Select a category',
    describeIssue: 'Describe your issue',
    submit: 'Send Message',
  },
  
  hi: {
    // Header
    home: 'होम',
    sports: 'खेल',
    about: 'हमारे बारे में',
    contact: 'संपर्क',
    login: 'लॉगिन',
    register: 'पंजीकरण',
    dashboard: 'डैशबोर्ड',
    logout: 'लॉगआउट',
    
    // Sports Category
    sportsCategories: 'खेल श्रेणियां',
    exploreDescription: 'SAI विशेषज्ञों द्वारा डिज़ाइन किए गए विभिन्न खेलों और उनके विशिष्ट मूल्यांकन परीक्षणों का अन्वेषण करें',
    allSports: 'सभी खेल',
    learnMore: 'और जानें',
    startAssessment: 'मूल्यांकन शुरू करें',
    registerToStart: 'शुरू करने के लिए पंजीकरण करें',
    
    // Modal Content
    overview: 'अवलोकन',
    keySkillsRequired: 'आवश्यक मुख्य कौशल',
    trainingTips: 'प्रशिक्षण सुझाव',
    careerOpportunities: 'करियर के अवसर',
    requirements: 'आवश्यकताएं',
    gettingStarted: 'शुरुआत करना',
    physical: 'शारीरिक',
    mental: 'मानसिक',
    technical: 'तकनीकी',
    backToSports: 'खेलों पर वापस जाएं',
    
    // Common
    readyToShowcase: 'अपनी प्रतिभा दिखाने के लिए तैयार हैं?',
    joinThousands: 'हजारों एथलीटों में शामिल हों जो पहले से ही SAI द्वारा खोजे जाने के लिए हमारे प्लेटफॉर्म का उपयोग कर रहे हैं',
    registerNow: 'अभी पंजीकरण करें',
    siteName: 'SAI टैलेंट',
    trainingRecommendationsNav: 'प्रशिक्षण अनुशंसाएँ',
    regionalAnalyticsNav: 'क्षेत्रीय विश्लेषण',
    helpFaqNav: 'सहायता और प्रश्न',
    selectLanguage: 'भाषा चुनें',

    // How It Works
    howItWorks: 'यह कैसे काम करता है',
    howItWorks_step1_title: 'अपना खेल चुनें',
    howItWorks_step1_desc: 'अपने विशेषज्ञता या रुचि के अनुसार खेल श्रेणी चुनें',
    howItWorks_step2_title: 'अपना प्रदर्शन रिकॉर्ड करें',
    howItWorks_step2_desc: 'हमारे दिशानिर्देशों का पालन करते हुए आवश्यक फिटनेस परीक्षण रिकॉर्ड करने के लिए अपने स्मार्टफोन का उपयोग करें',
    howItWorks_step3_title: 'एआई विश्लेषण',
    howItWorks_step3_desc: 'हमारी एआई प्रणाली आपके वीडियो का शुद्धता, फॉर्म और प्रदर्शन मीट्रिक्स के लिए विश्लेषण करती है',
    howItWorks_step4_title: 'परिणाम प्राप्त करें',
    howItWorks_step4_desc: 'विस्तृत प्रदर्शन विश्लेषण, बेंचमार्किंग और सुधार सुझाव प्राप्त करें',

    // Help & Support Center
    helpSupportCenter: 'सहायता और समर्थन केंद्र',
    helpSubtitle: 'खेल मूल्यांकन वीडियो रिकॉर्ड और अपलोड करने के बारे में आपको जो कुछ भी जानने की आवश्यकता है',
    videoRecordingGuide: 'वीडियो रिकॉर्डिंग गाइड',
    frequentlyAskedQuestions: 'अक्सर पूछे जाने वाले प्रश्न',
    troubleshooting: 'समस्या निवारण',
    contactSupport: 'सहायता से संपर्क करें',
    troubleshootingSubtitle: 'एथलीटों द्वारा सामना की जाने वाली आम समस्याओं के समाधान',
    followSteps: 'सही मूल्यांकन वीडियो रिकॉर्ड करने के लिए इन चरणों का पालन करें',
    whatToDo: 'क्या करें:',
    proTips: 'प्रो टिप्स:',
    quickChecklist: 'त्वरित प्री-रिकॉर्डिंग चेकलिस्ट',
    searchFaqsPlaceholder: 'FAQ खोजें...',
    noFaqsFound: 'आपकी खोज से मेल खाते कोई प्रश्न नहीं मिले। अलग कीवर्ड आज़माएँ या सभी श्रेणियाँ ब्राउज़ करें।'
    ,
    // Help checklist items
    goodLightingSetup: 'अच्छी लाइटिंग सेटअप',
    clearMovementSpace: 'साफ़ मूवमेंट स्पेस',
    devicePositionedCorrectly: 'डिवाइस सही स्थिति में',
    appropriateClothing: 'उपयुक्त कपड़े',
    stableInternetConnection: 'स्थिर इंटरनेट कनेक्शन',
    practicedTheMovements: 'आंदोलनों का अभ्यास किया'
    ,
    // Contact/support labels
    liveChat: 'लाइव चैट',
    emailSupport: 'ईमेल सहायता',
    whatsappSupport: 'व्हाट्सऐप सहायता',
    available: 'उपलब्ध',
    responseWithin: 'उत्तर समय',
    startChat: 'चैट शुरू करें',
    sendEmail: 'ईमेल भेजें',
    messageUs: 'संदेश भेजें',
    contactHoursChat: 'सुबह 9 बजे - शाम 6 बजे (IST)',
    contactHoursWhatsApp: 'सुबह 10 बजे - शाम 5 बजे (IST)',
    sendUsMessage: 'हमें संदेश भेजें',
    yourName: 'आपका नाम',
    emailAddress: 'ईमेल पता',
    issueCategory: 'समस्या श्रेणी',
    selectCategory: 'श्रेणी चुनें',
    describeIssue: 'अपनी समस्या का वर्णन करें',
    submit: 'संदेश भेजें',
  },
  
  ta: {
    // Header
    home: 'முகப்பு',
    sports: 'விளையாட்டு',
    about: 'எங்களைப் பற்றி',
    contact: 'தொடர்பு',
    login: 'உள்நுழைவு',
    register: 'பதிவு',
    dashboard: 'டாஷ்போர்டு',
    logout: 'வெளியேறு',
    
    // Sports Category
    sportsCategories: 'விளையாட்டு வகைகள்',
    exploreDescription: 'SAI நிபுணர்களால் வடிவமைக்கப்பட்ட பல்வேறு விளையாட்டுகள் மற்றும் அவற்றின் குறிப்பிட்ட மதிப்பீட்டு சோதனைகளை ஆராயுங்கள்',
    allSports: 'அனைத்து விளையாட்டுகள்',
    learnMore: 'மேலும் அறிய',
    startAssessment: 'மதிப்பீட்டைத் தொடங்கு',
    registerToStart: 'தொடங்க பதிவு செய்யுங்கள்',
    
    // Modal Content
    overview: 'கண்ணோட்டம்',
    keySkillsRequired: 'தேவையான முக்கிய திறன்கள்',
    trainingTips: 'பயிற்சி குறிப்புகள்',
    careerOpportunities: 'தொழில் வாய்ப்புகள்',
    requirements: 'தேவைகள்',
    gettingStarted: 'தொடங்குதல்',
    physical: 'உடல்',
    mental: 'மன',
    technical: 'தொழில்நுட்ப',
    backToSports: 'விளையாட்டுகளுக்குத் திரும்பு',
    
    // Common
    readyToShowcase: 'உங்கள் திறமையை வெளிப்படுத்த தயாரா?',
    joinThousands: 'SAI ஆல் கண்டுபிடிக்கப்படுவதற்காக எங்கள் தளத்தைப் பயன்படுத்தும் ஆயிரக்கணக்கான விளையாட்டு வீரர்களுடன் சேருங்கள்',
    registerNow: 'இப்போது பதிவு செய்யுங்கள்'
  },
  
  te: {
    // Header
    home: 'హోమ్',
    sports: 'క్రీడలు',
    about: 'మా గురించి',
    contact: 'సంప్రదింపు',
    login: 'లాగిన్',
    register: 'నమోదు',
    dashboard: 'డాష్‌బోర్డ్',
    logout: 'లాగ్ అవుట్',
    
    // Sports Category
    sportsCategories: 'క్రీడా వర్గాలు',
    exploreDescription: 'SAI నిపుణులచే రూపొందించబడిన వివిధ క్రీడలు మరియు వాటి నిర్దిష్ట మూల్యాంకన పరీక్షలను అన్వేషించండి',
    allSports: 'అన్ని క్రీడలు',
    learnMore: 'మరింత తెలుసుకోండి',
    startAssessment: 'మూల్యాంకనను ప్రారంభించండి',
    registerToStart: 'ప్రారంభించడానికి నమోదు చేసుకోండి',
    
    // Modal Content
    overview: 'అవలోకనం',
    keySkillsRequired: 'అవసరమైన ముఖ్య నైపుణ్యాలు',
    trainingTips: 'శిక్షణ చిట్కాలు',
    careerOpportunities: 'కెరీర్ అవకాశాలు',
    requirements: 'అవసరాలు',
    gettingStarted: 'ప్రారంభించడం',
    physical: 'శారీరక',
    mental: 'మానసిక',
    technical: 'సాంకేతిక',
    backToSports: 'క్రీడలకు తిరిగి వెళ్ళండి',
    
    // Common
    readyToShowcase: 'మీ ప్రతిభను ప్రదర్శించడానికి సిద్ధంగా ఉన్నారా?',
    joinThousands: 'SAI చేత కనుగొనబడటానికి మా ప్లాట్‌ఫారమ్‌ను ఇప్పటికే ఉపయోగిస్తున్న వేలాది మంది అథ్లెట్లతో చేరండి',
    registerNow: 'ఇప్పుడే నమోదు చేసుకోండి'
  }
};

// Language configurations
const languages = [
  {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    flag: '🇺🇸',
    direction: 'ltr'
  },
  {
    code: 'hi',
    name: 'Hindi',
    nativeName: 'हिन्दी',
    flag: '🇮🇳',
    direction: 'ltr'
  },
  {
    code: 'ta',
    name: 'Tamil',
    nativeName: 'தமிழ்',
    flag: '🇮🇳',
    direction: 'ltr'
  },
  {
    code: 'te',
    name: 'Telugu',
    nativeName: 'తెలుగు',
    flag: '🇮🇳',
    direction: 'ltr'
  }
];

export const LanguageProvider = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState('en');

  // Load saved language from localStorage on component mount
  useEffect(() => {
    const savedLanguage = localStorage.getItem('selectedLanguage');
    if (savedLanguage && translations[savedLanguage]) {
      setCurrentLanguage(savedLanguage);
    }
  }, []);

  // Update document direction when language changes
  useEffect(() => {
    const language = languages.find(lang => lang.code === currentLanguage);
    if (language) {
      document.documentElement.dir = language.direction;
      document.documentElement.lang = language.code;
    }
  }, [currentLanguage]);

  const changeLanguage = (languageCode) => {
    if (translations[languageCode]) {
      setCurrentLanguage(languageCode);
      localStorage.setItem('selectedLanguage', languageCode);
    }
  };

  const t = (key) => {
    return translations[currentLanguage]?.[key] || translations.en[key] || key;
  };

  const getCurrentLanguage = () => {
    return languages.find(lang => lang.code === currentLanguage) || languages[0];
  };

  const value = {
    currentLanguage,
    changeLanguage,
    t,
    languages,
    getCurrentLanguage,
    translations
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export default LanguageContext;
