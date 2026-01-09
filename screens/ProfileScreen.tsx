import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProfileScreen = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full min-h-screen bg-background-light dark:bg-background-dark pb-12">
      <header className="sticky top-0 z-50 flex items-center bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md p-4 pb-2 justify-between">
        <button onClick={() => navigate('/home')} className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
          <span className="material-symbols-outlined text-text-main dark:text-white">arrow_back</span>
        </button>
        <h2 className="text-text-main dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">Profile</h2>
        <button className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
          <span className="material-symbols-outlined text-text-main dark:text-white">more_vert</span>
        </button>
      </header>

      <section className="flex flex-col items-center pt-6 pb-8 px-4">
        <div className="relative group">
          <div className="bg-center bg-no-repeat bg-cover rounded-full h-28 w-28 border-4 border-white dark:border-white/10 shadow-lg"
               style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBlFpxVGy8WW2A9nUABcAjxnxxZEelLwy18nl02hOzN31lN1FJRWyloz1smmR-9RuswVEdn2iYet-Z9V09ZO1igNzFV2YsoOfXqtvguj4fSdP9RHRA1UF1TtIN4B0cfIwIgP0mnjRuXto5jhUUXWm_CFpBxJLoYiCUg2Aqr9cjxQVjZEqFqGbVqg6CyN6mszDqPx2v5-17EtA7W5-RYm-u7YFG12lUrKxO154h_WMjv9Ub3yu6zsZQgBZ24z6WmiGFdFEkppjCC_LiP")' }}>
          </div>
          <button className="absolute bottom-0 right-0 bg-primary text-white p-2 rounded-full shadow-md hover:bg-primary/90 transition-transform hover:scale-105">
            <span className="material-symbols-outlined text-[20px]">photo_camera</span>
          </button>
        </div>
        <div className="mt-4 flex flex-col items-center">
          <h1 className="text-text-main dark:text-white text-2xl font-bold leading-tight tracking-[-0.015em] text-center">Prabhat Makena</h1>
          <p className="text-text-secondary dark:text-gray-400 text-sm font-medium mt-1">Policy ID: #882910</p>
          <div className="flex items-center gap-2 mt-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/20 text-green-800 dark:text-green-300">
              <span className="w-1.5 h-1.5 rounded-full bg-primary"></span> Active
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300">Silver Member</span>
          </div>
        </div>
        <button className="mt-6 flex w-full max-w-xs items-center justify-center gap-2 rounded-xl h-12 bg-primary text-white font-bold text-sm shadow-md hover:shadow-lg hover:bg-primary/90 transition-all active:scale-[0.98]">
          <span className="material-symbols-outlined text-[20px]">edit</span>
          <span>Edit Profile</span>
        </button>
      </section>

      <div className="flex flex-col gap-6 px-4 pb-12">
        <div className="flex flex-col gap-2">
            <h3 className="text-text-main dark:text-white text-lg font-bold leading-tight px-1">Personal Information</h3>
            <div className="bg-white dark:bg-white/5 rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-white/5">
                {[
                    { icon: 'calendar_month', label: 'Date of Birth', value: 'Jan 15, 1985' },
                    { icon: 'wc', label: 'Gender', value: 'Male' },
                    { icon: 'work', label: 'Occupation', value: 'Software Engineer' }
                ].map((item, idx) => (
                    <div key={idx} className={`flex items-center gap-4 p-4 ${idx !== 2 ? 'border-b border-gray-100 dark:border-white/5' : ''} hover:bg-gray-50 dark:hover:bg-white/5 transition-colors cursor-pointer group`}>
                        <div className="flex items-center justify-center rounded-xl bg-primary/10 text-primary shrink-0 w-10 h-10 group-hover:scale-110 transition-transform">
                            <span className="material-symbols-outlined">{item.icon}</span>
                        </div>
                        <div className="flex flex-col flex-1">
                            <p className="text-text-main dark:text-white text-sm font-semibold">{item.label}</p>
                            <p className="text-text-secondary dark:text-gray-400 text-sm">{item.value}</p>
                        </div>
                        <span className="material-symbols-outlined text-gray-300 dark:text-gray-600 text-sm">arrow_forward_ios</span>
                    </div>
                ))}
            </div>
        </div>

        <div className="flex flex-col gap-2">
            <h3 className="text-text-main dark:text-white text-lg font-bold leading-tight px-1">Contact Details</h3>
            <div className="bg-white dark:bg-white/5 rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-white/5">
                <div className="flex items-center gap-4 p-4 border-b border-gray-100 dark:border-white/5 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors cursor-pointer group">
                    <div className="flex items-center justify-center rounded-xl bg-primary/10 text-primary shrink-0 w-10 h-10 group-hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined">mail</span>
                    </div>
                    <div className="flex flex-col flex-1">
                        <p className="text-text-main dark:text-white text-sm font-semibold">Email</p>
                        <p className="text-text-secondary dark:text-gray-400 text-sm truncate">prabhat.makena@example.com</p>
                    </div>
                    <div className="px-2 py-1 bg-green-100 dark:bg-green-900/30 rounded text-[10px] font-bold text-green-700 dark:text-green-400 uppercase tracking-wide">Verified</div>
                </div>
                 <div className="flex items-center gap-4 p-4 border-b border-gray-100 dark:border-white/5 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors cursor-pointer group">
                    <div className="flex items-center justify-center rounded-xl bg-primary/10 text-primary shrink-0 w-10 h-10 group-hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined">call</span>
                    </div>
                    <div className="flex flex-col flex-1">
                        <p className="text-text-main dark:text-white text-sm font-semibold">Phone</p>
                        <p className="text-text-secondary dark:text-gray-400 text-sm truncate">+1 (555) 123-4567</p>
                    </div>
                     <span className="material-symbols-outlined text-gray-300 dark:text-gray-600 text-sm">arrow_forward_ios</span>
                </div>
                 <div className="flex items-center gap-4 p-4 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors cursor-pointer group">
                    <div className="flex items-center justify-center rounded-xl bg-primary/10 text-primary shrink-0 w-10 h-10 group-hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined">location_on</span>
                    </div>
                    <div className="flex flex-col flex-1">
                        <p className="text-text-main dark:text-white text-sm font-semibold">Address</p>
                        <p className="text-text-secondary dark:text-gray-400 text-sm truncate">123 Green Avenue, Insurtech City</p>
                    </div>
                     <span className="material-symbols-outlined text-gray-300 dark:text-gray-600 text-sm">arrow_forward_ios</span>
                </div>
            </div>
        </div>

        <button 
          onClick={() => navigate('/')}
          className="mt-4 mb-20 w-full py-4 text-red-500 font-bold text-sm bg-white dark:bg-white/5 rounded-2xl shadow-sm border border-gray-100 dark:border-white/5 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors flex items-center justify-center gap-2"
        >
            <span className="material-symbols-outlined">logout</span>
            Log Out
        </button>
      </div>
    </div>
  );
};

export default ProfileScreen;