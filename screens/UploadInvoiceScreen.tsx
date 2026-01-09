import React from 'react';
import { useNavigate } from 'react-router-dom';

const UploadInvoiceScreen = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full min-h-screen bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white">
      <div className="flex items-center justify-between bg-background-light dark:bg-background-dark p-4 pt-6 pb-2 sticky top-0 z-20">
        <button onClick={() => navigate('/new-policy-select')} className="flex size-10 items-center justify-center rounded-full text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <span className="material-symbols-outlined" style={{fontSize: '24px'}}>arrow_back_ios_new</span>
        </button>
        <h2 className="flex-1 text-center text-lg font-bold leading-tight tracking-tight text-slate-900 dark:text-white">Upload Invoice</h2>
        <div className="size-10"></div>
      </div>

      <div className="flex w-full flex-col items-center justify-center gap-2 py-4">
        <div className="flex gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-primary/40"></div>
            <div className="h-1.5 w-8 rounded-full bg-primary"></div>
            <div className="h-1.5 w-1.5 rounded-full bg-slate-300 dark:bg-slate-700"></div>
            <div className="h-1.5 w-1.5 rounded-full bg-slate-300 dark:bg-slate-700"></div>
        </div>
        <p className="text-xs font-medium text-primary uppercase tracking-wider">Step 2 of 4</p>
      </div>

      <div className="flex-1 flex flex-col px-6">
        <div className="pb-2 pt-2">
            <h1 className="text-2xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white">New Motor Policy</h1>
            <p className="mt-1 text-base font-medium text-slate-500 dark:text-slate-400">Document Verification</p>
        </div>

        <div className="my-6 rounded-xl bg-white dark:bg-slate-800 p-4 shadow-sm border border-slate-100 dark:border-slate-700/50">
            <div className="flex items-start gap-3">
                <div className="rounded-full bg-blue-50 dark:bg-blue-900/30 p-2 text-primary shrink-0">
                    <span className="material-symbols-outlined" style={{fontSize: '20px'}}>info</span>
                </div>
                <div className="flex flex-col gap-1">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">Proforma Invoice Required</h3>
                    <p className="text-sm leading-normal text-slate-600 dark:text-slate-300">
                        Please upload the invoice from the dealer. Ensure the <strong>engine number</strong> and <strong>chassis number</strong> are clearly visible.
                    </p>
                    <p className="mt-1 text-xs font-medium text-slate-400 dark:text-slate-500">Supported: PDF, JPG, PNG • Max: 5MB</p>
                </div>
            </div>
        </div>

        <div className="flex flex-col mb-4">
            <div className="group relative flex flex-col items-center gap-4 rounded-xl border-2 border-dashed border-primary/30 dark:border-primary/40 bg-primary/5 dark:bg-primary/10 px-6 py-10 transition-colors hover:bg-primary/10 dark:hover:bg-primary/20 hover:border-primary">
                <div className="flex size-16 items-center justify-center rounded-full bg-white dark:bg-slate-800 shadow-sm text-primary group-hover:scale-110 transition-transform duration-300">
                    <span className="material-symbols-outlined" style={{fontSize: '32px'}}>cloud_upload</span>
                </div>
                <div className="flex max-w-[280px] flex-col items-center gap-1">
                    <p className="text-center text-base font-bold text-slate-900 dark:text-white">Tap to upload file</p>
                    <p className="text-center text-sm text-slate-500 dark:text-slate-400">or drag and drop here</p>
                </div>
                <button className="flex cursor-pointer items-center justify-center overflow-hidden rounded-lg h-9 px-5 bg-primary text-white text-sm font-bold shadow-md shadow-green-500/20 transition-transform active:scale-95">Browse Files</button>
                <input className="absolute inset-0 opacity-0 cursor-pointer" type="file" />
            </div>
        </div>
      </div>

      <div className="mt-auto w-full p-4 pt-2 bg-background-light dark:bg-background-dark">
         <div className="pointer-events-none absolute bottom-full left-0 h-8 w-full bg-gradient-to-t from-background-light to-transparent dark:from-background-dark"></div>
         <button onClick={() => navigate('/confirmation')} className="flex w-full items-center justify-center rounded-xl bg-primary py-4 text-base font-bold text-white shadow-lg shadow-green-500/30 transition-all hover:bg-green-600 active:scale-[0.98]">
            Submit & Verify
         </button>
      </div>
    </div>
  );
};

export default UploadInvoiceScreen;