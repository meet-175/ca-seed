import React, { useState } from 'react';
import type { AuditEvidenceCasePack } from '../../types/corp/auditEvidence';
import { formatINR } from '../../data/corp/auditEvidence';

interface Props {
  pack: AuditEvidenceCasePack;
  mode: 'statements' | 'registers';
}

export const AuditEvidenceStatements: React.FC<Props> = ({ pack, mode }) => {
  const [fsTab, setFsTab] = useState<'bs' | 'pl' | 'cf' | 'tb' | 'ledgers' | 'notes'>('bs');
  const [regTab, setRegTab] = useState<
    'sales' | 'purchase' | 'bank' | 'gst' | 'statutory' | 'payroll' | 'inventory' | 'far' | 'ageing' | 'rpt' | 'minutes' | 'agreements'
  >('sales');

  const fs = pack.financial_statements;
  const info = pack.financial_information;

  if (mode === 'statements') {
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#090F1D] p-1 border border-[#22314B]">
          {[
            { id: 'bs', label: 'Balance Sheet' },
            { id: 'pl', label: 'Profit & Loss' },
            { id: 'cf', label: 'Cash Flow' },
            { id: 'tb', label: 'Trial Balance' },
            { id: 'ledgers', label: 'Key Ledgers' },
            { id: 'notes', label: 'Notes' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setFsTab(t.id as typeof fsTab)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                fsTab === t.id
                  ? 'bg-[#D4A448] text-[#090F1D]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {fsTab === 'bs' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
              <span>Balance Sheet as at 31 March 2026 (INR)</span>
              <span className={fs.balance_sheet.balanced ? 'text-emerald-300 font-medium' : 'text-rose-300 font-medium'}>
                {fs.balance_sheet.balanced ? 'Status: Balanced (Assets = Equity + Liabilities)' : 'Status: Unbalanced'}
              </span>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-lg border border-[#22314B] bg-[#0B1220] overflow-hidden">
                <div className="border-b border-[#22314B] px-3 py-2 text-xs font-semibold text-[#E7C878]">
                  Equity &amp; Liabilities
                </div>
                <table className="w-full text-xs">
                  <thead className="border-b border-[#22314B] text-slate-400">
                    <tr>
                      <th className="px-3 py-2 text-left font-medium">Particulars</th>
                      <th className="px-3 py-2 text-right font-medium">FY 25-26</th>
                      <th className="px-3 py-2 text-right font-medium">FY 24-25</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1B263B] tabular-nums">
                    {fs.balance_sheet.equity_and_liabilities.map((row) => (
                      <tr key={row.code}>
                        <td className="px-3 py-2 text-slate-200">{row.label}</td>
                        <td className="px-3 py-2 text-right text-slate-100">{formatINR(row.current_year)}</td>
                        <td className="px-3 py-2 text-right text-slate-400">{formatINR(row.prior_year)}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="border-t border-[#22314B] bg-[#111A2D] font-semibold tabular-nums">
                    <tr>
                      <td className="px-3 py-2 text-white">Total Equity &amp; Liabilities</td>
                      <td className="px-3 py-2 text-right text-[#E7C878]">{formatINR(fs.balance_sheet.total_equity_and_liabilities)}</td>
                      <td className="px-3 py-2 text-right text-slate-300">{formatINR(fs.balance_sheet.prior_total_equity_and_liabilities)}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              <div className="rounded-lg border border-[#22314B] bg-[#0B1220] overflow-hidden">
                <div className="border-b border-[#22314B] px-3 py-2 text-xs font-semibold text-[#E7C878]">
                  Assets
                </div>
                <table className="w-full text-xs">
                  <thead className="border-b border-[#22314B] text-slate-400">
                    <tr>
                      <th className="px-3 py-2 text-left font-medium">Particulars</th>
                      <th className="px-3 py-2 text-right font-medium">FY 25-26</th>
                      <th className="px-3 py-2 text-right font-medium">FY 24-25</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1B263B] tabular-nums">
                    {fs.balance_sheet.assets.map((row) => (
                      <tr key={row.code}>
                        <td className="px-3 py-2 text-slate-200">{row.label}</td>
                        <td className="px-3 py-2 text-right text-slate-100">{formatINR(row.current_year)}</td>
                        <td className="px-3 py-2 text-right text-slate-400">{formatINR(row.prior_year)}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="border-t border-[#22314B] bg-[#111A2D] font-semibold tabular-nums">
                    <tr>
                      <td className="px-3 py-2 text-white">Total Assets</td>
                      <td className="px-3 py-2 text-right text-[#E7C878]">{formatINR(fs.balance_sheet.total_assets)}</td>
                      <td className="px-3 py-2 text-right text-slate-300">{formatINR(fs.balance_sheet.prior_total_assets)}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          </div>
        )}

        {fsTab === 'pl' && (
          <div className="rounded-lg border border-[#22314B] bg-[#0B1220] overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="border-b border-[#22314B] text-slate-400">
                <tr>
                  <th className="px-3 py-2 text-left font-medium">Statement of Profit &amp; Loss (FY 2025-26)</th>
                  <th className="px-3 py-2 text-right font-medium">FY 25-26</th>
                  <th className="px-3 py-2 text-right font-medium">FY 24-25</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1B263B] tabular-nums">
                {fs.statement_of_profit_and_loss.revenue.map((r) => (
                  <tr key={r.code}>
                    <td className="px-3 py-2 text-emerald-200">{r.label}</td>
                    <td className="px-3 py-2 text-right text-slate-100">{formatINR(r.current_year)}</td>
                    <td className="px-3 py-2 text-right text-slate-400">{formatINR(r.prior_year)}</td>
                  </tr>
                ))}
                <tr className="bg-[#111A2D] font-semibold">
                  <td className="px-3 py-2 text-white">Total Revenue</td>
                  <td className="px-3 py-2 text-right text-[#E7C878]">{formatINR(fs.statement_of_profit_and_loss.total_revenue)}</td>
                  <td className="px-3 py-2 text-right text-slate-300">{formatINR(fs.statement_of_profit_and_loss.prior_total_revenue)}</td>
                </tr>
                {fs.statement_of_profit_and_loss.expenses.map((x) => (
                  <tr key={x.code}>
                    <td className="px-3 py-2 text-slate-200">{x.label}</td>
                    <td className="px-3 py-2 text-right text-slate-100">{formatINR(x.current_year)}</td>
                    <td className="px-3 py-2 text-right text-slate-400">{formatINR(x.prior_year)}</td>
                  </tr>
                ))}
                <tr className="bg-[#111A2D] font-semibold">
                  <td className="px-3 py-2 text-white">Total Expenses</td>
                  <td className="px-3 py-2 text-right text-slate-100">{formatINR(fs.statement_of_profit_and_loss.total_expenses)}</td>
                  <td className="px-3 py-2 text-right text-slate-300">{formatINR(fs.statement_of_profit_and_loss.prior_total_expenses)}</td>
                </tr>
                <tr>
                  <td className="px-3 py-2 font-medium text-white">Profit Before Tax</td>
                  <td className="px-3 py-2 text-right font-medium text-slate-100">{formatINR(fs.statement_of_profit_and_loss.profit_before_tax)}</td>
                  <td className="px-3 py-2 text-right text-slate-400">—</td>
                </tr>
                <tr>
                  <td className="px-3 py-2 text-slate-300">Tax Expense (Income-tax Act, 2025)</td>
                  <td className="px-3 py-2 text-right text-slate-100">{formatINR(fs.statement_of_profit_and_loss.tax_expense)}</td>
                  <td className="px-3 py-2 text-right text-slate-400">—</td>
                </tr>
                <tr className="bg-[#131F36] font-semibold">
                  <td className="px-3 py-2 text-[#E7C878]">Profit After Tax</td>
                  <td className="px-3 py-2 text-right text-[#E7C878]">{formatINR(fs.statement_of_profit_and_loss.profit_after_tax)}</td>
                  <td className="px-3 py-2 text-right text-slate-300">{formatINR(fs.statement_of_profit_and_loss.prior_profit_after_tax)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {fsTab === 'cf' && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
              <span>Indirect Method Cash Flow Statement (FY 2025-26)</span>
              <span className={fs.cash_flow_statement.reconciled ? 'text-emerald-300 font-medium' : 'text-rose-300 font-medium'}>
                {fs.cash_flow_statement.reconciled ? 'Status: Reconciled to Cash & Bank Balance' : 'Status: Variance'}
              </span>
            </div>
            <div className="rounded-lg border border-[#22314B] bg-[#0B1220] overflow-x-auto">
              <table className="w-full text-xs">
                <tbody className="divide-y divide-[#1B263B] tabular-nums">
                  {fs.cash_flow_statement.operating_activities.map((r) => (
                    <tr key={r.code}>
                      <td className="px-3 py-2 text-slate-200">{r.label}</td>
                      <td className="px-3 py-2 text-right text-slate-100">{formatINR(r.current_year)}</td>
                    </tr>
                  ))}
                  <tr className="bg-[#111A2D] font-semibold">
                    <td className="px-3 py-2 text-white">Net Cash from Operating Activities</td>
                    <td className="px-3 py-2 text-right text-[#E7C878]">{formatINR(fs.cash_flow_statement.net_cash_from_operating)}</td>
                  </tr>
                  {fs.cash_flow_statement.investing_activities.map((r) => (
                    <tr key={r.code}>
                      <td className="px-3 py-2 text-slate-200">{r.label}</td>
                      <td className="px-3 py-2 text-right text-slate-100">{formatINR(r.current_year)}</td>
                    </tr>
                  ))}
                  {fs.cash_flow_statement.financing_activities.map((r) => (
                    <tr key={r.code}>
                      <td className="px-3 py-2 text-slate-200">{r.label}</td>
                      <td className="px-3 py-2 text-right text-slate-100">{formatINR(r.current_year)}</td>
                    </tr>
                  ))}
                  <tr>
                    <td className="px-3 py-2 text-slate-300">Opening Cash &amp; Bank Balance</td>
                    <td className="px-3 py-2 text-right text-slate-100">{formatINR(fs.cash_flow_statement.opening_cash)}</td>
                  </tr>
                  <tr className="bg-[#131F36] font-semibold">
                    <td className="px-3 py-2 text-[#E7C878]">Closing Cash &amp; Bank Balance</td>
                    <td className="px-3 py-2 text-right text-[#E7C878]">{formatINR(fs.cash_flow_statement.closing_cash)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {fsTab === 'tb' && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
              <span>Pre-Adjustment Trial Balance (31 March 2026)</span>
              <span className={fs.trial_balance.balanced ? 'text-emerald-300 font-medium' : 'text-rose-300 font-medium'}>
                {fs.trial_balance.balanced ? 'Status: Balanced (Dr = Cr)' : 'Status: Out of Balance'}
              </span>
            </div>
            <div className="rounded-lg border border-[#22314B] bg-[#0B1220] overflow-x-auto">
              <table className="w-full text-xs">
                <thead className="border-b border-[#22314B] text-slate-400">
                  <tr>
                    <th className="px-3 py-2 text-left font-medium">Code</th>
                    <th className="px-3 py-2 text-left font-medium">Account</th>
                    <th className="px-3 py-2 text-left font-medium">Class</th>
                    <th className="px-3 py-2 text-right font-medium">Debit</th>
                    <th className="px-3 py-2 text-right font-medium">Credit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1B263B] tabular-nums">
                  {fs.trial_balance.rows.map((r) => (
                    <tr key={r.account_code}>
                      <td className="px-3 py-1.5 font-mono text-slate-400">{r.account_code}</td>
                      <td className="px-3 py-1.5 text-slate-200">{r.account_name}</td>
                      <td className="px-3 py-1.5 text-slate-400">{r.category}</td>
                      <td className="px-3 py-1.5 text-right text-slate-100">{r.debit ? formatINR(r.debit) : '—'}</td>
                      <td className="px-3 py-1.5 text-right text-slate-100">{r.credit ? formatINR(r.credit) : '—'}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="border-t border-[#22314B] bg-[#111A2D] font-semibold tabular-nums">
                  <tr>
                    <td colSpan={3} className="px-3 py-2 text-white">Total</td>
                    <td className="px-3 py-2 text-right text-[#E7C878]">{formatINR(fs.trial_balance.total_debit)}</td>
                    <td className="px-3 py-2 text-right text-[#E7C878]">{formatINR(fs.trial_balance.total_credit)}</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        )}

        {fsTab === 'ledgers' && (
          <div className="space-y-4">
            {fs.key_ledgers.map((l) => (
              <div key={l.account_code} className="rounded-lg border border-[#22314B] bg-[#0B1220] overflow-x-auto">
                <div className="flex items-center justify-between border-b border-[#22314B] px-3 py-2 text-xs">
                  <span className="font-semibold text-[#E7C878]">{l.account_code} · {l.account_name}</span>
                  <span className="font-mono text-slate-300 tabular-nums">Closing: {formatINR(l.closing_balance)} {l.closing_type}</span>
                </div>
                <table className="w-full text-xs">
                  <thead className="border-b border-[#22314B] text-slate-400">
                    <tr>
                      <th className="px-3 py-1.5 text-left font-medium">Date</th>
                      <th className="px-3 py-1.5 text-left font-medium">Voucher</th>
                      <th className="px-3 py-1.5 text-left font-medium">Particulars</th>
                      <th className="px-3 py-1.5 text-right font-medium">Dr</th>
                      <th className="px-3 py-1.5 text-right font-medium">Cr</th>
                      <th className="px-3 py-1.5 text-right font-medium">Balance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1B263B] tabular-nums">
                    {l.entries.map((e, i) => (
                      <tr key={`${e.voucher_no}-${i}`}>
                        <td className="px-3 py-1.5 font-mono text-slate-400">{e.date}</td>
                        <td className="px-3 py-1.5 font-mono text-slate-300">{e.voucher_no}</td>
                        <td className="px-3 py-1.5 text-slate-200">{e.particulars}</td>
                        <td className="px-3 py-1.5 text-right text-slate-100">{e.debit ? formatINR(e.debit) : '—'}</td>
                        <td className="px-3 py-1.5 text-right text-slate-100">{e.credit ? formatINR(e.credit) : '—'}</td>
                        <td className="px-3 py-1.5 text-right text-slate-300">{formatINR(e.balance)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
        )}

        {fsTab === 'notes' && (
          <div className="divide-y divide-[#22314B] rounded-lg border border-[#22314B] bg-[#0B1220]">
            {fs.notes_to_accounts.map((n) => (
              <div key={n.note_no} className="p-3.5 text-xs">
                <div className="font-semibold text-[#E7C878]">{n.note_no} · {n.title}</div>
                <p className="mt-1 text-slate-300 leading-relaxed">{n.details}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // REGISTERS & MINUTES MODE
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#090F1D] p-1 border border-[#22314B]">
        {[
          { id: 'sales', label: 'Sales Reg.' },
          { id: 'purchase', label: 'Purchase Reg.' },
          { id: 'bank', label: 'Bank Stmt' },
          { id: 'gst', label: 'GST Returns' },
          { id: 'statutory', label: 'TDS/PF/ESI' },
          { id: 'payroll', label: 'Payroll' },
          { id: 'inventory', label: 'Inventory' },
          { id: 'far', label: 'Fixed Assets' },
          { id: 'ageing', label: 'Ageing' },
          { id: 'rpt', label: 'MBP-4 RPT' },
          { id: 'minutes', label: 'Minutes' },
          { id: 'agreements', label: 'Agreements' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setRegTab(t.id as typeof regTab)}
            className={`rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
              regTab === t.id ? 'bg-[#D4A448] text-[#090F1D]' : 'text-slate-300 hover:text-white'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {regTab === 'sales' && (
        <div className="rounded-lg border border-[#22314B] bg-[#0B1220] p-3 text-xs space-y-2 overflow-x-auto">
          <div className="flex flex-wrap justify-between gap-2 text-slate-300 tabular-nums">
            <span>{info.sales_register.invoice_count} invoices · Taxable {formatINR(info.sales_register.total_taxable)} · GST {formatINR(info.sales_register.total_gst)}</span>
            <span className="text-emerald-300">Reconciles to Issued Bills</span>
          </div>
          <table className="w-full">
            <thead className="border-b border-[#22314B] text-slate-400">
              <tr>
                <th className="px-2 py-1.5 text-left">Bill</th>
                <th className="px-2 py-1.5 text-left">Date</th>
                <th className="px-2 py-1.5 text-left">Customer</th>
                <th className="px-2 py-1.5 text-right">Taxable</th>
                <th className="px-2 py-1.5 text-right">GST</th>
                <th className="px-2 py-1.5 text-left">E-Way</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1B263B] tabular-nums">
              {info.sales_register.entries.slice(0, 20).map((e) => (
                <tr key={e.bill_id}>
                  <td className="px-2 py-1.5 font-mono text-slate-300">{e.bill_id}</td>
                  <td className="px-2 py-1.5 font-mono text-slate-400">{e.date}</td>
                  <td className="px-2 py-1.5 text-slate-200">{e.customer}</td>
                  <td className="px-2 py-1.5 text-right text-slate-100">{formatINR(e.taxable_value)}</td>
                  <td className="px-2 py-1.5 text-right text-slate-300">{formatINR(e.gst)}</td>
                  <td className="px-2 py-1.5 font-mono text-slate-400">{e.eway_bill ?? '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-[11px] text-slate-500">Showing first 20 of {info.sales_register.entries.length} entries; inspect all 52 in the Bills tab.</p>
        </div>
      )}

      {regTab === 'purchase' && (
        <div className="rounded-lg border border-[#22314B] bg-[#0B1220] p-3 text-xs space-y-2 overflow-x-auto">
          <div className="flex flex-wrap justify-between gap-2 text-slate-300 tabular-nums">
            <span>{info.purchase_register.invoice_count} invoices · Taxable {formatINR(info.purchase_register.total_taxable)} · GST {formatINR(info.purchase_register.total_gst)}</span>
            <span className="text-emerald-300">Reconciles to Received Bills</span>
          </div>
          <table className="w-full">
            <thead className="border-b border-[#22314B] text-slate-400">
              <tr>
                <th className="px-2 py-1.5 text-left">Bill</th>
                <th className="px-2 py-1.5 text-left">Date</th>
                <th className="px-2 py-1.5 text-left">Vendor</th>
                <th className="px-2 py-1.5 text-right">Taxable</th>
                <th className="px-2 py-1.5 text-right">ITC Claimed</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1B263B] tabular-nums">
              {info.purchase_register.entries.slice(0, 20).map((e) => (
                <tr key={e.bill_id}>
                  <td className="px-2 py-1.5 font-mono text-slate-300">{e.bill_id}</td>
                  <td className="px-2 py-1.5 font-mono text-slate-400">{e.date}</td>
                  <td className="px-2 py-1.5 text-slate-200">{e.vendor}</td>
                  <td className="px-2 py-1.5 text-right text-slate-100">{formatINR(e.taxable_value)}</td>
                  <td className="px-2 py-1.5 text-right text-slate-300">{formatINR(e.itc_claimed)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {regTab === 'bank' && (
        <div className="rounded-lg border border-[#22314B] bg-[#0B1220] p-3 text-xs overflow-x-auto space-y-2">
          {info.bank_statements.map((bs) => (
            <div key={bs.account_number} className="space-y-2">
              <div className="font-semibold text-[#E7C878]">{bs.bank_name} · A/c {bs.account_number}</div>
              <table className="w-full tabular-nums">
                <thead className="border-b border-[#22314B] text-slate-400">
                  <tr>
                    <th className="px-2 py-1.5 text-left">Date</th>
                    <th className="px-2 py-1.5 text-left">Ref</th>
                    <th className="px-2 py-1.5 text-left">Narration</th>
                    <th className="px-2 py-1.5 text-right">Withdrawal</th>
                    <th className="px-2 py-1.5 text-right">Deposit</th>
                    <th className="px-2 py-1.5 text-right">Balance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1B263B]">
                  {bs.transactions.map((tx, i) => (
                    <tr key={`${tx.ref_no}-${i}`}>
                      <td className="px-2 py-1.5 font-mono text-slate-400">{tx.date}</td>
                      <td className="px-2 py-1.5 font-mono text-slate-300">{tx.ref_no}</td>
                      <td className="px-2 py-1.5 text-slate-200">{tx.narration}</td>
                      <td className="px-2 py-1.5 text-right text-rose-200">{tx.withdrawal ? formatINR(tx.withdrawal) : '—'}</td>
                      <td className="px-2 py-1.5 text-right text-emerald-200">{tx.deposit ? formatINR(tx.deposit) : '—'}</td>
                      <td className="px-2 py-1.5 text-right text-slate-100">{formatINR(tx.balance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
      )}

      {regTab === 'gst' && (
        <div className="rounded-lg border border-[#22314B] bg-[#0B1220] p-3 text-xs overflow-x-auto">
          <table className="w-full tabular-nums">
            <thead className="border-b border-[#22314B] text-slate-400">
              <tr>
                <th className="px-2 py-1.5 text-left">Period</th>
                <th className="px-2 py-1.5 text-right">GSTR-1 Tax</th>
                <th className="px-2 py-1.5 text-right">GSTR-3B Tax</th>
                <th className="px-2 py-1.5 text-right">GSTR-2B ITC</th>
                <th className="px-2 py-1.5 text-right">3B ITC Claimed</th>
                <th className="px-2 py-1.5 text-left">Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1B263B]">
              {info.gst_returns.map((g) => (
                <tr key={g.period}>
                  <td className="px-2 py-1.5 text-slate-200">{g.period}</td>
                  <td className="px-2 py-1.5 text-right text-slate-100">{formatINR(g.gstr1_output_tax)}</td>
                  <td className="px-2 py-1.5 text-right text-slate-100">{formatINR(g.gstr3b_output_tax)}</td>
                  <td className="px-2 py-1.5 text-right text-slate-300">{formatINR(g.gstr2b_itc)}</td>
                  <td className="px-2 py-1.5 text-right text-slate-100">{formatINR(g.gstr3b_itc_claimed)}</td>
                  <td className="px-2 py-1.5 text-slate-300">{g.variance_note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {regTab === 'statutory' && (
        <div className="rounded-lg border border-[#22314B] bg-[#0B1220] p-3 text-xs overflow-x-auto">
          <table className="w-full tabular-nums">
            <thead className="border-b border-[#22314B] text-slate-400">
              <tr>
                <th className="px-2 py-1.5 text-left">Statute</th>
                <th className="px-2 py-1.5 text-left">Period</th>
                <th className="px-2 py-1.5 text-right">Due</th>
                <th className="px-2 py-1.5 text-right">Paid</th>
                <th className="px-2 py-1.5 text-left">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1B263B]">
              {info.tds_pf_esi_challans.map((c) => (
                <tr key={c.challan_id}>
                  <td className="px-2 py-1.5 text-slate-200">{c.statute}</td>
                  <td className="px-2 py-1.5 text-slate-300">{c.period}</td>
                  <td className="px-2 py-1.5 text-right text-slate-100">{formatINR(c.amount_due)}</td>
                  <td className="px-2 py-1.5 text-right text-slate-100">{formatINR(c.amount_paid)}</td>
                  <td className="px-2 py-1.5 font-medium text-slate-200">{c.status.replace(/_/g, ' ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {regTab === 'payroll' && (
        <div className="rounded-lg border border-[#22314B] bg-[#0B1220] p-3 text-xs overflow-x-auto">
          <table className="w-full tabular-nums">
            <thead className="border-b border-[#22314B] text-slate-400">
              <tr>
                <th className="px-2 py-1.5 text-left">Month</th>
                <th className="px-2 py-1.5 text-right">Staff</th>
                <th className="px-2 py-1.5 text-right">Gross</th>
                <th className="px-2 py-1.5 text-right">PF</th>
                <th className="px-2 py-1.5 text-right">ESI</th>
                <th className="px-2 py-1.5 text-right">Net Disbursed</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1B263B]">
              {info.payroll_register.map((p) => (
                <tr key={p.month}>
                  <td className="px-2 py-1.5 font-mono text-slate-300">{p.month}</td>
                  <td className="px-2 py-1.5 text-right text-slate-200">{p.headcount}</td>
                  <td className="px-2 py-1.5 text-right text-slate-100">{formatINR(p.gross_salary)}</td>
                  <td className="px-2 py-1.5 text-right text-slate-300">{formatINR(p.pf_deducted)}</td>
                  <td className="px-2 py-1.5 text-right text-slate-300">{formatINR(p.esi_deducted)}</td>
                  <td className="px-2 py-1.5 text-right text-slate-100">{formatINR(p.bank_disbursed)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {regTab === 'inventory' && (
        <div className="rounded-lg border border-[#22314B] bg-[#0B1220] p-3 text-xs overflow-x-auto">
          <table className="w-full tabular-nums">
            <thead className="border-b border-[#22314B] text-slate-400">
              <tr>
                <th className="px-2 py-1.5 text-left">SKU</th>
                <th className="px-2 py-1.5 text-left">Item</th>
                <th className="px-2 py-1.5 text-right">Book Qty</th>
                <th className="px-2 py-1.5 text-right">Physical Qty</th>
                <th className="px-2 py-1.5 text-right">Book Value</th>
                <th className="px-2 py-1.5 text-left">Ageing</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1B263B]">
              {info.inventory_records.map((inv) => (
                <tr key={inv.sku}>
                  <td className="px-2 py-1.5 font-mono text-slate-300">{inv.sku}</td>
                  <td className="px-2 py-1.5 text-slate-200">{inv.item_name}</td>
                  <td className="px-2 py-1.5 text-right text-slate-100">{inv.book_closing_qty}</td>
                  <td className="px-2 py-1.5 text-right text-slate-100">{inv.physical_qty}</td>
                  <td className="px-2 py-1.5 text-right text-slate-100">{formatINR(inv.book_value)}</td>
                  <td className="px-2 py-1.5 text-slate-300">{inv.ageing_bucket}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {regTab === 'far' && (
        <div className="rounded-lg border border-[#22314B] bg-[#0B1220] p-3 text-xs overflow-x-auto">
          <table className="w-full tabular-nums">
            <thead className="border-b border-[#22314B] text-slate-400">
              <tr>
                <th className="px-2 py-1.5 text-left">ID</th>
                <th className="px-2 py-1.5 text-left">Description</th>
                <th className="px-2 py-1.5 text-right">Gross Cost</th>
                <th className="px-2 py-1.5 text-right">Life (Yrs)</th>
                <th className="px-2 py-1.5 text-right">Net Block</th>
                <th className="px-2 py-1.5 text-left">Support</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1B263B]">
              {info.fixed_asset_register.map((f) => (
                <tr key={f.asset_id}>
                  <td className="px-2 py-1.5 font-mono text-slate-300">{f.asset_id}</td>
                  <td className="px-2 py-1.5 text-slate-200">{f.description}</td>
                  <td className="px-2 py-1.5 text-right text-slate-100">{formatINR(f.gross_cost)}</td>
                  <td className="px-2 py-1.5 text-right text-slate-300">{f.useful_life_years}</td>
                  <td className="px-2 py-1.5 text-right text-slate-100">{formatINR(f.net_block)}</td>
                  <td className="px-2 py-1.5 text-slate-300">{f.capitalisation_doc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {regTab === 'ageing' && (
        <div className="grid gap-3 md:grid-cols-2 text-xs">
          <div className="rounded-lg border border-[#22314B] bg-[#0B1220] p-3 space-y-2 overflow-x-auto">
            <div className="font-semibold text-[#E7C878]">Debtor Ageing (Sample Top Unpaid)</div>
            <table className="w-full tabular-nums">
              <tbody className="divide-y divide-[#1B263B]">
                {info.debtor_ageing.map((d, i) => (
                  <tr key={`${d.gstin}-${i}`}>
                    <td className="py-1.5 pr-2 text-slate-200">{d.party}<div className="text-[11px] text-slate-400">{d.confirmation_status}</div></td>
                    <td className="py-1.5 text-right text-slate-100">{formatINR(d.total_due)}<div className="text-[11px] text-slate-400">&gt;180d: {formatINR(d.b_over_180)}</div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="rounded-lg border border-[#22314B] bg-[#0B1220] p-3 space-y-2 overflow-x-auto">
            <div className="font-semibold text-[#E7C878]">Creditor Ageing (Sample Top Unpaid)</div>
            <table className="w-full tabular-nums">
              <tbody className="divide-y divide-[#1B263B]">
                {info.creditor_ageing.map((c, i) => (
                  <tr key={`${c.gstin}-${i}`}>
                    <td className="py-1.5 pr-2 text-slate-200">{c.party}<div className="text-[11px] text-slate-400">{c.statement_status}</div></td>
                    <td className="py-1.5 text-right text-slate-100">{formatINR(c.total_due)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {regTab === 'rpt' && (
        <div className="rounded-lg border border-[#22314B] bg-[#0B1220] p-3 text-xs space-y-2">
          {info.related_party_register.map((r) => (
            <div key={r.entry_id} className="border-b border-[#1B263B] pb-2 last:border-b-0 last:pb-0">
              <div className="flex flex-wrap justify-between gap-2">
                <span className="font-semibold text-slate-100">{r.entry_id} · {r.party_name}</span>
                <span className="font-mono text-[#E7C878] tabular-nums">{formatINR(r.amount)}</span>
              </div>
              <div className="text-slate-400 mt-0.5">{r.relationship} · {r.section_ref} · Approval: {r.board_approval_ref} · MBP-4: {r.disclosed_in_mbp4 ? 'Yes' : 'Not Disclosed'}</div>
            </div>
          ))}
        </div>
      )}

      {regTab === 'minutes' && (
        <div className="divide-y divide-[#22314B] rounded-lg border border-[#22314B] bg-[#0B1220] text-xs">
          {info.board_committee_minutes.map((m) => (
            <div key={m.meeting_id} className="p-3">
              <div className="font-semibold text-[#E7C878]">{m.body} · {m.date} · {m.resolution_no}</div>
              <div className="text-slate-200 mt-0.5">{m.agenda_summary}</div>
              <p className="text-slate-400 mt-1">{m.extract}</p>
            </div>
          ))}
        </div>
      )}

      {regTab === 'agreements' && (
        <div className="divide-y divide-[#22314B] rounded-lg border border-[#22314B] bg-[#0B1220] text-xs">
          {info.agreements.map((a) => (
            <div key={a.agreement_id} className="p-3">
              <div className="flex flex-wrap justify-between gap-2">
                <span className="font-semibold text-[#E7C878]">{a.title}</span>
                <span className="text-slate-300">Status: {a.status}</span>
              </div>
              <div className="text-slate-400 mt-0.5">{a.counterparty} · {a.effective_date} to {a.expiry_date} · Limit {formatINR(a.value_limit)}</div>
              <p className="text-slate-300 mt-1">{a.key_terms}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
