import React, { useMemo } from 'react';
import { FORM_CATALOGUE_BY_ID } from '../../data/filing/formCatalogue';
import { getFormGuide, toFilingGuideData } from '../../data/filing/formGuides';
import { MockPortal } from './MockPortal';
import type { FilingDeskHandoffPayload } from '../boardroom/handoff';

export interface Inc27SandboxProps {
  handoffPayload?: FilingDeskHandoffPayload | null;
  onExitToGuide?: () => void;
  onMockFiled?: (srn: string) => void;
  className?: string;
}

/**
 * 6-step MCA V3 Practice Walkthrough Sandbox for Form INC-27 (Sec. 14(1) / Rule 33).
 * Reuses the shared MockPortal engine with SANDBOX_CONFIGS_BY_FORM_CODE['INC-27'].
 */
export const Inc27Sandbox: React.FC<Inc27SandboxProps> = ({
  handoffPayload,
  onExitToGuide,
  onMockFiled,
  className,
}) => {
  const guide = useMemo(() => {
    const entry = FORM_CATALOGUE_BY_ID['inc-27'];
    return toFilingGuideData(getFormGuide(entry), entry);
  }, []);

  return (
    <MockPortal
      guide={guide}
      handoffPayload={handoffPayload}
      onExitToGuide={onExitToGuide}
      onMockFiled={onMockFiled}
      className={className}
    />
  );
};

export default Inc27Sandbox;
