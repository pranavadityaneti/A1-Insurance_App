import React from 'react';
import { useNavigate } from 'react-router-dom';

const WelcomeScreen = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full min-h-screen bg-background-light dark:bg-background-dark">
      <div className="flex items-center p-6 pt-12 pb-2 justify-end z-20">
        <button onClick={() => navigate('/home')} className="text-[#617589] dark:text-[#94a3b8] text-base font-bold tracking-[0.015em] hover:text-primary transition-colors">
          Skip
        </button>
      </div>

      <div className="flex flex-col flex-1 items-center justify-center w-full px-6">
        <div className="w-full mb-6">
            <div className="w-full aspect-[4/3] bg-center bg-contain bg-no-repeat rounded-xl" 
                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBA8poir2freRziNEYcgSjt5dcfryh1FGExbimeG5O7DBSqO-cr44B3uKur1EImh5CEbTchzq4ZklSJ6WYt3eT2yDpUKy6uE3mydUnznXt-QU6K0TdzL7jNU5PVq7EyuZiqx3PHK81MT_kKm5VQmSISnhLhAX41l08Z4aGSBvPYPdSSjEy3lkgTpTruoJFROc_eDKHwhV1WRvIQvuVBYXcoKj5hMFWN6cG3u7z9ZuDWmjFB6D81dlZliZh-vPDT0oYbUUsgbLBP5L8W")' }}>
            </div>
        </div>

        <div className="flex flex-col items-center gap-2 mb-8">
          <h1 className="text-text-main dark:text-white tracking-tight text-[32px] font-extrabold leading-tight text-center">
            Insurance Made Simple
          </h1>
          <p className="text-text-secondary dark:text-[#a0aec0] text-base font-medium leading-relaxed text-center px-4">
            Find the perfect coverage for your car, health, and life. Compare premiums and purchase policies instantly.
          </p>
        </div>

        <div className="flex flex-row items-center justify-center gap-2 mb-4">
          <div className="h-2 w-8 rounded-full bg-primary transition-all duration-300"></div>
          <div className="h-2 w-2 rounded-full bg-[#dbe0e6] dark:bg-[#2d3748]"></div>
          <div className="h-2 w-2 rounded-full bg-[#dbe0e6] dark:bg-[#2d3748]"></div>
        </div>
      </div>

      <div className="w-full p-6 pb-10">
        <button 
          onClick={() => navigate('/home')}
          className="w-full rounded-xl bg-primary h-14 text-white text-lg font-bold hover:bg-green-600 active:bg-green-700 transition-all shadow-lg shadow-green-500/20 flex items-center justify-center gap-2"
        >
          Get Started
          <span className="material-symbols-outlined text-xl">arrow_forward</span>
        </button>
        <div className="mt-6 text-center">
          <p className="text-text-secondary dark:text-[#a0aec0] text-sm font-medium">
            Already have an account? <span className="text-primary font-bold hover:text-green-500 cursor-pointer">Log in</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;