import React, { lazy, Suspense } from 'react';
import ChunkErrorBoundary from '../../components/ChunkErrorBoundary';
import { FIELDWORK_CASES } from '../../data/fieldwork/cases';
import { getSpecializedByClientId } from '../../data/specializedRegistry';
import type { FirmCareerState, SpecializedClientId } from '../../types/careerHub';
import { evaluateBadges } from '../../utils/badgeManager';
import { recordSpecializedAuditResult } from '../../utils/saveManager';

const VerificationDeskWorkbench = lazy(
  () => import('../../components/workbenches/VerificationDeskWorkbench')
);

interface SpecializedScreenProps {
  clientId: SpecializedClientId;
  returnToCaFinal: boolean;
  firmCareer: FirmCareerState;
  onFirmCareerChange: (next: FirmCareerState) => void;
  onExitToCaFinal: () => void;
  onExitHome: () => void;
  storageWarningBanner: React.ReactNode;
}

export const SpecializedScreen: React.FC<SpecializedScreenProps> = ({
  clientId,
  returnToCaFinal,
  firmCareer,
  onFirmCareerChange,
  onExitToCaFinal,
  onExitHome,
  storageWarningBanner,
}) => {
  const activeEntry = getSpecializedByClientId(clientId);
  const fieldworkCase = FIELDWORK_CASES[activeEntry.clientId];
  const ActiveWorkbench = activeEntry.Component;

  const handleSpecializedComplete = (
    result: Parameters<typeof recordSpecializedAuditResult>[0]
  ) => {
    const updated = recordSpecializedAuditResult(result);
    onFirmCareerChange(updated);
    if (!FIELDWORK_CASES[result.clientId]) {
      evaluateBadges({ career: updated });
    }
  };

  const handleExitSpecialized = () => {
    if (returnToCaFinal) {
      onExitToCaFinal();
      return;
    }
    onExitHome();
  };

  const resolvedReturnLabel = activeEntry.defaultReturnLabel
    ? returnToCaFinal
      ? 'CA Final Boardroom'
      : activeEntry.defaultReturnLabel
    : undefined;

  return (
    <div
      className={`audit-lab-root min-h-screen overflow-x-clip ${
        activeEntry.darkTheme
          ? 'bg-[#090E1A] text-slate-100'
          : 'bg-[#F8FAFC] text-[#0F172A]'
      }`}
    >
      {storageWarningBanner}
      <ChunkErrorBoundary
        resetKey={`specialized-${activeEntry.clientId}`}
        label="Deshmukh & Associates Client Workbench"
      >
        <Suspense
          fallback={
            <div className="p-8 text-center text-sm text-slate-500">
              Loading Client Audit File...
            </div>
          }
        >
          {fieldworkCase ? (
            <VerificationDeskWorkbench
              key={activeEntry.clientId}
              caseData={fieldworkCase}
              careerState={firmCareer}
              onComplete={handleSpecializedComplete}
              onReturnHome={handleExitSpecialized}
              returnLabel={resolvedReturnLabel}
            />
          ) : ActiveWorkbench ? (
            <ActiveWorkbench
              careerState={firmCareer}
              onComplete={handleSpecializedComplete}
              onReturnHome={handleExitSpecialized}
              returnLabel={resolvedReturnLabel}
            />
          ) : null}
        </Suspense>
      </ChunkErrorBoundary>
    </div>
  );
};

export default SpecializedScreen;
