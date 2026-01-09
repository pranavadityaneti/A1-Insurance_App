import React from 'react';
import { useNavigate } from 'react-router-dom';

const RenewSelectScreen = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full min-h-screen bg-background-light dark:bg-background-dark">
      <div className="flex items-center p-4 pb-2 justify-between sticky top-0 z-10 bg-white/90 dark:bg-background-dark/90 backdrop-blur-md">
        <button onClick={() => navigate('/home')} className="text-text-main dark:text-white flex size-12 shrink-0 items-center justify-center cursor-pointer hover:bg-black/5 dark:hover:bg-white/10 rounded-full transition-colors">
          <span className="material-symbols-outlined" style={{fontSize: '24px'}}>arrow_back_ios_new</span>
        </button>
        <h2 className="text-text-main dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-12">Renew Policy</h2>
      </div>

      <div className="px-6 pb-2 pt-6">
        <h2 className="text-text-main dark:text-white tracking-tight text-[28px] font-bold leading-tight text-left">Select Policy Type</h2>
        <p className="text-[#617589] dark:text-gray-400 text-base font-normal leading-normal pt-2">Choose the category of insurance you would like to renew today.</p>
      </div>

      <div className="flex flex-col gap-4 p-6">
        <button onClick={() => navigate('/renew-motor')} className="group relative flex flex-col gap-4 overflow-hidden rounded-xl border border-[#e5e7eb] dark:border-gray-700 bg-white dark:bg-[#1a2632] p-4 shadow-sm transition-all hover:border-primary hover:shadow-md cursor-pointer active:scale-[0.99] text-left">
          <div className="flex items-start justify-between">
            <div className="flex flex-col gap-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-900/20 text-primary">
                <span className="material-symbols-outlined" style={{fontSize: '28px'}}>directions_car</span>
              </div>
              <div>
                <p className="text-text-main dark:text-white text-lg font-bold leading-normal">Motor Insurance</p>
                <p className="text-[#617589] dark:text-gray-400 text-sm font-medium leading-normal">Car & Bike renewals</p>
              </div>
            </div>
            <div className="flex h-6 w-6 items-center justify-center rounded-full border border-[#d1d5db] dark:border-gray-600 group-hover:border-primary group-hover:bg-primary transition-colors">
              <span className="material-symbols-outlined text-white opacity-0 group-hover:opacity-100 transition-opacity" style={{fontSize: '16px'}}>check</span>
            </div>
          </div>
          <div className="w-full h-32 mt-2 rounded-lg bg-cover bg-center opacity-90 transition-opacity group-hover:opacity-100" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAtxQZbrnsnU2l6Hs4_0BC8N80uDsS3Xj79h_2-Bu5PRLJoRBHbJ4a2DGw3AZwfrI9Bc2zk58LSZFOksY0KOxW44nINl0-liJcGXfM4MWZ4KVlwp5tDUWC3FcXmmYpmSdbrNsmjOxTkP6G6r7BdYyFqHwl6zklgEb06TZ93KxJAdkxd0omVk9WuRooAbjoIGK9J89xIpzgH7SwjqjG2zB_HCoUCd2nGwmbjSa-eBsy8x729ttNKVe0dkHFUX2OQe31PPpptoRKw3j57")'}}></div>
        </button>

        <button onClick={() => navigate('/renew-health')} className="group relative flex flex-col gap-4 overflow-hidden rounded-xl border border-[#e5e7eb] dark:border-gray-700 bg-white dark:bg-[#1a2632] p-4 shadow-sm transition-all hover:border-primary hover:shadow-md cursor-pointer active:scale-[0.99] text-left">
          <div className="flex items-start justify-between">
            <div className="flex flex-col gap-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-red-50 dark:bg-red-900/20 text-red-500">
                <span className="material-symbols-outlined" style={{fontSize: '28px'}}>ecg_heart</span>
              </div>
              <div>
                <p className="text-text-main dark:text-white text-lg font-bold leading-normal">Health Insurance</p>
                <p className="text-[#617589] dark:text-gray-400 text-sm font-medium leading-normal">Individual & Family floater</p>
              </div>
            </div>
            <div className="flex h-6 w-6 items-center justify-center rounded-full border border-[#d1d5db] dark:border-gray-600 group-hover:border-primary group-hover:bg-primary transition-colors">
              <span className="material-symbols-outlined text-white opacity-0 group-hover:opacity-100 transition-opacity" style={{fontSize: '16px'}}>check</span>
            </div>
          </div>
          <div className="w-full h-32 mt-2 rounded-lg bg-cover bg-center opacity-90 transition-opacity group-hover:opacity-100" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCJuoNZly4WeZPkE1p1F5GeIVLixYGT5RaK2B2NHqgDlp05tHXZppzwLFE38siFDyfrli9czYIARPaHkUErFEIpPbSvV8JWbfJlCK-W_scmIGHOHKuf2N5IO1vw72Xl8h7tqBeYY9nQm9_akbAmBlbthYDqlIW2nkCPLci1BMLl5QJffcputTsTphHdNvCrc4m3FyhRBGN_BBvZc1sb0VlAlc4Q6SJusSC1RvBpFMBPH5fru7WI7r9zDNjHALyElVK1VxAeY-2p4cd0")'}}></div>
        </button>

        <div className="group relative flex items-center gap-4 overflow-hidden rounded-xl border border-dashed border-[#d1d5db] dark:border-gray-700 bg-transparent p-4 opacity-60 hover:opacity-100 hover:bg-gray-50 dark:hover:bg-gray-800/50 cursor-pointer transition-all">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-400">
            <span className="material-symbols-outlined" style={{fontSize: '24px'}}>add</span>
          </div>
          <p className="text-[#617589] dark:text-gray-400 text-base font-medium leading-normal">Add New Policy Type</p>
        </div>
      </div>
    </div>
  );
};

export default RenewSelectScreen;