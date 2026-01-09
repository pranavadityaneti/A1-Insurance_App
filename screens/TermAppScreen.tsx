import React from 'react';
import { useNavigate } from 'react-router-dom';

const TermAppScreen = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full min-h-screen bg-background-light dark:bg-background-dark pb-24">
      <header className="sticky top-0 z-10 bg-surface-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-[#dbe0e6] dark:border-gray-800">
        <div className="flex items-center p-4 justify-between">
          <button onClick={() => navigate('/new-policy-select')} className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined text-text-main dark:text-white" style={{fontSize: '24px'}}>arrow_back_ios_new</span>
          </button>
          <h2 className="text-text-main dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-10">Term Policy Application</h2>
        </div>
        <div className="flex flex-col gap-2 px-4 pb-4">
          <div className="flex justify-between items-center">
            <p className="text-text-main dark:text-white text-sm font-medium leading-normal">Step 2 of 4</p>
            <span className="text-[#637588] dark:text-gray-400 text-xs font-medium">50% Completed</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-[#dbe0e6] dark:bg-gray-700 overflow-hidden">
            <div className="h-full rounded-full bg-primary transition-all duration-500 ease-out" style={{width: '50%'}}></div>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col gap-6 px-4 pt-6">
        <div>
          <h1 className="text-text-main dark:text-white text-[28px] font-bold leading-tight tracking-tight mb-2">Tell us a bit about yourself</h1>
          <p className="text-[#637588] dark:text-gray-400 text-base font-normal leading-relaxed">Accurate answers help us calculate your premium and ensure you get the best coverage.</p>
        </div>

        <section className="flex flex-col gap-5">
          <h3 className="text-text-main dark:text-white text-lg font-bold leading-tight">Personal Details</h3>
          <div className="flex flex-col gap-2">
            <label className="text-text-main dark:text-white text-sm font-medium">Full Name</label>
            <input className="w-full h-12 rounded-lg border border-[#dbe0e6] dark:border-gray-700 bg-surface-light dark:bg-surface-dark px-4 text-base text-text-main dark:text-white placeholder:text-[#637588] focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" type="text" placeholder="e.g. John Doe" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-text-main dark:text-white text-sm font-medium">Date of Birth</label>
            <div className="relative">
              <input className="w-full h-12 rounded-lg border border-[#dbe0e6] dark:border-gray-700 bg-surface-light dark:bg-surface-dark px-4 text-base text-text-main dark:text-white placeholder:text-[#637588] focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all appearance-none" type="date" />
              <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-[#637588] pointer-events-none">calendar_today</span>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-text-main dark:text-white text-sm font-medium">Gender</label>
            <div className="flex gap-3">
              {['Male', 'Female', 'Other'].map(gender => (
                <label key={gender} className="flex-1 relative cursor-pointer group">
                  <input type="radio" name="gender" className="peer sr-only" defaultChecked={gender === 'Male'} />
                  <div className="flex items-center justify-center h-12 rounded-lg border border-[#dbe0e6] dark:border-gray-700 bg-surface-light dark:bg-surface-dark peer-checked:bg-primary/10 peer-checked:border-primary peer-checked:text-primary text-[#637588] dark:text-gray-400 font-medium transition-all">
                    {gender}
                  </div>
                </label>
              ))}
            </div>
          </div>
        </section>

        <div className="h-px bg-[#dbe0e6] dark:bg-gray-700 w-full my-2"></div>

        <section className="flex flex-col gap-5">
          <h3 className="text-text-main dark:text-white text-lg font-bold leading-tight">Lifestyle & Health</h3>
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#637588]" style={{fontSize: '20px'}}>smoking_rooms</span>
              <label className="text-text-main dark:text-white text-sm font-medium">Do you consume tobacco/nicotine products?</label>
            </div>
            <div className="flex bg-[#dbe0e6] dark:bg-surface-dark p-1 rounded-lg w-full">
               <label className="flex-1 cursor-pointer">
                <input type="radio" name="tobacco" className="peer sr-only" />
                <div className="flex items-center justify-center py-2 rounded-md text-sm font-medium text-[#637588] dark:text-gray-400 peer-checked:bg-white dark:peer-checked:bg-background-dark peer-checked:text-text-main dark:peer-checked:text-white peer-checked:shadow-sm transition-all">Yes</div>
              </label>
              <label className="flex-1 cursor-pointer">
                <input type="radio" name="tobacco" className="peer sr-only" defaultChecked />
                <div className="flex items-center justify-center py-2 rounded-md text-sm font-medium text-[#637588] dark:text-gray-400 peer-checked:bg-white dark:peer-checked:bg-background-dark peer-checked:text-text-main dark:peer-checked:text-white peer-checked:shadow-sm transition-all">No</div>
              </label>
            </div>
          </div>
          <div className="flex items-start gap-3 p-4 rounded-xl border border-[#dbe0e6] dark:border-gray-700 bg-surface-light dark:bg-surface-dark">
            <div className="pt-0.5">
              <input type="checkbox" id="medical" className="size-5 rounded border-gray-300 text-primary focus:ring-primary dark:bg-background-dark dark:border-gray-700" />
            </div>
            <label htmlFor="medical" className="flex flex-col cursor-pointer select-none">
              <span className="text-text-main dark:text-white text-sm font-medium">I have pre-existing medical conditions</span>
              <span className="text-[#637588] dark:text-gray-400 text-xs mt-1">Diabetes, hypertension, asthma, etc.</span>
            </label>
          </div>
        </section>

        <div className="h-px bg-[#dbe0e6] dark:bg-gray-700 w-full my-2"></div>

        <section className="flex flex-col gap-5">
          <h3 className="text-text-main dark:text-white text-lg font-bold leading-tight">Financials</h3>
          <div className="flex flex-col gap-2">
            <label className="text-text-main dark:text-white text-sm font-medium">Annual Income</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#637588] font-medium">$</span>
              <input className="w-full h-12 rounded-lg border border-[#dbe0e6] dark:border-gray-700 bg-surface-light dark:bg-surface-dark pl-8 pr-4 text-base text-text-main dark:text-white placeholder:text-[#637588] focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" type="number" placeholder="100,000" />
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-end">
              <label className="text-text-main dark:text-white text-sm font-medium">Desired Coverage Amount</label>
              <span className="text-primary font-bold text-lg">$500,000</span>
            </div>
            <div className="px-1">
              <input type="range" min="50000" max="2000000" step="10000" defaultValue="500000" className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700" />
              <div className="flex justify-between mt-2 text-xs text-[#637588] dark:text-gray-500 font-medium">
                <span>$50k</span>
                <span>$2M</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 w-full max-w-md mx-auto bg-surface-light dark:bg-background-dark border-t border-[#dbe0e6] dark:border-gray-800 p-4 pb-8 z-20">
        <button onClick={() => navigate('/confirmation')} className="w-full h-14 bg-primary hover:bg-green-600 active:bg-green-700 text-white text-lg font-bold rounded-xl shadow-lg shadow-green-500/30 transition-all flex items-center justify-center gap-2">
          Next Step
          <span className="material-symbols-outlined">arrow_forward</span>
        </button>
      </footer>
    </div>
  );
};

export default TermAppScreen;