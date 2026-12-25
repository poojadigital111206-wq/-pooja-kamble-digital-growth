import React, {useEffect, useState} from 'react';
import {
  ArrowDown,
  ArrowRight,
  Award,
  CheckCircle2,
  Cpu,
  Instagram,
  Megaphone,
  MessageCircle,
  Phone,
  Share2,
  Smartphone,
  Users,
} from 'lucide-react';
import {Header} from './components/Header';
import {FounderPhotoFrame} from './components/FounderPhotoFrame';
import {LeadForm} from './components/LeadForm';
import {WhatsAppFloatingButton} from './components/WhatsAppFloatingButton';
import {
  ASSETS,
  AUDIENCE_GROUPS,
  BRAND_NAME,
  buildWhatsAppUrl,
  FOUNDER_ROLE,
  NAV_LINKS,
  OPPORTUNITY_POINTS,
  SKILLS_LIST,
  SkillItem,
  WHATSAPP_DISPLAY,
  WHATSAPP_LINK,
  WHY_CHOOSE_ITEMS,
} from './data/content';

const PHOTO_STORAGE_KEY = 'pooja_kamble_founder_photo';

function SkillIcon({iconKey}: {iconKey: SkillItem['iconKey']}) {
  const cls = 'w-5 h-5 text-[#BE185D]';
  switch (iconKey) {
    case 'megaphone':
      return <Megaphone className={cls} aria-hidden="true" />;
    case 'share':
      return <Share2 className={cls} aria-hidden="true" />;
    case 'instagram':
      return <Instagram className={cls} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={cls} aria-hidden="true" />;
    case 'users':
      return <Users className={cls} aria-hidden="true" />;
    case 'award':
      return <Award className={cls} aria-hidden="true" />;
  }
}

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
}

const EditorialImage: React.FC<EditorialImageProps> = ({src, alt, className = ''}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FDF2F8] via-[#F9F3FC] to-[#EFE0F5] text-[#6B21A8] p-8 text-center ${className}`}
      >
        <Smartphone className="w-8 h-8 mb-3 opacity-80" aria-hidden="true" />
        <p className="text-sm font-medium">{alt}</p>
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
};

