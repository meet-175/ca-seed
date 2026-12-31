import {
  FileCheck2,
  FileSpreadsheet,
  FileText,
  GripVertical,
  Inbox,
  Mail,
  Paperclip,
} from 'lucide-react';
import { DeskDocument, WpId } from '../types/desk';

interface ClientInboxProps {
  documents: DeskDocument[];
  activeWpId: WpId;
  openDocId: string | null;
  attachedDocIds: string[];
  onOpenDoc: (docId: string) => void;
  onAttachDoc: (docId: string) => void;
}

function DocIcon({ fileType }: { fileType: DeskDocument['fileType'] }) {
  switch (fileType) {
    case 'xlsx':
      return <FileSpreadsheet className="w-4 h-4 text-[#047857] shrink-0" aria-hidden="true" />;
    case 'eml':
      return <Mail className="w-4 h-4 text-[#B45309] shrink-0" aria-hidden="true" />;
    case 'schedule':
      return <FileCheck2 className="w-4 h-4 text-[#0F2942] shrink-0" aria-hidden="true" />;
    default:
      return <FileText className="w-4 h-4 text-slate-600 shrink-0" aria-hidden="true" />;
  }
}

export function ClientInbox({
  documents,
  activeWpId,
  openDocId,
  attachedDocIds,
  onOpenDoc,
  onAttachDoc,
}: ClientInboxProps) {
  const currentDocs = documents.filter((d) => d.wpId === activeWpId);
  const olderDocs = documents.filter((d) => d.wpId !== activeWpId);

  const renderItem = (doc: DeskDocument) => {
    const isOpen = openDocId === doc.id;
    const isAttached = attachedDocIds.includes(doc.id);

    return (
      <div
        key={doc.id}
        draggable
        onDragStart={(e) => {
          e.dataTransfer.setData('text/plain', doc.id);
          e.dataTransfer.effectAllowed = 'copy';
        }}
        className={`group rounded-md border transition-all duration-200 ease-out hover:scale-[1.015] motion-reduce:hover:scale-100 ${
          isOpen
            ? 'border-[#0F2942] bg-[#0F2942]/[0.04] shadow-sm shadow-[#0F2942]/10 hover:shadow-md hover:shadow-[#0F2942]/15'
            : doc.isUrgentPartner
            ? 'border-amber-300 bg-amber-50/50 hover:border-amber-400 hover:shadow-md hover:shadow-amber-500/15'
            : 'border-slate-200 bg-white hover:border-[#0F2942]/40 hover:shadow-md hover:shadow-[#0F2942]/12'
        }`}
      >
        <div className="p-3">
          <div className="flex items-start gap-2">
            <span
              className="mt-0.5 text-slate-300 group-hover:text-slate-500 cursor-grab active:cursor-grabbing"
              title="Drag to Evidence Obtained"
              aria-hidden="true"
            >
              <GripVertical className="w-3.5 h-3.5" />
            </span>

            <button
              type="button"
              data-guide-target={currentDocs[0]?.id === doc.id ? 'audit-open-doc' : undefined}
              onClick={() => onOpenDoc(doc.id)}
              className="flex-1 text-left min-w-0 cursor-pointer"
            >
              <div className="flex items-center gap-1.5">
                <DocIcon fileType={doc.fileType} />
                <span className="text-xs font-mono font-semibold text-[#0F172A] truncate">
                  {doc.filename}
                </span>
                {doc.unread && (
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#B45309] shrink-0"
                    title="Unread document"
                  />
                )}
              </div>

              <div className="text-[11px] text-slate-600 mt-1 line-clamp-2 leading-snug">
                {doc.summary}
              </div>

              <div className="flex items-center justify-between gap-2 mt-2 text-[10px] font-mono text-slate-400">
                <span>Day {doc.arrivedDay}</span>
                {isAttached ? (
                  <span className="text-[#047857] font-semibold">
                    Attached to WP
                  </span>
                ) : doc.isGenerated ? (
                  <span className="text-[#0F2942] font-medium">
                    Audit Schedule
                  </span>
                ) : doc.isUrgentPartner ? (
                  <span className="text-[#B45309] font-semibold">
                    Partner Urgent
                  </span>
                ) : (
                  <span>Drag to WP</span>
                )}
              </div>
            </button>
          </div>

          <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => onOpenDoc(doc.id)}
              className="text-[11px] font-medium text-[#0F2942] hover:underline cursor-pointer"
            >
              {isOpen ? 'Viewing' : 'Open File'}
            </button>
            <button
              type="button"
              disabled={isAttached}
              onClick={() => onAttachDoc(doc.id)}
              className={`inline-flex items-center gap-1 text-[11px] font-medium transition-colors ${
                isAttached
                  ? 'text-slate-400 cursor-default'
                  : 'text-slate-700 hover:text-[#0F2942] cursor-pointer'
              }`}
            >
              <Paperclip className="w-3 h-3" aria-hidden="true" />
              <span>{isAttached ? 'Attached' : 'Attach'}</span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <aside
      aria-label="Client Inbox"
      className="bg-white border border-slate-200 rounded-lg flex flex-col overflow-hidden"
    >
      <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Inbox className="w-4 h-4 text-[#0F2942]" aria-hidden="true" />
          <h2 className="text-sm font-semibold text-[#0F172A]">Client Inbox</h2>
        </div>
        <span className="text-[11px] font-mono text-slate-500 tabular-nums">
          {currentDocs.length} active
        </span>
      </div>

      <div className="p-3 space-y-2.5 overflow-y-auto max-h-[680px]">
        <p className="text-[11px] text-slate-500 leading-snug px-1">
          Open files to inspect or perform procedures. Drag valid evidence into
          the Working Paper drop zone.
        </p>

        {currentDocs.map(renderItem)}

        {olderDocs.length > 0 && (
          <div className="pt-3 mt-3 border-t border-slate-200 space-y-2">
            <div className="text-[11px] font-mono text-slate-400 px-1">
              Earlier Engagement Files ({olderDocs.length})
            </div>
            {olderDocs.slice(0, 6).map((doc) => (
              <button
                key={doc.id}
                type="button"
                onClick={() => onOpenDoc(doc.id)}
                className="w-full text-left px-2.5 py-2 rounded border border-slate-100 hover:border-[#0F2942]/30 bg-slate-50/70 hover:bg-white flex items-center gap-2 transition-all duration-200 ease-out hover:scale-[1.01] motion-reduce:hover:scale-100 hover:shadow-sm hover:shadow-[#0F2942]/10 cursor-pointer"
              >
                <DocIcon fileType={doc.fileType} />
                <span className="text-[11px] font-mono text-slate-600 truncate">
                  {doc.filename}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}
