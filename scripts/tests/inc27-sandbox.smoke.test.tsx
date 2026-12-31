import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Inc27Sandbox } from '../../src/components/filing-desk/Inc27Sandbox';
import { buildDeterministicSrn } from '../../src/data/filing/sandboxConfigs';

describe('INC-27 Sandbox — 6-step MCA V3 walkthrough', () => {
  it('renders all 6 walkthrough steps, excludes Charge Holder signatory, and generates deterministic SIM-INC-27-<FY>-<6 digits> SRN', () => {
    const onMockFiled = vi.fn();
    render(<Inc27Sandbox onMockFiled={onMockFiled} />);

    // Verify all 6 steps render in the stepper
    expect(screen.getByText(/1\. Practice Login/i)).toBeTruthy();
    expect(screen.getByText(/2\. Portal Dashboard/i)).toBeTruthy();
    expect(screen.getByText(/3\. Form INC-27 & Checks/i)).toBeTruthy();
    expect(screen.getByText(/4\. Challan, DSC & Submit/i)).toBeTruthy();
    expect(screen.getByText(/5\. Acknowledgement/i)).toBeTruthy();
    expect(screen.getByText(/6\. Real-Life Checklist/i)).toBeTruthy();

    // Step 1 -> Step 2 (Dashboard)
    fireEvent.click(
      screen.getByRole('button', { name: /Enter Practice Portal Dashboard/i })
    );
    expect(screen.getAllByText(/INC-27/i).length).toBeGreaterThan(0);

    // Step 2 -> Step 3 (Form INC-27 & Checks)
    fireEvent.click(
      screen.getByRole('button', { name: /3\. Form INC-27 & Checks/i })
    );
    fireEvent.click(
      screen.getByRole('button', { name: /Fill Fictional Sample Data/i })
    );
    expect(
      screen.getByText(/Mock INC-27 Field Summary \(Fictional Data\)/i)
    ).toBeTruthy();

    // Validate & proceed to Step 4
    fireEvent.click(
      screen.getByRole('button', { name: /Validate & Pre-Scrutiny Check/i })
    );
    fireEvent.click(
      screen.getByRole('button', { name: /Proceed to Challan, DSC & Submit/i })
    );

    // Step 4: Signatory must NOT include "Charge Holder"
    const bodyText = document.body.textContent ?? '';
    expect(bodyText).toMatch(
      /Authorised Director \/ Manager \/ Company Secretary/i
    );
    expect(bodyText).not.toMatch(/Charge Holder/i);

    // Step 4 -> Step 5 (Acknowledgement)
    fireEvent.click(
      screen.getByRole('button', { name: /Simulate Sign & Generate Receipt/i })
    );
    const expectedSrn = buildDeterministicSrn('INC-27', '2026');
    expect(expectedSrn).toMatch(/^SIM-INC-27-\d{4}-\d{6}$/);
    expect(onMockFiled).toHaveBeenCalledWith(expectedSrn);
    expect(screen.getByText(expectedSrn)).toBeTruthy();

    // Step 5 -> Step 6 (Checklist includes fresh Certificate of Incorporation)
    fireEvent.click(
      screen.getByRole('button', { name: /Open Printable Real-Life Checklist/i })
    );
    expect(
      screen.getByText(/fresh Certificate of Incorporation/i)
    ).toBeTruthy();
  });
});
