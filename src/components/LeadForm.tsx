import React, {useState} from 'react';
import {Check, Copy, MessageCircle, RotateCcw} from 'lucide-react';
import {buildWhatsAppUrl} from '../data/content';

interface LeadData {
  name: string;
  phone: string;
  city: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  city?: string;
}

export const LeadForm: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedLead, setSubmittedLead] = useState<LeadData | null>(null);
  const [copied, setCopied] = useState(false);

  const normalizePhone = (raw: string) => raw.replace(/\D/g, '').slice(-10);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = 'कृपया तुमचे पूर्ण नाव लिहा.';
    }
    const digits = normalizePhone(phone);
    if (!/^[6-9]\d{9}$/.test(digits)) {
      next.phone = 'कृपया १० अंकी वैध WhatsApp नंबर लिहा.';
    }
    if (city.trim().length < 2) {
      next.city = 'कृपया तुमच्या शहराचे किंवा गावाचे नाव लिहा.';
    }
    return next;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    setSubmittedLead({
      name: name.trim(),
      phone: normalizePhone(phone),
      city: city.trim(),
    });
    setCopied(false);
  };

  const prefilledMessage = submittedLead
    ? `नमस्कार Pooja मॅडम,\nमला महिलांसाठीच्या Digital Skills आणि घरबसल्या कामाच्या संधीबद्दल अधिक माहिती हवी आहे.\n\nनाव: ${submittedLead.name}\nWhatsApp नंबर: ${submittedLead.phone}\nशहर: ${submittedLead.city}`
    : '';

  const whatsappUrl = buildWhatsAppUrl(prefilledMessage);

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(prefilledMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmittedLead(null);
    setCopied(false);
  };

  if (submittedLead) {
    return (
      <div className="rounded-3xl bg-white p-6 sm:p-8 text-[#2D1039] border border-[#ECDDED] shadow-xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-[#FDF2F8] border border-[#FBCFE8] flex items-center justify-center shrink-0">
            <Check className="w-5 h-5 text-[#BE185D]" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-[#2D1039]">माहिती तयार आहे!</h3>
            <p className="text-xs text-[#5A4366]">आता खालील बटणावरून WhatsApp वर संदेश पाठवा.</p>
          </div>
        </div>

        <dl className="my-5 divide-y divide-[#F3E8F9] rounded-2xl bg-[#FCF8FC] border border-[#ECDDED] px-4 py-1 text-sm">
          <div className="py-2.5 flex justify-between gap-4">
            <dt className="text-[#5A4366]">नाव</dt>
            <dd className="font-medium text-[#2D1039] text-right">{submittedLead.name}</dd>
          </div>
          <div className="py-2.5 flex justify-between gap-4">
            <dt className="text-[#5A4366]">WhatsApp नंबर</dt>
            <dd className="font-medium text-[#2D1039] tabular-nums text-right">
              {submittedLead.phone}
            </dd>
          </div>
          <div className="py-2.5 flex justify-between gap-4">
            <dt className="text-[#5A4366]">शहर</dt>
            <dd className="font-medium text-[#2D1039] text-right">{submittedLead.city}</dd>
          </div>
        </dl>

        <div className="flex flex-col gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#15803D] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#166534] transition-colors min-h-[48px] whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp मध्ये संदेश पाठवा</span>
          </a>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleCopyMessage}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#DEC9E5] bg-white px-4 py-2.5 text-xs sm:text-sm font-medium text-[#4A1D5E] hover:bg-[#F9F3FC] transition-colors cursor-pointer min-h-[44px] whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#15803D]" aria-hidden="true" />
                  <span>कॉपी झाले</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>संदेश कॉपी करा</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#DEC9E5] bg-white px-4 py-2.5 text-xs sm:text-sm font-medium text-[#4A1D5E] hover:bg-[#F9F3FC] transition-colors cursor-pointer min-h-[44px] whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>माहिती बदला</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl bg-white p-6 sm:p-8 text-[#2D1039] border border-[#ECDDED] shadow-xl"
    >
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-[#2D1039] tracking-tight">
          मोफत माहितीसाठी फॉर्म भरा
        </h3>
        <p className="text-sm text-[#5A4366] mt-1">
          तुमची माहिती भरा आणि थेट WhatsApp वर अधिक तपशील मिळवा.
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <label
            htmlFor="lead-name"
            className="block text-sm font-medium text-[#2D1039] mb-1.5"
          >
            तुमचे पूर्ण नाव <span className="text-[#BE185D]">*</span>
          </label>
          <input
            id="lead-name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({...prev, name: undefined}));
            }}
            placeholder="उदा. प्रिया देशमुख"
            autoComplete="name"
            className={`w-full rounded-xl border px-4 py-3 text-base text-[#2D1039] placeholder:text-[#9A84A4] bg-[#FCF8FC] focus:bg-white transition-colors ${
              errors.name ? 'border-[#BE185D]' : 'border-[#DEC9E5] focus:border-[#6B21A8]'
            }`}
          />
          {errors.name && (
            <p className="mt-1.5 text-xs font-medium text-[#BE185D]" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="lead-phone"
            className="block text-sm font-medium text-[#2D1039] mb-1.5"
          >
            WhatsApp नंबर <span className="text-[#BE185D]">*</span>
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm font-medium text-[#5A4366] tabular-nums">
              +91
            </span>
            <input
              id="lead-phone"
              type="tel"
              inputMode="numeric"
              maxLength={14}
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone) setErrors((prev) => ({...prev, phone: undefined}));
              }}
              placeholder="98765 43210"
              autoComplete="tel"
              className={`w-full rounded-xl border pl-12 pr-4 py-3 text-base text-[#2D1039] placeholder:text-[#9A84A4] bg-[#FCF8FC] focus:bg-white tabular-nums transition-colors ${
                errors.phone ? 'border-[#BE185D]' : 'border-[#DEC9E5] focus:border-[#6B21A8]'
              }`}
            />
          </div>
          {errors.phone && (
            <p className="mt-1.5 text-xs font-medium text-[#BE185D]" role="alert">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="lead-city"
            className="block text-sm font-medium text-[#2D1039] mb-1.5"
          >
            शहर / गाव <span className="text-[#BE185D]">*</span>
          </label>
          <input
            id="lead-city"
            type="text"
            value={city}
            onChange={(e) => {
              setCity(e.target.value);
              if (errors.city) setErrors((prev) => ({...prev, city: undefined}));
            }}
            placeholder="उदा. पुणे, नाशिक, कोल्हापूर"
            autoComplete="address-level2"
            className={`w-full rounded-xl border px-4 py-3 text-base text-[#2D1039] placeholder:text-[#9A84A4] bg-[#FCF8FC] focus:bg-white transition-colors ${
              errors.city ? 'border-[#BE185D]' : 'border-[#DEC9E5] focus:border-[#6B21A8]'
            }`}
          />
          {errors.city && (
            <p className="mt-1.5 text-xs font-medium text-[#BE185D]" role="alert">
              {errors.city}
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#BE185D] px-6 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-[#9D174D] transition-colors cursor-pointer min-h-[48px] whitespace-nowrap"
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>माहिती पुढे पाठवा</span>
      </button>

      <p className="mt-3 text-center text-xs text-[#7A5E87]">
        तुमची माहिती सुरक्षित ठेवली जाते · स्पॅम कॉल केले जात नाहीत.
      </p>
    </form>
  );
};