export default function App() {
  const [founderPhoto, setFounderPhoto] = useState<string | null>(() => {
    try {
      return localStorage.getItem(PHOTO_STORAGE_KEY);
    } catch {
      return null;
    }
  });
  const [activeAudienceId, setActiveAudienceId] = useState<string>(AUDIENCE_GROUPS[0].id);

  useEffect(() => {
    try {
      if (founderPhoto) {
        localStorage.setItem(PHOTO_STORAGE_KEY, founderPhoto);
      } else {
        localStorage.removeItem(PHOTO_STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota restrictions gracefully.
    }
  }, [founderPhoto]);

  const activeAudience =
    AUDIENCE_GROUPS.find((item) => item.id === activeAudienceId) ?? AUDIENCE_GROUPS[0];

  const heroWhatsAppUrl = buildWhatsAppUrl();

  return (
    <div id="top" className="min-h-screen bg-white text-[#2D1039] flex flex-col">
      <Header />

      <main className="flex-1">
        {/* 1. Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#FDF7FB] via-white to-white">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left Copy Column */}
              <div className="lg:col-span-7 flex flex-col justify-center">
                <p className="text-xs sm:text-sm font-medium text-[#6B21A8] tracking-wide mb-4">
                  <span>Women Work From Home</span>
                  <span className="mx-2 text-[#C4A6CF]" aria-hidden="true">
                    ·
                  </span>
                  <span>India</span>
                  <span className="mx-2 text-[#C4A6CF]" aria-hidden="true">
                    ·
                  </span>
                  <span>{BRAND_NAME}</span>
                </p>

                <h1
                  className="text-[#2D1039] font-normal leading-[1.2] tracking-tight"
                  style={{
                    fontSize: 'clamp(2.25rem, 4.4vw, 3.65rem)',
                    textWrap: 'balance',
                  }}
                >
                  घर सांभाळून आता स्वतःच्या स्वप्नांनाही वेळ द्या!
                </h1>

                <p className="mt-5 sm:mt-6 text-base sm:text-lg text-[#5A4366] leading-[1.7] max-w-[54ch]">
                  महिलांसाठी मोबाईलच्या माध्यमातून{' '}
                  <span className="font-semibold text-[#4A1D5E]">Digital Skills</span>{' '}
                  शिकण्याची आणि घरबसल्या कामाची संधी.
                </p>

                <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
                  <a
                    href={heroWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#BE185D] px-7 py-4 text-sm sm:text-base font-semibold text-white hover:bg-[#9D174D] transition-colors shadow-sm min-h-[50px] whitespace-nowrap"
                  >
                    <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>WhatsApp वर माहिती घ्या</span>
                  </a>

                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-3 text-sm sm:text-base font-medium text-[#6B21A8] hover:text-[#BE185D] transition-colors min-h-[44px] whitespace-nowrap"
                  >
                    <span>किंवा फॉर्म भरा</span>
                    <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>

                {/* Quiet unboxed trust strip */}
                <div className="mt-9 pt-6 border-t border-[#ECDDED] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-[#5A4366]">
                  <span>Online Learning</span>
                  <span className="text-[#C4A6CF]" aria-hidden="true">
                    ·
                  </span>
                  <span>मोबाईलवरून प्रशिक्षण</span>
                  <span className="text-[#C4A6CF]" aria-hidden="true">
                    ·
                  </span>
                  <span>Beginner-friendly Guidance</span>
                </div>
              </div>

              {/* Right Founder Portrait Column */}
              <div className="lg:col-span-5 flex flex-col">
                <FounderPhotoFrame
                  photoSrc={founderPhoto}
                  onPhotoChange={setFounderPhoto}
                  variant="hero"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. About Opportunity */}
        <section id="opportunity" className="py-16 sm:py-22 bg-white border-t border-[#F3E8F9]">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Still-life home workspace image */}
              <div className="lg:col-span-5 order-2 lg:order-1">
                <div className="overflow-hidden rounded-[2rem] border border-[#ECDDED] bg-[#FCF8FC]">
                  <EditorialImage
                    src={ASSETS.digitalWorkspaceDesk}
                    alt="स्वच्छ आणि शांत घरबसल्या काम करण्याची डिजिटल डेस्क व्यवस्था"
                    className="w-full aspect-[4/3] object-cover"
                  />
                </div>
                <p className="mt-3 text-xs text-[#7A5E87] text-center lg:text-left">
                  फक्त स्मार्टफोन आणि इंटरनेटच्या मदतीने घरूनच शिकण्याची सोपी सुरुवात.
                </p>
              </div>

              {/* Editorial numbered list */}
              <div className="lg:col-span-7 order-1 lg:order-2">
                <p className="text-xs sm:text-sm font-medium text-[#BE185D] tracking-wide mb-2">
                  About Opportunity
                </p>
                <h2
                  className="text-3xl sm:text-4xl font-normal text-[#2D1039] leading-tight tracking-tight"
                  style={{textWrap: 'balance'}}
                >
                  घर सांभाळून पुढे जाण्याची एक समजून-उमजून केलेली सुरुवात
                </h2>
                <p className="mt-3 text-base text-[#5A4366] leading-relaxed max-w-[60ch]">
                  ही कोणत्याही जादूची किंवा झटपट पैशाची योजना नाही. आजच्या डिजिटल युगात स्वतःची नवीन कौशल्ये विकसित करून आत्मविश्वासाने काम करण्याची ही एक प्रामाणिक संधी आहे.
                </p>

                <div className="mt-8 divide-y divide-[#ECDDED] border-t border-b border-[#ECDDED]">
                  {OPPORTUNITY_POINTS.map((point) => (
                    <div
                      key={point.number}
                      className="py-5 grid grid-cols-[auto_1fr] gap-4 sm:gap-5 items-start"
                    >
                      <span className="text-sm font-semibold text-[#6B21A8] tabular-nums pt-0.5">
                        {point.number}.
                      </span>
                      <div>
                        <h3 className="text-base sm:text-lg font-semibold text-[#2D1039]">
                          {point.title}
                        </h3>
                        <p className="mt-1 text-sm sm:text-[15px] text-[#5A4366] leading-relaxed">
                          {point.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. What You Will Learn */}
        <section id="learn" className="py-16 sm:py-22 bg-[#FCF8FC] border-t border-[#F3E8F9]">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
              <div className="max-w-2xl">
                <p className="text-xs sm:text-sm font-medium text-[#BE185D] tracking-wide mb-2">
                  What You Will Learn
                </p>
                <h2
                  className="text-3xl sm:text-4xl font-normal text-[#2D1039] leading-tight tracking-tight"
                  style={{textWrap: 'balance'}}
                >
                  आजच्या काळातील ६ उपयुक्त Digital Skills
                </h2>
              </div>
              <p className="text-sm sm:text-[15px] text-[#5A4366] max-w-[40ch] leading-relaxed">
                प्रत्येक विषय सोप्या भाषेत, उदाहरणांच्या मदतीने आणि मोबाईलवरून सराव करता येईल अशा पद्धतीने शिकवला जातो.
              </p>
            </div>

            {/* Asymmetric Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {SKILLS_LIST.map((skill) => (
                <article
                  key={skill.number}
                  className={`rounded-3xl bg-white border border-[#ECDDED] p-6 sm:p-7 flex flex-col justify-between transition-colors hover:border-[#D8B4E2] ${
                    skill.featured ? 'lg:col-span-2' : 'lg:col-span-1'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <div className="w-11 h-11 rounded-2xl bg-[#FDF2F8] border border-[#FBCFE8] flex items-center justify-center shrink-0">
                        <SkillIcon iconKey={skill.iconKey} />
                      </div>
                      <span className="text-xs font-medium text-[#7A5E87] tabular-nums">
                        {skill.number}
                      </span>
                    </div>

                    <h3 className="text-xl font-semibold text-[#2D1039] tracking-tight">
                      {skill.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-[#6B21A8] mt-1">
                      {skill.marathiTag}
                    </p>
                    <p className="mt-3 text-sm sm:text-[15px] text-[#5A4366] leading-relaxed max-w-[58ch]">
                      {skill.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* Airy visual rest strip matching flatlay aesthetic */}
            <div className="mt-8 rounded-3xl bg-white border border-[#ECDDED] overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch">
              <div className="md:col-span-5 bg-[#FCF8FC]">
                <EditorialImage
                  src={ASSETS.mobileLearningFlatlay}
                  alt="मोबाईल, वही आणि पेनच्या मदतीने ऑनलाइन Digital Skills शिकण्याची तयारी"
                  className="w-full h-full aspect-[4/3] md:aspect-auto object-cover"
                />
              </div>
              <div className="md:col-span-7 p-7 sm:p-9 flex flex-col justify-center">
                <h3 className="text-xl sm:text-2xl font-semibold text-[#2D1039] leading-snug">
                  लॅपटॉप नसेल तरी शिकणे थांबत नाही
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] text-[#5A4366] leading-relaxed max-w-[52ch]">
                  तुमचा नियमित स्मार्टफोन, एक वही-पेन आणि दररोज थोडासा वेळ — एवढ्या साध्या तयारीने तुम्ही Digital Marketing पासून AI Tools पर्यंतची पायाभूत कौशल्ये आत्मसात करू शकता.
                </p>
                <div className="mt-6">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#BE185D] hover:text-[#6B21A8] transition-colors"
                  >
                    <span>अभ्यासक्रमाबद्दल सविस्तर माहिती घ्या</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Who Can Join */}
        <section id="who-can-join" className="py-16 sm:py-22 bg-white border-t border-[#F3E8F9]">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <p className="text-xs sm:text-sm font-medium text-[#BE185D] tracking-wide mb-2">
                Who Can Join
              </p>
              <h2
                className="text-3xl sm:text-4xl font-normal text-[#2D1039] leading-tight tracking-tight"
                style={{textWrap: 'balance'}}
              >
                ही संधी कोणासाठी उपयुक्त आहे?
              </h2>
            </div>

            {/* Interactive audience selector */}
            <div
              role="tablist"
              aria-label="कोण जॉईन करू शकतं"
              className="flex flex-wrap gap-2 mb-8"
            >
              {AUDIENCE_GROUPS.map((group) => {
                const isActive = group.id === activeAudience.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveAudienceId(group.id)}
                    className={`rounded-full px-4 sm:px-5 py-2.5 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[42px] border ${
                      isActive
                        ? 'bg-[#6B21A8] text-white border-[#6B21A8]'
                        : 'bg-[#FCF8FC] text-[#4A1D5E] border-[#ECDDED] hover:border-[#C084FC] hover:bg-[#F9F3FC]'
                    }`}
                  >
                    {group.label}
                  </button>
                );
              })}
            </div>

            {/* Active audience detail panel */}
            <div className="rounded-3xl bg-gradient-to-br from-[#FDF2F8] via-[#FAF5FC] to-[#F3E8F9] border border-[#ECDDED] p-7 sm:p-10 mb-10">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-5">
                  <p className="text-xs font-medium text-[#BE185D] mb-1">
                    {activeAudience.label}
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-semibold text-[#2D1039]">
                    {activeAudience.marathiLabel}
                  </h3>
                </div>
                <div className="md:col-span-7 space-y-2.5">
                  <p className="text-base text-[#2D1039] font-medium leading-relaxed">
                    {activeAudience.summary}
                  </p>
                  <p className="text-sm sm:text-[15px] text-[#5A4366] leading-relaxed">
                    {activeAudience.routineFit}
                  </p>
                </div>
              </div>
            </div>

            {/* Clean unboxed hairline summary list of all 5 groups */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 pt-2">
              {AUDIENCE_GROUPS.map((group) => (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setActiveAudienceId(group.id)}
                  className={`text-left pt-4 border-t transition-colors cursor-pointer ${
                    group.id === activeAudience.id
                      ? 'border-[#BE185D]'
                      : 'border-[#ECDDED] hover:border-[#C084FC]'
                  }`}
                >
                  <p className="text-sm font-semibold text-[#2D1039]">{group.label}</p>
                  <p className="text-xs text-[#5A4366] mt-1">{group.marathiLabel}</p>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Why Choose Us */}
        <section className="py-16 sm:py-22 bg-[#F9F3FC] border-t border-b border-[#ECDDED]">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-xs sm:text-sm font-medium text-[#BE185D] tracking-wide mb-2">
                Why Choose Us
              </p>
              <h2
                className="text-3xl sm:text-4xl font-normal text-[#2D1039] leading-tight tracking-tight"
                style={{textWrap: 'balance'}}
              >
                शिकण्याची सोपी, पारदर्शक आणि सपोर्टिव्ह पद्धत
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-7">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <div key={item.number} className="flex flex-col pt-5 border-t border-[#D8C2E0]">
                  <span className="text-xs font-semibold text-[#BE185D] tabular-nums mb-3">
                    {item.number}
                  </span>
                  <h3 className="text-lg font-semibold text-[#2D1039] tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs font-medium text-[#6B21A8] mt-0.5">
                    {item.marathiTitle}
                  </p>
                  <p className="mt-3 text-sm text-[#5A4366] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Founder Section */}
        <section id="founder" className="py-16 sm:py-24 bg-white">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-5">
                <FounderPhotoFrame
                  photoSrc={founderPhoto}
                  onPhotoChange={setFounderPhoto}
                  variant="founder"
                />
              </div>

              <div className="lg:col-span-7">
                <p className="text-xs sm:text-sm font-medium text-[#BE185D] tracking-wide mb-2">
                  Founder &amp; Mentor
                </p>
                <h2 className="text-3xl sm:text-4xl font-normal text-[#2D1039] leading-tight">
                  {BRAND_NAME}
                </h2>
                <p className="text-base sm:text-lg font-medium text-[#6B21A8] mt-1.5">
                  {FOUNDER_ROLE}
                </p>

                <div className="mt-6 space-y-4 text-base text-[#5A4366] leading-[1.75] max-w-[60ch]">
                  <p>
                    आपल्या देशातील अनेक महिलांमध्ये मोठी क्षमता, जिद्द आणि शिकण्याची इच्छा असते — पण घरातील जबाबदाऱ्या आणि योग्य मार्गदर्शनाच्या अभावामुळे त्या स्वतःसाठी पाऊल उचलू शकत नाहीत.
                  </p>
                  <p>
                    माझा उद्देश महिलांना कोणत्याही खोट्या आश्वासनांशिवाय किंवा शॉर्टकटशिवाय <strong className="font-semibold text-[#2D1039]">Digital Skills</strong> आणि <strong className="font-semibold text-[#2D1039]">Online Learning</strong> ची योग्य दिशा देणे हा आहे, जेणेकरून त्या स्वतःच्या वेळेनुसार, मोबाईलच्या माध्यमातून आत्मविश्वासाने पुढे जाऊ शकतील.
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#4A1D5E]">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#BE185D] shrink-0" aria-hidden="true" />
                    <span>सोप्या मराठीत प्रत्यक्ष मार्गदर्शन</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#BE185D] shrink-0" aria-hidden="true" />
                    <span>प्रामाणिक माहिती आणि पारदर्शकता</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#BE185D] shrink-0" aria-hidden="true" />
                    <span>शंका निरसनासाठी वैयक्तिक संपर्क</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#BE185D] shrink-0" aria-hidden="true" />
                    <span>मोबाईलवरून शिकण्याची सोय</span>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[#ECDDED] flex flex-wrap items-center gap-5">
                  <a
                    href={heroWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#6B21A8] px-6 py-3 text-sm font-semibold text-white hover:bg-[#581C87] transition-colors min-h-[44px] whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>माझ्याशी WhatsApp वर बोला</span>
                  </a>

                  <div className="flex items-center gap-2 text-sm text-[#5A4366] tabular-nums">
                    <Phone className="w-4 h-4 text-[#BE185D] shrink-0" aria-hidden="true" />
                    <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Call To Action + Lead Generation Form */}
        <section id="contact" className="py-16 sm:py-24 bg-[#2D1039] text-white">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Left CTA info */}
              <div className="lg:col-span-6">
                <p className="text-xs sm:text-sm font-medium text-[#F9A8D4] tracking-wide mb-3">
                  Connect With Us
                </p>
                <h2
                  className="text-3xl sm:text-5xl font-normal text-white leading-tight tracking-tight"
                  style={{textWrap: 'balance'}}
                >
                  आजच अधिक माहिती मिळवा!
                </h2>
                <p className="mt-5 text-base sm:text-lg text-[#E9D5F5] leading-relaxed max-w-[48ch]">
                  Digital Skills प्रशिक्षण, वेळापत्रक आणि घरबसल्या कामाच्या संधीबद्दल सविस्तर माहिती जाणून घेण्यासाठी फॉर्म भरा किंवा थेट WhatsApp वर मेसेज करा.
                </p>

                <div className="mt-8">
                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#15803D] px-7 py-4 text-sm sm:text-base font-semibold text-white hover:bg-[#166534] transition-colors min-h-[50px] whitespace-nowrap"
                  >
                    <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>थेट WhatsApp वर मेसेज करा</span>
                  </a>
                </div>

                <dl className="mt-9 pt-7 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                  <div>
                    <dt className="text-[#D8B4E2]">मार्गदर्शक</dt>
                    <dd className="mt-1 text-base font-semibold text-white">{BRAND_NAME}</dd>
                    <dd className="text-xs text-[#E9D5F5]/80 mt-0.5">{FOUNDER_ROLE}</dd>
                  </div>
                  <div>
                    <dt className="text-[#D8B4E2]">WhatsApp संपर्क</dt>
                    <dd className="mt-1 text-base font-semibold text-white tabular-nums">
                      <a
                        href={WHATSAPP_LINK}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#F9A8D4] transition-colors"
                      >
                        {WHATSAPP_DISPLAY}
                      </a>
                    </dd>
                    <dd className="text-xs text-[#E9D5F5]/80 mt-0.5">
                      सकाळी १०:०० ते संध्याकाळी ७:००
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Right Lead Form */}
              <div className="lg:col-span-6">
                <LeadForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#240B30] text-[#E9D5F5] border-t border-white/10">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/10">
            <div>
              <a href="#top" className="text-xl font-bold text-white tracking-tight">
                {BRAND_NAME}
              </a>
              <p className="text-xs sm:text-sm text-[#D8B4E2] mt-1">{FOUNDER_ROLE}</p>
            </div>

            <nav aria-label="फूटर नेव्हिगेशन" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-[#E9D5F5] hover:text-[#F9A8D4] transition-colors whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#C4A6CF] leading-relaxed">
            <p className="max-w-[68ch]">
              टीप: ही केवळ Digital Skills आणि Online Learning मार्गदर्शनाची संधी आहे. येथे कोणत्याही निश्चित उत्पन्नाची हमी दिली जात नाही. यश प्रत्येक व्यक्तीच्या शिक्षण, सराव आणि सातत्यपूर्ण प्रयत्नांवर अवलंबून असते.
            </p>
            <p className="whitespace-nowrap shrink-0">
              © {new Date().getFullYear()} {BRAND_NAME}
            </p>
          </div>
        </div>
      </footer>

      <WhatsAppFloatingButton />
    </div>
  );
}
