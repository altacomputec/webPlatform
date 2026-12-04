import React, { useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import type { LeadType } from '../types/alta';

interface InquiryFormProps {
  defaultLeadType?: LeadType;
  defaultInterest?: string;
  compact?: boolean;
  onSuccess?: (referenceCode: string) => void;
}

const LEAD_TYPES: LeadType[] = [
  'General Inquiry',
  'Enterprise Solution Request',
  'AI Readiness Assessment',
  'Banking Consultation',
  'Technology Partnership',
  'GITEX 2026 Meeting',
  'Technical Support',
  'Careers & Recruitment',
];

const INDUSTRIES = [
  'Banking & Financial Services',
  'Government & Public Sector',
  'Healthcare & Life Sciences',
  'Education & Research',
  'Telecommunications & Utilities',
  'NGOs & Development Partners',
  'SMEs & General Enterprise',
  'Technology Partner / OEM',
];

const INTEREST_CATEGORIES = [
  'Technology partnership',
  'AI infrastructure',
  'Enterprise AI',
  'Banking technology',
  'Data platforms & 90-Day Sprint',
  'Digital transformation',
  'Enterprise infrastructure & data centers',
  'Investment and strategic collaboration',
];

export const InquiryForm: React.FC<InquiryFormProps> = ({
  defaultLeadType = 'Enterprise Solution Request',
  defaultInterest = '',
  compact = false,
  onSuccess,
}) => {
  const [leadType, setLeadType] = useState<LeadType>(defaultLeadType);
  const [fullName, setFullName] = useState('');
  const [organization, setOrganization] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [country, setCountry] = useState('Ethiopia');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [industry, setIndustry] = useState(INDUSTRIES[0]);
  const [interestArea, setInterestArea] = useState(defaultInterest || INTEREST_CATEGORIES[0]);
  const [meetingPreference, setMeetingPreference] = useState('');
  const [message, setMessage] = useState('');
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [websiteTrap, setWebsiteTrap] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{ code: string; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim() || !organization.trim()) {
      setError('Please enter your full name and organization.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid business email address.');
      return;
    }
    if (!consentAccepted) {
      setError('Please accept the privacy consent notice to submit your inquiry.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          leadType,
          fullName,
          organization,
          jobTitle,
          country,
          email,
          phone,
          industry,
          interestArea,
          meetingPreference: leadType === 'GITEX 2026 Meeting' ? meetingPreference : undefined,
          message,
          consentAccepted,
          websiteTrap,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || 'Unable to submit request. Please review your details.');
      } else {
        setConfirmation({
          code: json.lead.referenceCode,
          text: json.acknowledgement,
        });
        onSuccess?.(json.lead.referenceCode);
      }
    } catch {
      setError('Network error while connecting to ALTA submission service.');
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmation) {
    return (
      <div className="p-6 bg-[#F4F9FC] border border-[#DCE7EF] rounded-xl space-y-3">
        <div className="flex items-center gap-2.5 text-[#0773B4]">
          <CheckCircle2 className="w-5 h-5 text-[#0773B4]" aria-hidden="true" />
          <h4 className="text-base font-semibold text-[#0773B4]">Inquiry Logged · Reference {confirmation.code}</h4>
        </div>
        <p className="text-sm text-[#243746] leading-relaxed">{confirmation.text}</p>
        <p className="text-xs text-[#637586]">
          Your submission is stored in ALTA’s lead management system for review by the appropriate practice lead.
        </p>
        <button
          type="button"
          onClick={() => {
            setConfirmation(null);
            setMessage('');
          }}
          className="mt-2 px-4 py-2 text-xs font-semibold text-[#0773B4] bg-white border border-[#0773B4] rounded-md hover:bg-[#EAF5FB] cursor-pointer"
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {/* Honeypot field hidden from human users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website-trap">Leave blank</label>
        <input
          id="website-trap"
          type="text"
          tabIndex={-1}
          value={websiteTrap}
          onChange={(e) => setWebsiteTrap(e.target.value)}
        />
      </div>

      {error && (
        <div
          role="alert"
          className="p-3.5 bg-red-50 border border-red-200 rounded-md flex items-start gap-2.5 text-sm text-red-800"
        >
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'} gap-4`}>
        <div>
          <label htmlFor="lead-type" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Inquiry Category
          </label>
          <select
            id="lead-type"
            value={leadType}
            onChange={(e) => setLeadType(e.target.value as LeadType)}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DCE7EF] rounded-md text-[#243746]"
          >
            {LEAD_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="lead-interest" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Area of Interest
          </label>
          <select
            id="lead-interest"
            value={interestArea}
            onChange={(e) => setInterestArea(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DCE7EF] rounded-md text-[#243746]"
          >
            {INTEREST_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="lead-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Full Name *
          </label>
          <input
            id="lead-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DCE7EF] rounded-md text-[#243746]"
          />
        </div>

        <div>
          <label htmlFor="lead-org" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Organization *
          </label>
          <input
            id="lead-org"
            type="text"
            required
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Bank, institution, or company"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DCE7EF] rounded-md text-[#243746]"
          />
        </div>

        <div>
          <label htmlFor="lead-title" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Job Title
          </label>
          <input
            id="lead-title"
            type="text"
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
            placeholder="CIO, CTO, Director, Procurement Lead"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DCE7EF] rounded-md text-[#243746]"
          />
        </div>

        <div>
          <label htmlFor="lead-country" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Country
          </label>
          <input
            id="lead-country"
            type="text"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            placeholder="Ethiopia"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DCE7EF] rounded-md text-[#243746]"
          />
        </div>

        <div>
          <label htmlFor="lead-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Business Email *
          </label>
          <input
            id="lead-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@institution.com"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DCE7EF] rounded-md text-[#243746]"
          />
        </div>

        <div>
          <label htmlFor="lead-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Telephone
          </label>
          <input
            id="lead-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+251 ..."
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DCE7EF] rounded-md text-[#243746]"
          />
        </div>

        <div>
          <label htmlFor="lead-industry" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Industry Sector
          </label>
          <select
            id="lead-industry"
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DCE7EF] rounded-md text-[#243746]"
          >
            {INDUSTRIES.map((ind) => (
              <option key={ind} value={ind}>
                {ind}
              </option>
            ))}
          </select>
        </div>

        {leadType === 'GITEX 2026 Meeting' && (
          <div>
            <label htmlFor="lead-meeting-pref" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Meeting Preference (GITEX Dubai 2026)
            </label>
            <input
              id="lead-meeting-pref"
              type="text"
              value={meetingPreference}
              onChange={(e) => setMeetingPreference(e.target.value)}
              placeholder="Preferred day, time window, or virtual briefing"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DCE7EF] rounded-md text-[#243746]"
            />
          </div>
        )}
      </div>

      <div>
        <label htmlFor="lead-message" className="block text-xs font-semibold text-slate-700 mb-1.5">
          Project Scope or Consultation Details
        </label>
        <textarea
          id="lead-message"
          rows={compact ? 3 : 4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share your operational objectives, infrastructure environment, or partnership goals."
          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DCE7EF] rounded-md text-[#243746]"
        />
      </div>

      <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
        <input
          type="checkbox"
          checked={consentAccepted}
          onChange={(e) => setConsentAccepted(e.target.checked)}
          className="mt-0.5 rounded border-slate-300"
        />
        <span>
          I consent to ALTA Computec PLC processing these contact details to respond to this business inquiry in
          accordance with corporate data privacy governance.
        </span>
      </label>

      <div className="pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="px-6 py-3 text-sm font-semibold text-white bg-[#0773B4] hover:bg-[#05649D] disabled:opacity-60 rounded-md transition-colors duration-150 cursor-pointer"
        >
          {submitting
            ? 'Submitting Request...'
            : leadType === 'GITEX 2026 Meeting'
              ? 'Request GITEX 2026 Meeting'
              : 'Submit Business Inquiry'}
        </button>
      </div>
    </form>
  );
};
