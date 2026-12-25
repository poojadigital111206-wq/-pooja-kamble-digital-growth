export const BRAND_NAME = 'Pooja Kamble';
export const FOUNDER_ROLE = 'Digital Skills & Online Learning Mentor';
export const WHATSAPP_DISPLAY = '8149771021';
export const WHATSAPP_E164 = '918149771021';
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_E164}`;

export const ASSETS = {
  mobileLearningFlatlay: '/src/assets/images/mobile_learning_flatlay_1798216198506.jpg',
  digitalWorkspaceDesk: '/src/assets/images/digital_workspace_desk_1798216199096.jpg',
} as const;

export const NAV_LINKS = [
  {label: 'संधी', href: '#opportunity'},
  {label: 'काय शिकाल', href: '#learn'},
  {label: 'कोणासाठी', href: '#who-can-join'},
  {label: 'मार्गदर्शक', href: '#founder'},
  {label: 'संपर्क', href: '#contact'},
] as const;

export interface OpportunityPoint {
  number: string;
  title: string;
  description: string;
}

export const OPPORTUNITY_POINTS: OpportunityPoint[] = [
  {
    number: '01',
    title: 'घरबसल्या शिकण्याची संधी',
    description:
      'घरातील कामे आणि कुटुंबाची जबाबदारी सांभाळून स्वतःच्या घरात आरामात नवीन कौशल्ये शिकता येतात.',
  },
  {
    number: '02',
    title: 'मोबाईलवरून Digital Skills शिकणे',
    description:
      'सुरुवातीला लॅपटॉप किंवा मोठ्या खर्चाची गरज नाही; फक्त तुमच्या स्मार्टफोनवरून संपूर्ण प्रशिक्षण घेता येते.',
  },
  {
    number: '03',
    title: 'स्वतःच्या वेळेनुसार काम करण्याची संधी',
    description:
      'सकाळी, दुपारी किंवा संध्याकाळी — तुमच्या दैनंदिन वेळापत्रकानुसार शिकण्यासाठी आणि कामासाठी वेळ काढता येतो.',
  },
  {
    number: '04',
    title: 'Beginner-friendly guidance',
    description:
      'तुम्हाला कोणताही पूर्वानुभव नसला तरी चालेल. अगदी सोप्या मराठीत, टप्प्याटप्प्याने मार्गदर्शन केले जाते.',
  },
];

export interface SkillItem {
  number: string;
  title: string;
  marathiTag: string;
  description: string;
  iconKey: 'megaphone' | 'share' | 'instagram' | 'cpu' | 'users' | 'award';
  featured?: boolean;
}

export const SKILLS_LIST: SkillItem[] = [
  {
    number: '01',
    title: 'Digital Marketing',
    marathiTag: 'ऑनलाइन मार्केटिंगची पायाभूत समज',
    description:
      'ऑनलाइन जग कसे चालते, ग्राहक कसे विचार करतात आणि डिजिटल माध्यमांचा वापर योग्य पद्धतीने कसा करावा याचे स्पष्ट प्रशिक्षण.',
    iconKey: 'megaphone',
    featured: true,
  },
  {
    number: '02',
    title: 'Social Media Marketing',
    marathiTag: 'सोशल मीडिया व्यवस्थापन',
    description:
      'विविध सोशल मीडिया प्लॅटफॉर्म्सवर सातत्यपूर्ण आणि उपयुक्त Content कसा तयार करावा व प्रेक्षकांशी कसा संवाद साधावा.',
    iconKey: 'share',
  },
  {
    number: '03',
    title: 'Instagram Growth',
    marathiTag: 'रील्स, प्रोफाईल व ऑरगॅनिक वाढ',
    description:
      'प्रोफाईलची आकर्षक मांडणी, Content Planning आणि नियमित सरावातून ऑरगॅनिक प्रेक्षक वर्ग कसा वाढवावा.',
    iconKey: 'instagram',
  },
  {
    number: '04',
    title: 'AI Tools',
    marathiTag: 'वेळ वाचवणारी आधुनिक साधने',
    description:
      'कंटेंट कल्पना, कॅप्शन्स, डिझाइन आणि दैनंदिन डिजिटल कामे जलद व सोप्या पद्धतीने करण्यासाठी AI Tools चा वापर.',
    iconKey: 'cpu',
    featured: true,
  },
  {
    number: '05',
    title: 'Online Lead Generation',
    marathiTag: 'खऱ्या ग्राहकांपर्यंत पोहोचणे',
    description:
      'सोशल मीडिया आणि डिजिटल साधनांच्या मदतीने प्रामाणिक पद्धतीने चौकशी (leads) आणि संपर्क कसे मिळवावेत.',
    iconKey: 'users',
  },
  {
    number: '06',
    title: 'Personal Branding',
    marathiTag: 'स्वतःची विश्वासार्ह ओळख',
    description:
      'स्वतःची स्वच्छ, व्यावसायिक आणि विश्वासार्ह ऑनलाइन ओळख कशी निर्माण करावी जेणेकरून लोक तुमच्यावर विश्वास ठेवतील.',
    iconKey: 'award',
  },
];

export interface AudienceGroup {
  id: string;
  label: string;
  marathiLabel: string;
  summary: string;
  routineFit: string;
}

export const AUDIENCE_GROUPS: AudienceGroup[] = [
  {
    id: 'housewives',
    label: 'Housewives',
    marathiLabel: 'गृहिणी',
    summary: 'घरातील जबाबदाऱ्या सांभाळून स्वतःसाठी नवीन कौशल्य शिकायची इच्छा असलेल्या महिला.',
    routineFit: 'दुपारच्या किंवा संध्याकाळच्या १–२ तासांत मोबाईलवरून सहज शिकता येते आणि कुटुंबाच्या वेळेवर परिणाम होत नाही.',
  },
  {
    id: 'students',
    label: 'College Students',
    marathiLabel: 'कॉलेज विद्यार्थिनी',
    summary: 'शिक्षणासोबत भविष्यासाठी उपयुक्त Digital Skills शिकणाऱ्या विद्यार्थिनी.',
    routineFit: 'कॉलेज आणि अभ्यासासोबत मोकळ्या वेळेत व्यावहारिक कौशल्ये आत्मसात करून करिअरसाठी मजबूत पाया तयार करता येतो.',
  },
  {
    id: 'job-seekers',
    label: 'Job Seekers',
    marathiLabel: 'नोकरीच्या शोधात असलेल्या महिला',
    summary: 'नवीन संधी शोधताना आजच्या काळाशी सुसंगत डिजिटल ज्ञान वाढवणाऱ्या महिला.',
    routineFit: 'Digital Marketing, Social Media आणि AI Tools ची समज तुमचा प्रोफाईल अधिक मजबूत व अद्ययावत बनवण्यास मदत करते.',
  },
  {
    id: 'working-women',
    label: 'Working Women',
    marathiLabel: 'नोकरी करणाऱ्या महिला',
    summary: 'नोकरीसोबत नवीन ऑनलाइन स्किल्स शिकून स्वतःचे पर्याय विस्तारू इच्छिणाऱ्या महिला.',
    routineFit: 'लवचिक ऑनलाइन सत्रांमुळे नोकरीच्या वेळा सांभाळून आठवड्याच्या शेवटी किंवा संध्याकाळी शिकता येते.',
  },
  {
    id: 'beginners',
    label: 'Beginners',
    marathiLabel: 'नवशिके (सुरुवात करणाऱ्या)',
    summary: 'आधी कधीच ऑनलाइन क्षेत्रात काम न केलेल्या पण प्रामाणिकपणे शिकायची तयारी असलेल्या महिला.',
    routineFit: 'प्रत्येक संकल्पना सोप्या मराठीत आणि Step-by-step समजावून सांगितली जाते, त्यामुळे कोणतीही भीती न ठेवता सुरुवात करता येते.',
  },
];

export interface WhyChooseItem {
  number: string;
  title: string;
  marathiTitle: string;
  description: string;
}

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    number: '01',
    title: 'Step-by-step guidance',
    marathiTitle: 'टप्प्याटप्प्याने मार्गदर्शन',
    description: 'कोणतीही घाई न करता, मूलभूत माहितीपासून पुढील टप्प्यांपर्यंत स्पष्ट आणि सोपे मार्गदर्शन.',
  },
  {
    number: '02',
    title: 'Online learning',
    marathiTitle: 'ऑनलाइन शिक्षणाची सोय',
    description: 'प्रवास करण्याची गरज नाही; भारतातील कोणत्याही गावातून किंवा शहरातून सहज सहभागी होता येते.',
  },
  {
    number: '03',
    title: 'Mobile-friendly training',
    marathiTitle: 'मोबाईलवरून प्रशिक्षण',
    description: 'सामान्य स्मार्टफोन आणि इंटरनेटवर चालेल अशी सोपी व व्यावहारिक शिकण्याची पद्धत.',
  },
  {
    number: '04',
    title: 'Personal support',
    marathiTitle: 'वैयक्तिक सपोर्ट',
    description: 'शिकताना येणाऱ्या अडचणी आणि शंका विचारण्यासाठी WhatsApp व थेट मार्गदर्शनाची उपलब्धता.',
  },
];

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    'नमस्कार Pooja मॅडम, मला महिलांसाठीच्या Digital Skills आणि Work From Home मार्गदर्शनाबद्दल अधिक माहिती हवी आहे.';
  const text = customMessage && customMessage.trim().length > 0 ? customMessage : defaultMsg;
  return `${WHATSAPP_LINK}?text=${encodeURIComponent(text)}`;
}
