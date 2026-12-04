import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { InquiryForm } from './InquiryForm';

export const LeadModal: React.FC = () => {
  const { leadModal, closeLeadModal } = useSite();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && leadModal.isOpen) {
        closeLeadModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [leadModal.isOpen, closeLeadModal]);

  if (!leadModal.isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#064C78]/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-modal-title"
    >
      <div className="bg-white border border-[#DCE7EF] rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[#DCE7EF] bg-[#F4F9FC]">
          <div>
            <p className="text-xs font-medium text-[#0773B4]">ALTA Computec PLC · Business Development &amp; Advisory</p>
            <h3 id="lead-modal-title" className="text-xl font-semibold text-[#0773B4] mt-1">
              Talk to Our Enterprise &amp; AI Team
            </h3>
          </div>
          <button
            type="button"
            onClick={closeLeadModal}
            className="p-2 text-[#637586] hover:text-[#0773B4] rounded-md hover:bg-white cursor-pointer"
            aria-label="Close inquiry modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          <InquiryForm
            defaultLeadType={leadModal.defaultType}
            defaultInterest={leadModal.defaultInterest}
            compact
          />
        </div>
      </div>
    </div>
  );
};
