import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  KeyRound,
  LayoutDashboard,
  Lock,
  Paperclip,
  Printer,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Upload,
  XCircle,
} from 'lucide-react';
import type { FilingDeskHandoffPayload } from '../boardroom/handoff';
import type {
  CredentialWarning,
  FilingGuideData,
  MockAttachmentState,
  PortalValidationError,
} from './types';
import {
  detectRealLookingCredential,
  runCrossFieldAndAttachmentChecks,
} from './validators';
import {
  buildDeterministicSrn,
  getSandboxConfig,
} from '../../data/filing/sandboxConfigs';

export type MockPortalStep =
  | 'login'
  | 'dashboard'
  | 'form'
  | 'sign_pay'
  | 'acknowledgement'
  | 'checklist';

export interface MockPortalProps {
  guide: FilingGuideData;
  handoffPayload?: FilingDeskHandoffPayload | null;
  onExitToGuide?: () => void;
  onMockFiled?: (srn: string) => void;
  className?: string;
}

const DEFAULT_LOGIN_USER = 'SIM_DEMO_000101K';
const DEFAULT_LOGIN_PASS = 'SIMULATOR-PASS';

function buildInitialFieldValues(
  guide: FilingGuideData,
  handoff?: FilingDeskHandoffPayload | null,
  useSample = false
): Record<string, string | number | boolean> {
  const initial: Record<string, string | number | boolean> = {};
  for (const f of guide.fieldByField) {
    if (useSample) {
      initial[f.key] = f.sampleValue;
    } else if (f.inputType === 'checkbox') {
      initial[f.key] = false;
    } else {
      initial[f.key] = '';
    }
  }

  if (handoff && handoff.entryId === guide.id) {
    for (const [k, v] of Object.entries(handoff.fields)) {
      if (k in initial) {
        initial[k] = v;
      }
    }
  }

  return initial;
}

function buildInitialAttachments(
  guide: FilingGuideData
): Record<string, MockAttachmentState> {
  const map: Record<string, MockAttachmentState> = {};
  for (const att of guide.attachmentsAndFormats) {
    map[att.id] = {
      attachmentId: att.id,
      fileName: '',
      format: '',
      sizeMb: 0,
      attached: false,
    };
  }
  return map;
}

