import React from 'react';
import { useNavigate } from 'react-router-dom';

const ConfirmationScreen = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full min-h-screen bg-white dark:bg-background-dark">
      <div className="flex items-center p-4 pb-2 justify-between sticky top-0 bg-white dark:bg-background-dark z-10">
        <button onClick={() => navigate('/home')} className="text-text-main dark:text-white material-symbols-outlined">arrow_back</button>
        <h2 className="text-text-main dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">Confirmation</h2>
        <div className="w-6"></div>
      </div>

      <div className="flex-1 flex flex-col pb-6">
        <div className="flex flex-col px-4 py-8 items-center gap-6">
          <div className="relative w-24 h-24 flex items-center justify-center rounded-full bg-primary/10 dark:bg-primary/20">
            <span className="material-symbols-outlined text-primary text-5xl material-symbols-filled">check_circle</span>
            <div className="absolute inset-0 rounded-full border-4 border-primary/20 animate-pulse"></div>
          </div>
          <div className="flex max-w-[480px] flex-col items-center gap-2">
            <p className="text-text-main dark:text-white text-2xl font-bold leading-tight tracking-[-0.015em] text-center">Renewal Submitted!</p>
            <p className="text-[#617589] dark:text-gray-400 text-sm font-medium leading-normal text-center max-w-[320px]">
              Thank you, Alex! We've received your request. A confirmation has been sent to your email.
            </p>
          </div>
        </div>

        <div className="px-4 py-2">
          <p className="text-text-main dark:text-white text-base font-bold mb-3 px-1">Policy Summary</p>
          <div className="bg-cover bg-center flex flex-col items-stretch justify-end rounded-xl pt-[140px] shadow-md overflow-hidden relative group" 
               style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCBQW324mzfGbDkzOBH07sTIwJUYqS3E3JrPCh0_rVh0DPB7aNtaQXcuhopAcBgp-nT7VAPCUBhEuRHGmDM8hHY8hIRcERSnHoGoNtdYFlF4fqNOaTRdmQquKXFHwk8gvh9g5nIRAw2KEHn-IFX1aH0ShLbK0SdmcK7kR0DZh3jHRuQwycAFW0sX5qjkaIiwMShU6RPDw6Dugy21XzG7tsRN9z0NgMKl40FlKhfT_afzjxxJDzPwYxK1SBFoXWkai6S5LiuKB7SbBRa")' }}>
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
            <div className="relative flex w-full items-end justify-between gap-4 p-5 z-10">
              <div className="flex flex-1 flex-col gap-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="bg-primary/90 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">Motor</span>
                  <span className="text-gray-300 text-xs font-medium">Renewal</span>
                </div>
                <p className="text-white tracking-tight text-2xl font-bold leading-tight">Toyota Fortuner</p>
                <p className="text-gray-200 text-sm font-medium leading-normal opacity-90">Policy No: POL-8839201</p>
              </div>
            </div>
          </div>
        </div>

        <div className="px-4 py-6">
          <p className="text-text-main dark:text-white text-base font-bold mb-4 px-1">What happens next?</p>
          <div className="grid grid-cols-[40px_1fr] gap-x-2 px-1">
            <div className="flex flex-col items-center gap-1 pt-1">
              <span className="text-primary material-symbols-outlined text-2xl material-symbols-filled">check_circle</span>
              <div className="w-[2px] bg-primary h-full min-h-[24px]"></div>
            </div>
            <div className="flex flex-1 flex-col pb-6">
              <p className="text-text-main dark:text-white text-base font-bold leading-normal">Renewal Submitted</p>
              <p className="text-[#617589] dark:text-gray-400 text-sm font-normal leading-normal">Payment successfully processed.</p>
            </div>

            <div className="flex flex-col items-center gap-1">
              <div className="w-[2px] bg-primary h-2"></div>
              <span className="text-primary material-symbols-outlined text-2xl">timelapse</span>
              <div className="w-[2px] bg-[#dbe0e6] dark:bg-gray-700 h-full min-h-[24px] grow"></div>
            </div>
            <div className="flex flex-1 flex-col pb-6">
              <p className="text-text-main dark:text-white text-base font-bold leading-normal">Verification in Progress</p>
              <p className="text-primary text-sm font-medium leading-normal">Currently Active</p>
            </div>

            <div className="flex flex-col items-center gap-1">
              <div className="w-[2px] bg-[#dbe0e6] dark:bg-gray-700 h-2"></div>
              <span className="text-[#9aaebf] dark:text-gray-600 material-symbols-outlined text-2xl">description</span>
            </div>
            <div className="flex flex-1 flex-col pb-2">
              <p className="text-[#9aaebf] dark:text-gray-500 text-base font-medium leading-normal">Policy Document Issuance</p>
              <p className="text-[#9aaebf] dark:text-gray-600 text-sm font-normal leading-normal">Expected within 24 hrs</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 bg-white dark:bg-background-dark border-t border-gray-100 dark:border-gray-800">
        <button onClick={() => navigate('/home')} className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-5 bg-primary hover:bg-green-600 transition-colors text-white text-base font-bold leading-normal tracking-[0.015em] shadow-lg shadow-green-500/20">
          <span className="truncate">Go to Dashboard</span>
        </button>
        <div className="flex justify-center mt-4">
          <a href="#" className="text-[#617589] dark:text-gray-400 text-sm font-semibold hover:text-primary transition-colors flex items-center gap-1">
             Need help? <span className="text-primary">Contact Support</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationScreen;