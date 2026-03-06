import * as Dialog from "@radix-ui/react-dialog";
import type { COA } from "../data/coa";

type Props = {
  open: boolean;
  setOpen: (v: boolean) => void;
  coa: COA | null;
};

// Inner component that handles the modal content - resets when COA changes
function ModalContent({ coa }: { coa: COA; setOpen: (v: boolean) => void }) {
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="animate-overlay fixed inset-0 z-49 bg-black/40" />

      <Dialog.Content className="animate-modal-scale fixed left-1/2 top-1/2 z-50 w-[95vw] max-w-4xl -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-surface border border-muted/20 shadow-2xl max-h-[90vh] flex flex-col overflow-hidden">
        {/* Sticky Header with Close Button */}
        <div className="sticky top-0 z-10 bg-surface border-b border-muted/20 p-6 flex items-start justify-between gap-4">
          <div className="flex-1 pr-4">
            <Dialog.Title className="text-2xl font-bold text-foreground">
              {coa.title}
            </Dialog.Title>
            <p className="text-xs text-muted mt-1">
              Certificate issued on {coa.issuedAt}
            </p>
          </div>
          <Dialog.Close className="flex-shrink-0 p-2 text-muted hover:text-foreground hover:bg-muted/10 transition rounded-lg">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </Dialog.Close>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto flex-1">
          <div className="space-y-6 p-6">
            {/* Certificate Image */}
            <div className="rounded-2xl border border-muted/20 overflow-hidden bg-muted/5">
              <img src={coa.image} alt={coa.title} className="w-full h-auto" />
            </div>

            {/* Info */}
            <div className="grid gap-4 sm:grid-cols-2 py-4 border-t border-muted/20">
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">
                  Document Type
                </h4>
                <p className="text-sm text-muted">Certificate of Analysis</p>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">
                  Issue Date
                </h4>
                <p className="text-sm text-muted">{coa.issuedAt}</p>
              </div>
            </div>
          </div>
        </div>
      </Dialog.Content>
    </Dialog.Portal>
  );
}

export default function COAModal({ open, setOpen, coa }: Props) {
  if (!coa) return null;

  return (
    <Dialog.Root key={coa.id} open={open} onOpenChange={setOpen}>
      <ModalContent coa={coa} setOpen={setOpen} />
    </Dialog.Root>
  );
}