export const MockPortal: React.FC<MockPortalProps> = ({
  guide,
  handoffPayload,
  onExitToGuide,
  onMockFiled,
  className = '',
}) => {
  const sandboxConfig = useMemo(() => getSandboxConfig(guide.formCode), [guide.formCode]);
  const [step, setStep] = useState<MockPortalStep>('login');
  const [loginUserId, setLoginUserId] = useState(DEFAULT_LOGIN_USER);
  const [loginPasskey, setLoginPasskey] = useState(DEFAULT_LOGIN_PASS);
  const [practitionerName, setPractitionerName] = useState(
    'Engagement Partner Vikram Deshmukh (Fictional Practice Account)'
  );
  const [fieldValues, setFieldValues] = useState<
    Record<string, string | number | boolean>
  >(() => buildInitialFieldValues(guide, handoffPayload, false));
  const [attachments, setAttachments] = useState<
    Record<string, MockAttachmentState>
  >(() => buildInitialAttachments(guide));
  const [validationErrors, setValidationErrors] = useState<
    PortalValidationError[]
  >([]);
  const [preScrutinyPassed, setPreScrutinyPassed] = useState(false);
  const [dscTokenPin, setDscTokenPin] = useState('SIM-DSC-2026');
  const [mockReceiptNo, setMockReceiptNo] = useState('');
  const [submittedAtIso, setSubmittedAtIso] = useState('');
  const [checklistChecked, setChecklistChecked] = useState<
    Record<string, boolean>
  >({});
  const [sampleLoaded, setSampleLoaded] = useState(false);
  const [simulatorDay, setSimulatorDay] = useState(
    () => sandboxConfig?.defaultSimulatorDay ?? 12
  );
  const [activeTraps, setActiveTraps] = useState<string[]>([]);
  const [mgt14IsPrivateCo, setMgt14IsPrivateCo] = useState(true);
  const [showMyApplications, setShowMyApplications] = useState(false);

  useEffect(() => {
    setStep('login');
    setFieldValues(buildInitialFieldValues(guide, handoffPayload, false));
    setAttachments(buildInitialAttachments(guide));
    setValidationErrors([]);
    setPreScrutinyPassed(false);
    setMockReceiptNo('');
    setSampleLoaded(false);
    setSimulatorDay(getSandboxConfig(guide.formCode)?.defaultSimulatorDay ?? 12);
    setActiveTraps([]);
    setShowMyApplications(false);
  }, [guide, handoffPayload]);

  const knownSamples = useMemo(
    () =>
      guide.fieldByField.map((f) => String(f.sampleValue)),
    [guide]
  );

  const credentialWarnings = useMemo(() => {
    const warnings: CredentialWarning[] = [];

    const loginIdWarn = detectRealLookingCredential('loginUserId', loginUserId, {
      knownFictionalSamples: [DEFAULT_LOGIN_USER, ...knownSamples],
    });
    if (loginIdWarn) warnings.push(loginIdWarn);

    const passWarn = detectRealLookingCredential('loginPasskey', loginPasskey, {
      isPasswordField: true,
    });
    if (passWarn) warnings.push(passWarn);

    for (const f of guide.fieldByField) {
      const w = detectRealLookingCredential(f.key, fieldValues[f.key], {
        knownFictionalSamples: knownSamples,
      });
      if (w) warnings.push(w);
    }

    return warnings;
  }, [loginUserId, loginPasskey, guide.fieldByField, fieldValues, knownSamples]);

  const handleFieldChange = (
    key: string,
    val: string | number | boolean
  ) => {
    setFieldValues((prev) => ({ ...prev, [key]: val }));
    setPreScrutinyPassed(false);
  };

  const handleFillSampleFictional = () => {
    setFieldValues(buildInitialFieldValues(guide, handoffPayload, true));
    const filledAtt: Record<string, MockAttachmentState> = {};
    for (const att of guide.attachmentsAndFormats) {
      const fmt = att.acceptedFormats[0] ?? 'PDF';
      filledAtt[att.id] = {
        attachmentId: att.id,
        fileName: att.namingHint,
        format: fmt,
        sizeMb: Math.max(0.2, Number((att.maxSizeMb * 0.4).toFixed(1))),
        attached: true,
      };
    }
    setAttachments(filledAtt);
    setSampleLoaded(true);
    setActiveTraps([]);
    setValidationErrors([]);
    setPreScrutinyPassed(false);
  };

  const handleMockAttachValid = (attId: string) => {
    const spec = guide.attachmentsAndFormats.find((a) => a.id === attId);
    if (!spec) return;
    setAttachments((prev) => ({
      ...prev,
      [attId]: {
        attachmentId: attId,
        fileName: spec.namingHint,
        format: spec.acceptedFormats[0] ?? 'PDF',
        sizeMb: 0.6,
        attached: true,
      },
    }));
    setPreScrutinyPassed(false);
  };

  const handleMockAttachBadFormat = (attId: string) => {
    setAttachments((prev) => ({
      ...prev,
      [attId]: {
        attachmentId: attId,
        fileName: 'draft_document.docx',
        format: 'DOCX',
        sizeMb: 0.8,
        attached: true,
      },
    }));
    setPreScrutinyPassed(false);
  };

  const handleDetachFile = (attId: string) => {
    setAttachments((prev) => ({
      ...prev,
      [attId]: {
        attachmentId: attId,
        fileName: '',
        format: '',
        sizeMb: 0,
        attached: false,
      },
    }));
    setPreScrutinyPassed(false);
  };

  const handleLocalMetadataPick = (
    attId: string,
    fileList: FileList | null
  ) => {
    const file = fileList?.[0];
    if (!file) return;
    const ext = file.name.split('.').pop()?.toUpperCase() ?? 'PDF';
    const sizeMb = Number((file.size / (1024 * 1024)).toFixed(2));
    setAttachments((prev) => ({
      ...prev,
      [attId]: {
        attachmentId: attId,
        fileName: file.name,
        format: ext,
        sizeMb,
        attached: true,
      },
    }));
    setPreScrutinyPassed(false);
  };

  const handleToggleTrap = (trapId: string) => {
    setActiveTraps((prev) =>
      prev.includes(trapId) ? prev.filter((id) => id !== trapId) : [...prev, trapId]
    );
    setPreScrutinyPassed(false);
  };

  const handleSimulateLateDay = () => {
    const lateDay = sandboxConfig?.lateSimulatorDay ?? 36;
    setSimulatorDay(lateDay);
  };

  const handleResetNormalDay = () => {
    setSimulatorDay(sandboxConfig?.defaultSimulatorDay ?? 12);
  };

  const activeTrapErrors: PortalValidationError[] = useMemo(() => {
    if (!sandboxConfig) return [];
    return sandboxConfig.preScrutinyTraps
      .filter((t) => activeTraps.includes(t.id))
      .map((t) => ({
        code: t.errorCode,
        message: t.message,
        fixHint: t.fixHint,
      }));
  }, [sandboxConfig, activeTraps]);

  const combinedErrors = useMemo(
    () => [...validationErrors, ...activeTrapErrors],
    [validationErrors, activeTrapErrors]
  );

  const handleRunValidation = () => {
    const errs = runCrossFieldAndAttachmentChecks(
      guide,
      fieldValues,
      attachments
    );
    setValidationErrors(errs);
    setPreScrutinyPassed(errs.length === 0 && activeTrapErrors.length === 0);
  };

  const deterministicSrn = useMemo(
    () => buildDeterministicSrn(guide.formCode, '2026'),
    [guide.formCode]
  );

  const handleConfirmSignAndSubmit = () => {
    setMockReceiptNo(deterministicSrn);
    setSubmittedAtIso('2026-04-12 10:00:00');
    onMockFiled?.(deterministicSrn);
    setStep('acknowledgement');
  };

  const handleResetSimulator = () => {
    setStep('login');
    setFieldValues(buildInitialFieldValues(guide, handoffPayload, false));
    setAttachments(buildInitialAttachments(guide));
    setValidationErrors([]);
    setPreScrutinyPassed(false);
    setMockReceiptNo('');
    setSampleLoaded(false);
    setSimulatorDay(sandboxConfig?.defaultSimulatorDay ?? 12);
    setActiveTraps([]);
    setShowMyApplications(false);
  };

  const normalWindowDays = sandboxConfig?.normalWindowDays ?? 30;
  const isLateSimulatorDay = simulatorDay > normalWindowDays;
  const timelineScaleMax = Math.max(normalWindowDays * 1.5, simulatorDay + 5);
  const markerPct = Math.min(97, Math.max(2, (simulatorDay / timelineScaleMax) * 100));
  const normalZonePct = Math.min(75, Math.max(40, (normalWindowDays / timelineScaleMax) * 100));

  const renderTimelineBar = () => (
    <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-[#0F2942]">
        <span>
          STATUTORY FILING TIMELINE · {sandboxConfig?.eventLabel ?? 'Event Date'} (Day 0)
        </span>
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`font-mono px-2 py-0.5 rounded ${
              isLateSimulatorDay
                ? 'bg-red-100 text-[#B91C1C]'
                : 'bg-emerald-100 text-[#047857]'
            }`}
          >
            Current simulator day: Day {simulatorDay}
            {isLateSimulatorDay ? ' (LATE)' : ' (On Time)'}
          </span>
          <button
            type="button"
            onClick={isLateSimulatorDay ? handleResetNormalDay : handleSimulateLateDay}
            className="px-2 py-0.5 rounded border border-slate-300 bg-white hover:bg-slate-100 text-[10px] font-semibold text-[#0F2942] cursor-pointer"
          >
            {isLateSimulatorDay ? 'Reset to Normal Day' : 'Test Bad Format / Simulate Late'}
          </button>
        </div>
      </div>

      <div className="relative pt-4 pb-1">
        <div
          className="absolute top-0 -translate-x-1/2 flex flex-col items-center pointer-events-none"
          style={{ left: `${markerPct}%` }}
        >
          <span
            className={`text-[9px] font-mono font-bold whitespace-nowrap ${
              isLateSimulatorDay ? 'text-[#B91C1C]' : 'text-[#047857]'
            }`}
          >
            Day {simulatorDay} ▼
          </span>
        </div>
        <div className="flex h-3 w-full overflow-hidden rounded-full bg-slate-200">
          <div
            className="bg-emerald-500 h-full"
            style={{ width: `${normalZonePct}%` }}
            title={`Day 0 → Day ${normalWindowDays} (Normal fee)`}
          />
          <div
            className="bg-amber-400 h-full"
            style={{ width: `${(100 - normalZonePct) * 0.55}%` }}
            title={`Day ${normalWindowDays + 1}+ (Late filing additional fee)`}
          />
          <div
            className="bg-red-500 h-full"
            style={{ width: `${(100 - normalZonePct) * 0.45}%` }}
            title="Extended delay / penalty exposure"
          />
        </div>
      </div>

      <div className="flex flex-wrap justify-between gap-2 text-[10px] text-slate-600 font-mono">
        <span>Day 0 (Event Date)</span>
        <span className="text-[#047857]">
          {sandboxConfig?.normalWindowLabel ?? `Day 0 → Day ${normalWindowDays} (Normal fee)`}
        </span>
        <span className="text-[#B45309]">
          Day {normalWindowDays + 1}+ Late Filing
        </span>
      </div>
      <p className="text-[11px] text-slate-600">
        {sandboxConfig?.lateFeeNote ??
          'Confirm current additional fee slab under Companies (Registration Offices and Fees) Rules, 2014.'}
      </p>
    </div>
  );

  const renderMyApplicationsCard = () => (
    <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] overflow-hidden print:hidden">
      <button
        type="button"
        onClick={() => setShowMyApplications((prev) => !prev)}
        className="w-full flex items-center justify-between px-4 py-3 text-left text-xs font-semibold text-[#0F2942] hover:bg-slate-100 cursor-pointer"
        aria-expanded={showMyApplications}
      >
        <span>Mock MCA &apos;My Applications&apos; Status (Track SRN)</span>
        <span className="font-mono text-[#0F766E]">
          {showMyApplications ? 'Hide ▲' : 'Expand ▼'}
        </span>
      </button>
      {showMyApplications && (
        <div className="border-t border-slate-200 bg-white p-4">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 font-mono">
                  <th className="py-1.5 pr-4">Form</th>
                  <th className="py-1.5 pr-4">SRN</th>
                  <th className="py-1.5">Status</th>
                </tr>
              </thead>
              <tbody className="text-slate-800 font-mono">
                <tr>
                  <td className="py-2 pr-4 font-bold">{guide.formCode}</td>
                  <td className="py-2 pr-4 tabular-nums">
                    {mockReceiptNo || deterministicSrn}
                  </td>
                  <td className="py-2 text-[#047857]">
                    Submitted / Pending for Approval (simulator only)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );

  const realLifeChecklistItems = useMemo(
    () => [
      {
        id: 'chk-verify-date',
        group: 'Pre-Filing Checks',
        text: `Verify statutory deadline and fee schedule on the live portal (Guide last verified: ${guide.lastVerifiedDate}; Confidence: ${guide.confidenceLevel}).`,
      },
      {
        id: 'chk-login-dsc',
        group: 'Access & DSC',
        text: `${guide.beforeYouStart.loginPortalNote} Confirm DSC/OTP readiness: ${guide.beforeYouStart.dscOrOtpRequirement}`,
      },
      ...guide.beforeYouStart.requiredDocuments.map((doc, idx) => ({
        id: `chk-doc-${idx}`,
        group: 'Source Documents',
        text: doc,
      })),
      ...guide.attachmentsAndFormats.map((att) => ({
        id: `chk-att-${att.id}`,
        group: 'Attachments',
        text: `${att.label} (${att.required ? 'Mandatory' : 'Optional'} · ${att.acceptedFormats.join('/')} · Max ${att.maxSizeLabel})`,
      })),
      {
        id: 'chk-sign-pay',
        group: 'Sign & Challan',
        text: `${guide.signAndPay.signingMethod} by ${guide.signAndPay.signatoryRole}. ${guide.signAndPay.challanAndFeeRule}`,
      },
      {
        id: 'chk-after-track',
        group: 'Post-Filing Archive',
        text:
          guide.formCode === 'INC-27'
            ? `Download ${guide.afterFiling.acknowledgementForm}, track via ${guide.afterFiling.srnOrArnTracking}, and download the fresh Certificate of Incorporation (new CIN: PTC → LTD or LTD → PTC) after ROC approval.`
            : `Download ${guide.afterFiling.acknowledgementForm} and track via ${guide.afterFiling.srnOrArnTracking}.`,
      },
    ],
    [guide]
  );

  return (
    <section
      aria-label={`Practice Mock Portal: ${guide.formCode}`}
      className={`space-y-5 ${className}`}
    >
      {/* Persistent Non-Official Simulation Banner */}
      <div
        role="banner"
        className="rounded-xl bg-[#92400E] text-amber-50 px-4 py-2 text-center text-xs font-mono font-bold tracking-wide"
      >
        PRACTICE SIMULATION ONLY — NOT AN OFFICIAL MCA, SEBI, IBBI, OR ICAI PORTAL
      </div>

      {/* Clear Non-Official Training Simulator Header */}
      <div className="rounded-2xl border-2 border-amber-300 bg-amber-50/80 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-start gap-3">
          <ShieldAlert
            className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="space-y-0.5">
            <p className="text-xs font-mono font-bold text-[#92400E]">
              SIMULATED PRACTICE PORTAL — NOT AN OFFICIAL GOVERNMENT WEBSITE
            </p>
            <p className="text-xs text-amber-950 leading-relaxed">
              Generic sandbox training environment with zero official logos and zero network submissions. Enter fictional practice data only—never real PAN, GSTIN, CIN, or personal passwords.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {onExitToGuide && (
            <button
              type="button"
              onClick={onExitToGuide}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-lg border border-amber-300 bg-white hover:bg-amber-100 text-xs font-semibold text-[#0F2942] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Guide</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleResetSimulator}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-[#0F2942] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Sim</span>
          </button>
        </div>
      </div>

      {/* Real-Credential Guardrail Warning */}
      {credentialWarnings.length > 0 && (
        <div
          role="alert"
          className="rounded-xl border border-red-300 bg-red-50 p-4 space-y-1.5"
        >
          <p className="text-xs font-mono font-bold text-[#B91C1C] flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>FICTIONAL DATA ONLY — POSSIBLE REAL IDENTIFIER DETECTED</span>
          </p>
          <ul className="list-disc pl-6 text-xs text-red-900 space-y-1">
            {credentialWarnings.map((w) => (
              <li key={`${w.fieldKey}-${w.detectedType}`}>
                <strong>[{w.detectedType}]</strong> {w.message}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Portal Navigation Stepper */}
      <nav
        aria-label="Mock portal workflow steps"
        className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-slate-100 p-1 text-xs"
      >
        {(
          [
            { id: 'login', label: '1. Practice Login' },
            { id: 'dashboard', label: '2. Portal Dashboard' },
            { id: 'form', label: `3. Form ${guide.formCode} & Checks` },
            { id: 'sign_pay', label: '4. Challan, DSC & Submit' },
            { id: 'acknowledgement', label: '5. Acknowledgement' },
            { id: 'checklist', label: '6. Real-Life Checklist' },
          ] as { id: MockPortalStep; label: string }[]
        ).map((s) => {
          const active = step === s.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setStep(s.id)}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-[#0F2942] text-white font-semibold'
                  : 'text-slate-700 hover:bg-white'
              }`}
            >
              {s.label}
            </button>
          );
        })}
      </nav>

      {/* SCREEN 1: FICTIONAL LOGIN */}
      {step === 'login' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 max-w-xl mx-auto space-y-5">
          <div className="space-y-1">
            <p className="text-xs font-mono font-semibold text-[#0F766E]">
              SIMULATED {guide.tab.toUpperCase()} PRACTICE WORKSPACE
            </p>
            <h3 className="font-editorial text-xl font-semibold text-[#0F2942]">
              Practice Portal Sign-In (Fictional User)
            </h3>
            <p className="text-xs text-slate-600">
              Use the prefilled fictional CA practitioner credentials below.
            </p>
          </div>

          <div className="space-y-3">
            <div className="space-y-1">
              <label
                htmlFor="sim-user-id"
                className="text-xs font-semibold text-[#0F2942]"
              >
                Fictional Practitioner User ID
              </label>
              <input
                id="sim-user-id"
                type="text"
                value={loginUserId}
                onChange={(e) => setLoginUserId(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono text-[#0F172A] focus:border-[#0F2942] focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="sim-passkey"
                className="text-xs font-semibold text-[#0F2942]"
              >
                Simulator Demo Passkey (default: SIMULATOR-PASS)
              </label>
              <input
                id="sim-passkey"
                type="text"
                value={loginPasskey}
                onChange={(e) => setLoginPasskey(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono text-[#0F172A] focus:border-[#0F2942] focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="sim-practitioner-name"
                className="text-xs font-semibold text-[#0F2942]"
              >
                Fictional Signing Profile Label
              </label>
              <input
                id="sim-practitioner-name"
                type="text"
                value={practitionerName}
                onChange={(e) => setPractitionerName(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0F172A] focus:border-[#0F2942] focus:outline-none"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => setStep('dashboard')}
            className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0F2942] hover:bg-[#173a5c] text-sm font-semibold text-white cursor-pointer"
          >
            <KeyRound className="w-4 h-4" aria-hidden="true" />
            <span>Enter Practice Portal Dashboard</span>
          </button>
        </div>
      )}

      {/* SCREEN 2: PORTAL DASHBOARD */}
      {step === 'dashboard' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-200 pb-4">
            <div className="space-y-1">
              <p className="text-xs font-mono text-[#0F766E] font-semibold flex items-center gap-1.5">
                <LayoutDashboard className="w-4 h-4" aria-hidden="true" />
                <span>PRACTICE DASHBOARD · {loginUserId}</span>
              </p>
              <h3 className="font-editorial text-xl font-semibold text-[#0F2942]">
                {practitionerName}
              </h3>
            </div>
            <span className="text-xs font-mono text-slate-500">
              Active Module: {guide.tab} · {guide.formCode}
            </span>
          </div>

          {handoffPayload && (
            <div className="rounded-xl border border-emerald-300 bg-emerald-50/70 p-4 space-y-1">
              <p className="text-xs font-mono font-bold text-[#047857]">
                BOARDROOM HANDOFF LOADED · {handoffPayload.formCode}
              </p>
              <p className="text-xs text-slate-800">
                Prefilled from meeting for fictional entity{' '}
                <strong>{handoffPayload.companyName}</strong> (CIN{' '}
                {handoffPayload.cinOrRegNo}; Meeting Date{' '}
                {handoffPayload.meetingDate}; Statutory Due Date{' '}
                {handoffPayload.dueDate}).
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-1">
              <p className="font-mono text-slate-500">TARGET FORM</p>
              <p className="text-sm font-semibold text-[#0F2942]">
                {guide.formCode}
              </p>
              <p className="text-slate-600">{guide.title}</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-1">
              <p className="font-mono text-slate-500">DUE WINDOW</p>
              <p className="text-sm font-semibold text-[#0F2942]">
                {guide.dueDateAndLateFee.dueDateRule}
              </p>
              <p className="text-slate-600">
                {guide.dueDateAndLateFee.verifyLimitsNote}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-1">
              <p className="font-mono text-slate-500">ATTACHMENTS REQUIRED</p>
              <p className="text-sm font-semibold text-[#0F2942]">
                {guide.attachmentsAndFormats.filter((a) => a.required).length}{' '}
                Mandatory / {guide.attachmentsAndFormats.length} Total
              </p>
              <p className="text-slate-600">
                {guide.signAndPay.signingMethod}
              </p>
            </div>
          </div>

          {renderTimelineBar()}

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setStep('form')}
              className="inline-flex items-center gap-2 min-h-[40px] px-5 py-2.5 rounded-xl bg-[#0F2942] hover:bg-[#173a5c] text-xs sm:text-sm font-semibold text-white cursor-pointer"
            >
              <span>Open Form {guide.formCode}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* SCREEN 3: FORM BUILT FROM GUIDE DATA + ATTACHMENTS + VALIDATION */}
      {step === 'form' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-200 pb-4">
            <div>
              <p className="text-xs font-mono font-semibold text-[#0F766E]">
                MOCK E-FORM · {guide.formCode}
              </p>
              <h3 className="font-editorial text-xl font-semibold text-[#0F2942]">
                {guide.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={handleFillSampleFictional}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-[#0F2942] cursor-pointer shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
              <span>Fill Fictional Sample Data</span>
            </button>
          </div>

          {/* Dynamic Filing Window Timeline Bar */}
          {renderTimelineBar()}

          {/* Optional Form-Specific Exemption Toggle (e.g. MGT-14 GSR 464(E)) */}
          {sandboxConfig?.specialExemptionToggle && (
            <div className="rounded-xl border border-amber-300 bg-amber-50/70 p-4 space-y-2 text-xs">
              <label className="flex items-start gap-2.5 cursor-pointer font-semibold text-[#92400E]">
                <input
                  type="checkbox"
                  checked={mgt14IsPrivateCo}
                  onChange={(e) => setMgt14IsPrivateCo(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-amber-400 text-[#0F2942]"
                />
                <span>{sandboxConfig.specialExemptionToggle.label}</span>
              </label>
              <p className="pl-6 text-amber-950 leading-relaxed">
                {mgt14IsPrivateCo
                  ? sandboxConfig.specialExemptionToggle.exemptCopy
                  : sandboxConfig.specialExemptionToggle.nonExemptCopy}
              </p>
              <p className="pl-6 font-mono text-[10px] font-bold text-[#B45309]">
                {sandboxConfig.specialExemptionToggle.verifyTag}
              </p>
            </div>
          )}

          {/* Read-only Mock Form Fields Summary */}
          {(sandboxConfig || guide.fieldByField.length === 0) && (
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold text-[#0F2942]">
                  {sandboxConfig?.summaryTitle ??
                    `Mock ${guide.formCode} Field Summary (Fictional Data)`}
                </p>
                <span className="font-mono text-[10px] text-slate-500">
                  {sampleLoaded
                    ? 'Fictional sample loaded'
                    : 'Click "Fill Fictional Sample Data" to populate'}
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500">
                      <th className="py-1.5 pr-4 font-semibold">Field</th>
                      <th className="py-1.5 font-semibold">Value (Fictional Practice Entry)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/70 text-slate-700">
                    {sandboxConfig ? (
                      sandboxConfig.mockFields.map((row) => (
                        <tr key={row.label}>
                          <td className="py-1.5 pr-4 font-medium align-top">
                            {row.label}
                            {row.mandatory && (
                              <span className="text-[#B91C1C] ml-0.5">*</span>
                            )}
                          </td>
                          <td
                            className={`py-1.5 align-top ${
                              sampleLoaded
                                ? row.mono
                                  ? 'font-mono text-[#0F2942]'
                                  : 'text-[#0F2942]'
                                : 'italic text-slate-400'
                            }`}
                          >
                            {sampleLoaded
                              ? row.value
                              : '— Pending ("Fill Fictional Sample Data") —'}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <>
                        <tr><td className="py-1.5 pr-4 font-medium">CIN</td><td className="py-1.5 font-mono">U72900MH2021PTC0DEMO</td></tr>
                        <tr><td className="py-1.5 pr-4 font-medium">Statutory Provision</td><td className="py-1.5">{guide.whyAndWho.statutoryReference}</td></tr>
                        <tr><td className="py-1.5 pr-4 font-medium">Filing Basis</td><td className="py-1.5">{guide.whyAndWho.why}</td></tr>
                        <tr><td className="py-1.5 pr-4 font-medium">Due Window</td><td className="py-1.5">{guide.dueDateAndLateFee.dueDateRule}</td></tr>
                      </>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Dynamic Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {guide.fieldByField.map((f) => {
              const val = fieldValues[f.key];
              const fieldError = validationErrors.find((e) => e.fieldKey === f.key);
              const isTextarea = f.inputType === 'textarea';

              if (f.inputType === 'checkbox') {
                return (
                  <div
                    key={f.key}
                    className={`md:col-span-2 rounded-xl border p-3.5 ${
                      fieldError
                        ? 'border-red-300 bg-red-50/40'
                        : 'border-slate-200 bg-[#F8FAFC]'
                    }`}
                  >
                    <label className="flex items-start gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(val)}
                        onChange={(e) =>
                          handleFieldChange(f.key, e.target.checked)
                        }
                        className="mt-1 h-4 w-4 rounded border-slate-300 text-[#0F2942]"
                      />
                      <span className="text-xs sm:text-sm text-[#0F2942]">
                        <strong>{f.label}:</strong> {f.explanation}
                      </span>
                    </label>
                  </div>
                );
              }

              return (
                <div
                  key={f.key}
                  className={`space-y-1.5 ${isTextarea ? 'md:col-span-2' : ''}`}
                >
                  <label
                    htmlFor={`portal-fld-${f.key}`}
                    className="block text-xs font-semibold text-[#0F2942]"
                  >
                    {f.label}
                    {f.required && (
                      <span className="text-[#B91C1C] ml-1">*</span>
                    )}
                  </label>

                  {f.inputType === 'select' ? (
                    <select
                      id={`portal-fld-${f.key}`}
                      value={String(val ?? '')}
                      onChange={(e) => handleFieldChange(f.key, e.target.value)}
                      className={`w-full rounded-lg border px-3 py-2 text-sm bg-white focus:outline-none ${
                        fieldError
                          ? 'border-[#B91C1C] bg-red-50/40'
                          : 'border-slate-300 focus:border-[#0F2942]'
                      }`}
                    >
                      <option value="">Select option...</option>
                      {(f.options ?? []).map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  ) : isTextarea ? (
                    <textarea
                      id={`portal-fld-${f.key}`}
                      rows={3}
                      value={String(val ?? '')}
                      onChange={(e) => handleFieldChange(f.key, e.target.value)}
                      placeholder={`Fictional sample: ${String(f.sampleValue)}`}
                      className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none ${
                        fieldError
                          ? 'border-[#B91C1C] bg-red-50/40'
                          : 'border-slate-300 focus:border-[#0F2942]'
                      }`}
                    />
                  ) : (
                    <input
                      id={`portal-fld-${f.key}`}
                      type={
                        f.inputType === 'date'
                          ? 'date'
                          : f.inputType === 'number'
                            ? 'number'
                            : 'text'
                      }
                      value={String(val ?? '')}
                      onChange={(e) => handleFieldChange(f.key, e.target.value)}
                      placeholder={`Sample: ${String(f.sampleValue)}`}
                      className={`w-full rounded-lg border px-3 py-2 text-sm font-mono focus:outline-none ${
                        fieldError
                          ? 'border-[#B91C1C] bg-red-50/40'
                          : 'border-slate-300 focus:border-[#0F2942]'
                      }`}
                    />
                  )}

                  <p className="text-[11px] font-mono text-slate-500">
                    Rule: {f.formatRule}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Attachments Drawer */}
          <div className="space-y-3 border-t border-slate-200 pt-5">
            <h4 className="font-editorial text-base font-semibold text-[#0F2942] flex items-center gap-2">
              <Paperclip className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
              <span>Mock Attachments &amp; Format Checks</span>
            </h4>
            <div className="space-y-2.5">
              {guide.attachmentsAndFormats.map((att) => {
                const state = attachments[att.id];
                const attErr = validationErrors.find(
                  (e) => e.attachmentId === att.id
                );

                return (
                  <div
                    key={att.id}
                    className={`rounded-xl border p-3.5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 ${
                      attErr
                        ? 'border-red-300 bg-red-50/50'
                        : state?.attached
                          ? 'border-emerald-300 bg-emerald-50/40'
                          : 'border-slate-200 bg-[#F8FAFC]'
                    }`}
                  >
                    <div className="space-y-0.5 min-w-0">
                      <p className="text-xs sm:text-sm font-semibold text-[#0F2942]">
                        {att.label}{' '}
                        <span className="font-mono text-[11px] text-slate-500">
                          ({att.required ? 'Mandatory' : 'Optional'} ·{' '}
                          {att.acceptedFormats.join('/')} · Max {att.maxSizeLabel})
                        </span>
                      </p>
                      <p className="text-xs font-mono text-slate-600">
                        {state?.attached
                          ? `Attached: ${state.fileName} (${state.format}, ${state.sizeMb} MB)`
                          : 'No file attached yet'}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleMockAttachValid(att.id)}
                        className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-semibold text-[#0F2942] cursor-pointer"
                      >
                        Attach Valid Sample
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMockAttachBadFormat(att.id)}
                        className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-medium text-slate-700 cursor-pointer"
                      >
                        Test Bad Format
                      </button>
                      <label className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-medium text-slate-700 cursor-pointer">
                        <Upload className="w-3 h-3" aria-hidden="true" />
                        <span>Pick Name</span>
                        <input
                          type="file"
                          className="sr-only"
                          onChange={(e) =>
                            handleLocalMetadataPick(att.id, e.target.files)
                          }
                        />
                      </label>
                      {state?.attached && (
                        <button
                          type="button"
                          onClick={() => handleDetachFile(att.id)}
                          className="px-2 py-1.5 text-xs text-[#B91C1C] hover:underline cursor-pointer"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Pre-Scrutiny Failure Scenario Simulator ("Test Bad Format") */}
          {sandboxConfig && (
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2.5 border-t pt-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold text-[#0F2942]">
                  Test Bad Format / Pre-Scrutiny Failure Scenarios ({sandboxConfig.preScrutinyTraps.length} traps)
                </p>
                {activeTraps.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setActiveTraps([])}
                    className="text-[11px] font-semibold text-[#0F766E] hover:underline cursor-pointer"
                  >
                    Clear All Errors ({activeTraps.length})
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {sandboxConfig.preScrutinyTraps.map((trap) => {
                  const isActive = activeTraps.includes(trap.id);
                  return (
                    <button
                      key={trap.id}
                      type="button"
                      onClick={() => handleToggleTrap(trap.id)}
                      className={`px-2.5 py-1.5 rounded-lg border text-xs font-medium cursor-pointer transition-colors ${
                        isActive
                          ? 'border-[#B91C1C] bg-red-50 text-[#B91C1C] font-semibold'
                          : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {isActive ? '✕ ' : ''}
                      {trap.buttonLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Pre-Scrutiny Rejection / Validation Output */}
          {combinedErrors.length > 0 && (
            <div
              role="alert"
              className="rounded-xl border border-red-300 bg-red-50 p-4 space-y-2.5"
            >
              <p className="text-xs font-mono font-bold text-[#B91C1C] flex items-center gap-2">
                <XCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  PRE-SCRUTINY REJECTION ({combinedErrors.length}{' '}
                  {combinedErrors.length === 1 ? 'ERROR' : 'ERRORS'}) — Resolve before proceeding to Step 4
                </span>
              </p>
              <ul className="space-y-2 text-xs">
                {combinedErrors.map((err, i) => (
                  <li
                    key={`${err.code}-${i}`}
                    className="rounded-lg bg-white border border-red-200 p-2.5 space-y-0.5"
                  >
                    <p className="font-mono font-bold text-[#B91C1C]">
                      [{err.code}] {err.message}
                    </p>
                    <p className="text-[#047857]">Fix: {err.fixHint}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {preScrutinyPassed && combinedErrors.length === 0 && (
            <div
              role="status"
              className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-xs sm:text-sm font-medium text-[#065F46] flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                Pre-scrutiny passed with 0 errors. Proceed to Challan, DSC &amp; Submit simulation.
              </span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
            <button
              type="button"
              onClick={handleRunValidation}
              className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg border border-[#0F2942] bg-white hover:bg-slate-50 text-xs sm:text-sm font-semibold text-[#0F2942] cursor-pointer"
            >
              <FileCheck2 className="w-4 h-4" aria-hidden="true" />
              <span>Validate &amp; Pre-Scrutiny Check</span>
            </button>

            <button
              type="button"
              disabled={!preScrutinyPassed || combinedErrors.length > 0}
              onClick={() => setStep('sign_pay')}
              className="inline-flex items-center gap-2 min-h-[40px] px-5 py-2 rounded-lg bg-[#0F766E] hover:bg-[#0d625b] disabled:opacity-45 disabled:cursor-not-allowed text-xs sm:text-sm font-semibold text-white cursor-pointer"
            >
              <span>Proceed to Challan, DSC &amp; Submit</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* SCREEN 4: CHALLAN, DSC & SUBMIT */}
      {step === 'sign_pay' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 max-w-2xl mx-auto space-y-5">
          <div className="space-y-1 border-b border-slate-200 pb-3">
            <p className="text-xs font-mono font-semibold text-[#0F766E]">
              SIMULATED CHALLAN, DSC &amp; SUBMIT GATE
            </p>
            <h3 className="font-editorial text-xl font-semibold text-[#0F2942]">
              Challan, DSC &amp; Submit
            </h3>
            <p className="text-xs text-slate-600">
              On MCA V3: Save form → Pay Challan (or NIL) → Affix DSC / EVC → Submit → Generate SRN.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2 text-xs sm:text-sm text-slate-700">
            <p>
              <strong>Signing Mode:</strong> {guide.signAndPay.signingMethod}
            </p>
            <p>
              <strong>Signatory:</strong> {guide.signAndPay.signatoryRole}
            </p>
            <p>
              <strong>Fee Rule:</strong> {guide.signAndPay.challanAndFeeRule}
            </p>
          </div>

          <div className="space-y-1">
            <label
              htmlFor="sim-dsc-token"
              className="text-xs font-semibold text-[#0F2942]"
            >
              Simulated Practice DSC Token / EVC Reference
            </label>
            <input
              id="sim-dsc-token"
              type="text"
              value={dscTokenPin}
              onChange={(e) => setDscTokenPin(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono text-[#0F172A]"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => setStep('form')}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-[#0F2942] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Form</span>
            </button>

            <button
              type="button"
              disabled={!dscTokenPin.trim()}
              onClick={handleConfirmSignAndSubmit}
              className="inline-flex items-center gap-2 min-h-[40px] px-5 py-2.5 rounded-lg bg-[#0F2942] hover:bg-[#173a5c] disabled:opacity-45 text-xs sm:text-sm font-semibold text-white cursor-pointer"
            >
              <Lock className="w-4 h-4" aria-hidden="true" />
              <span>Simulate Sign &amp; Generate Receipt</span>
            </button>
          </div>
        </div>
      )}

      {/* SCREEN 5: ACKNOWLEDGEMENT SCREEN */}
      {step === 'acknowledgement' && (
        <div className="rounded-2xl border border-emerald-300 bg-white p-5 sm:p-7 max-w-2xl mx-auto space-y-5">
          <div className="flex items-start gap-3 border-b border-slate-200 pb-4">
            <CheckCircle2
              className="w-6 h-6 text-[#047857] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="space-y-1">
              <p className="text-xs font-mono font-bold text-[#047857]">
                PRACTICE ACKNOWLEDGEMENT GENERATED (SIMULATOR ONLY)
              </p>
              <h3 className="font-editorial text-xl font-semibold text-[#0F2942]">
                {guide.formCode} — Mock Filing Receipt
              </h3>
            </div>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono bg-[#F8FAFC] border border-slate-200 rounded-xl p-4">
            <div>
              <dt className="text-slate-500">Mock SRN / ARN</dt>
              <dd className="font-bold text-[#0F2942] tabular-nums">
                {mockReceiptNo || `SIM-${guide.formCode}-2026-DEMO`}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Timestamp (Local Sim)</dt>
              <dd className="text-[#0F2942] tabular-nums">
                {submittedAtIso || '2026-04-12 10:00:00'}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Acknowledgement Form</dt>
              <dd className="text-[#0F2942]">
                {guide.afterFiling.acknowledgementForm}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Signed With</dt>
              <dd className="text-[#0F2942]">{dscTokenPin}</dd>
            </div>
          </dl>

          <p className="text-xs text-slate-600 leading-relaxed">
            <strong>Next in real practice:</strong>{' '}
            {guide.afterFiling.srnOrArnTracking}
          </p>

          {renderMyApplicationsCard()}

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setStep('checklist')}
              className="inline-flex items-center gap-2 min-h-[40px] px-5 py-2.5 rounded-lg bg-[#0F766E] hover:bg-[#0d625b] text-xs sm:text-sm font-semibold text-white cursor-pointer"
            >
              <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
              <span>Open Printable Real-Life Checklist</span>
            </button>
          </div>
        </div>
      )}

      {/* SCREEN 6: PRINTABLE REAL-LIFE CHECKLIST */}
      {step === 'checklist' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 space-y-5 print:border-0 print:p-0">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-200 pb-4">
            <div className="space-y-1">
              <p className="text-xs font-mono font-semibold text-[#0F766E]">
                REAL-LIFE FILING PREPARATION CHECKLIST · {guide.formCode}
              </p>
              <h3 className="font-editorial text-xl font-semibold text-[#0F2942]">
                {guide.title}
              </h3>
              <p className="text-xs font-mono text-slate-500">
                Last verified {guide.lastVerifiedDate} · Confidence:{' '}
                {guide.confidenceLevel} · Official Portal:{' '}
                {guide.officialLink.portalName}
              </p>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg bg-[#0F2942] hover:bg-[#173a5c] text-xs font-semibold text-white cursor-pointer print:hidden shrink-0"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>Print Checklist</span>
            </button>
          </div>

          <ul className="space-y-2.5">
            {realLifeChecklistItems.map((item) => {
              const checked = Boolean(checklistChecked[item.id]);
              return (
                <li key={item.id}>
                  <label className="flex items-start gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={(e) =>
                        setChecklistChecked((prev) => ({
                          ...prev,
                          [item.id]: e.target.checked,
                        }))
                      }
                      className="mt-1 h-4 w-4 rounded border-slate-300 text-[#0F2942]"
                    />
                    <div className="space-y-0.5 text-xs sm:text-sm">
                      <span className="font-mono text-[11px] font-semibold text-[#0F766E]">
                        {item.group}
                      </span>
                      <p
                        className={
                          checked
                            ? 'line-through text-slate-500'
                            : 'text-[#0F172A]'
                        }
                      >
                        {item.text}
                      </p>
                    </div>
                  </label>
                </li>
              );
            })}
          </ul>

          {renderMyApplicationsCard()}
        </div>
      )}
    </section>
  );
};

export default MockPortal;
