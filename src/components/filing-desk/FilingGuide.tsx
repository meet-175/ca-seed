import React from 'react';
import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  ExternalLink,
  FileText,
  HelpCircle,
  KeyRound,
  Paperclip,
  Play,
  ShieldAlert,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import type { FilingGuideData, GuideConfidenceLevel } from './types';

export interface FilingGuideProps {
  guide: FilingGuideData;
  onStartPractice?: () => void;
  className?: string;
}

const CONFIDENCE_STYLE: Record<
  GuideConfidenceLevel,
  { container: string; text: string; icon: React.ReactNode }
> = {
  Verified: {
    container: 'bg-emerald-50 border-emerald-300',
    text: 'text-[#047857]',
    icon: <ShieldCheck className="w-4 h-4 text-[#047857]" aria-hidden="true" />,
  },
  'Partly verified': {
    container: 'bg-amber-50 border-amber-300',
    text: 'text-[#B45309]',
    icon: <AlertTriangle className="w-4 h-4 text-[#B45309]" aria-hidden="true" />,
  },
  Unverified: {
    container: 'bg-slate-100 border-slate-300',
    text: 'text-slate-700',
    icon: <HelpCircle className="w-4 h-4 text-slate-600" aria-hidden="true" />,
  },
};

export const FilingGuide: React.FC<FilingGuideProps> = ({
  guide,
  onStartPractice,
  className = '',
}) => {
  const confStyle = CONFIDENCE_STYLE[guide.confidenceLevel];

  return (
    <article
      aria-label={`Filing Guide: ${guide.formCode}`}
      className={`space-y-6 ${className}`}
    >
      {/* Header Summary */}
      <header className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500">
              <span className="font-bold text-[#0F766E]">{guide.tab}</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-[#0F2942]">
                {guide.formCode}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                Last Verified: {guide.lastVerifiedDate}
              </span>
            </div>

            <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#0F2942]">
              {guide.title}
            </h2>
            <p className="text-sm text-slate-600">{guide.shortSubtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <div
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-mono font-semibold ${confStyle.container} ${confStyle.text}`}
            >
              {confStyle.icon}
              <span>Confidence: {guide.confidenceLevel}</span>
            </div>

            {onStartPractice && (
              <button
                type="button"
                onClick={onStartPractice}
                className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg bg-[#0F2942] hover:bg-[#173a5c] text-xs sm:text-sm font-semibold text-white cursor-pointer"
              >
                <Play className="w-4 h-4" aria-hidden="true" />
                <span>Practice in Mock Portal</span>
              </button>
            )}
          </div>
        </div>

        {guide.confidenceNote && (
          <p className="text-xs font-mono text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2">
            Verification Note: {guide.confidenceNote}
          </p>
        )}
      </header>

      {/* 1. Why & Who + 2. Due Date & Late Fee */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
          <h3 className="font-editorial text-base font-semibold text-[#0F2942] flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
            <span>1. Why &amp; Who Must File</span>
          </h3>
          <div className="space-y-2 text-sm text-slate-700 leading-relaxed">
            <p>
              <strong className="text-[#0F2942]">Purpose:</strong>{' '}
              {guide.whyAndWho.why}
            </p>
            <p>
              <strong className="text-[#0F2942]">Applicable Entities:</strong>{' '}
              {guide.whyAndWho.whoMustFile}
            </p>
            {guide.whyAndWho.exemptions && (
              <p>
                <strong className="text-[#0F2942]">Exemptions:</strong>{' '}
                {guide.whyAndWho.exemptions}
              </p>
            )}
            <p className="text-xs font-mono text-slate-500 pt-1">
              Basis: {guide.whyAndWho.statutoryReference}
            </p>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
          <h3 className="font-editorial text-base font-semibold text-[#0F2942] flex items-center gap-2">
            <CalendarClock className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
            <span>2. Due Date &amp; Late Fee</span>
          </h3>
          <div className="space-y-2 text-sm text-slate-700 leading-relaxed">
            <p>
              <strong className="text-[#0F2942]">Due Date:</strong>{' '}
              {guide.dueDateAndLateFee.dueDateRule}
            </p>
            <p>
              <strong className="text-[#0F2942]">Late / Additional Fee:</strong>{' '}
              {guide.dueDateAndLateFee.lateFeeRule}
            </p>
            {guide.dueDateAndLateFee.additionalFeeNote && (
              <p className="text-xs text-slate-600">
                {guide.dueDateAndLateFee.additionalFeeNote}
              </p>
            )}
            <p className="text-xs font-mono text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
              {guide.dueDateAndLateFee.verifyLimitsNote}
            </p>
          </div>
        </section>
      </div>

      {/* 3. Before You Start */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
        <h3 className="font-editorial text-base font-semibold text-[#0F2942] flex items-center gap-2">
          <KeyRound className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
          <span>3. Before You Start (Login, DSC / OTP &amp; Documents)</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-700">
          <div className="space-y-2">
            <p>
              <strong className="text-[#0F2942]">Portal Login:</strong>{' '}
              {guide.beforeYouStart.loginPortalNote}
            </p>
            <p>
              <strong className="text-[#0F2942]">DSC / EVC Requirement:</strong>{' '}
              {guide.beforeYouStart.dscOrOtpRequirement}
            </p>
          </div>
          <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-3.5 space-y-1.5">
            <p className="text-xs font-mono font-semibold text-[#0F2942]">
              DOCUMENTS READY BEFORE LOGIN
            </p>
            <ul className="space-y-1 text-xs sm:text-sm text-slate-700 list-disc pl-4">
              {guide.beforeYouStart.requiredDocuments.map((doc, idx) => (
                <li key={idx}>{doc}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. Step by Step */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
        <h3 className="font-editorial text-base font-semibold text-[#0F2942]">
          4. Step-by-Step Filing Walkthrough
        </h3>
        <ol className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {guide.stepByStep.map((step) => (
            <li
              key={step.stepNumber}
              className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 flex items-start gap-3"
            >
              <span className="w-6 h-6 rounded-full bg-[#0F2942] text-white font-mono text-xs font-semibold flex items-center justify-center shrink-0">
                {step.stepNumber}
              </span>
              <div className="space-y-0.5 min-w-0">
                <p className="text-sm font-semibold text-[#0F2942]">
                  {step.title}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {step.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* 5. Field by Field with Sample Data */}
      <section className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
        <div className="px-5 py-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-editorial text-base font-semibold text-[#0F2942]">
            5. Field-by-Field Reference &amp; Fictional Sample Data
          </h3>
          <span className="text-xs font-mono text-slate-500">
            Fictional training values only
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="bg-slate-50/70 border-b border-slate-200 text-[11px] font-mono text-slate-600">
                <th className="py-2.5 px-4 font-semibold">Field / Section</th>
                <th className="py-2.5 px-3 font-semibold">Format / Rule</th>
                <th className="py-2.5 px-3 font-semibold">Fictional Sample</th>
                <th className="py-2.5 px-4 font-semibold">Guidance &amp; Cross-Check</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {guide.fieldByField.map((f) => (
                <tr key={f.key} className="align-top hover:bg-slate-50/60">
                  <td className="py-3 px-4">
                    <p className="font-semibold text-[#0F2942]">
                      {f.label}
                      {f.required && (
                        <span className="text-[#B91C1C] ml-1" title="Required">
                          *
                        </span>
                      )}
                    </p>
                    <p className="text-[11px] font-mono text-slate-500">
                      {f.section}
                    </p>
                  </td>
                  <td className="py-3 px-3 text-xs font-mono text-slate-700">
                    {f.formatRule}
                  </td>
                  <td className="py-3 px-3 text-xs font-mono text-[#0F766E] break-all">
                    {String(f.sampleValue)}
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-700 space-y-1">
                    <p>{f.explanation}</p>
                    {f.crossCheckNote && (
                      <p className="text-[11px] font-mono text-slate-500">
                        Cross-check: {f.crossCheckNote}
                      </p>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 6. Attachments & Formats */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
        <h3 className="font-editorial text-base font-semibold text-[#0F2942] flex items-center gap-2">
          <Paperclip className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
          <span>6. Attachments &amp; Accepted Formats</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {guide.attachmentsAndFormats.map((att) => (
            <div
              key={att.id}
              className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 space-y-1.5"
            >
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-sm font-semibold text-[#0F2942]">
                  {att.label}
                </p>
                <span className="text-[11px] font-mono text-slate-500 shrink-0">
                  {att.required ? 'Mandatory' : 'Optional'}
                </span>
              </div>
              <p className="text-xs font-mono text-[#0F766E]">
                Formats: {att.acceptedFormats.join(', ')} · Max: {att.maxSizeLabel}
              </p>
              <p className="text-xs text-slate-600">{att.notes}</p>
              <p className="text-[11px] font-mono text-slate-500">
                Sample Name: {att.namingHint}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Sign & Pay + 8. After Filing */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2.5 text-sm text-slate-700">
          <h3 className="font-editorial text-base font-semibold text-[#0F2942] flex items-center gap-2">
            <Wallet className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
            <span>7. Sign &amp; Pay</span>
          </h3>
          <p>
            <strong className="text-[#0F2942]">Signing Method:</strong>{' '}
            {guide.signAndPay.signingMethod}
          </p>
          <p>
            <strong className="text-[#0F2942]">Authorised Signatory:</strong>{' '}
            {guide.signAndPay.signatoryRole}
          </p>
          <p>
            <strong className="text-[#0F2942]">Fee &amp; Challan:</strong>{' '}
            {guide.signAndPay.challanAndFeeRule}
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2.5 text-sm text-slate-700">
          <h3 className="font-editorial text-base font-semibold text-[#0F2942] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
            <span>8. After Filing (Acknowledgement, Status &amp; Correction)</span>
          </h3>
          <p>
            <strong className="text-[#0F2942]">Acknowledgement:</strong>{' '}
            {guide.afterFiling.acknowledgementForm}
          </p>
          <p>
            <strong className="text-[#0F2942]">Status Tracking:</strong>{' '}
            {guide.afterFiling.srnOrArnTracking}
          </p>
          <p>
            <strong className="text-[#0F2942]">Correction / Revision:</strong>{' '}
            {guide.afterFiling.revisionOrCorrectionRule}
          </p>
        </section>
      </div>

      {/* 9. Common Rejections & Fixes */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
        <h3 className="font-editorial text-base font-semibold text-[#0F2942] flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-[#B91C1C]" aria-hidden="true" />
          <span>9. Common Rejections &amp; Fixes</span>
        </h3>
        <div className="space-y-2.5">
          {guide.commonRejections.map((rej) => (
            <div
              key={rej.code}
              className="rounded-xl border border-red-200 bg-red-50/50 p-3.5 space-y-1"
            >
              <p className="text-xs font-mono font-bold text-[#B91C1C]">
                {rej.code} — {rej.errorMessage}
              </p>
              <p className="text-xs text-slate-700">
                <strong>Cause:</strong> {rej.rootCause}
              </p>
              <p className="text-xs text-[#047857]">
                <strong>Fix:</strong> {rej.fixAction}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 10. Official Link & Verification Footer */}
      <footer className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="space-y-1 text-xs text-slate-600">
          <p className="font-semibold text-[#0F2942]">
            10. Official Reference: {guide.officialLink.portalName}
          </p>
          <p>{guide.officialLink.disclaimer}</p>
          <p className="font-mono text-[11px] text-slate-500">
            Last verified: {guide.lastVerifiedDate} · Confidence:{' '}
            {guide.confidenceLevel}
          </p>
        </div>

        <a
          href={guide.officialLink.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-semibold text-[#0F2942] shrink-0"
        >
          <span>Open Official Portal Info</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </footer>
    </article>
  );
};

export default FilingGuide;
