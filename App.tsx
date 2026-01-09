import React from 'react';
import { HashRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import WelcomeScreen from './screens/WelcomeScreen';
import HomeScreen from './screens/HomeScreen';
import MyPoliciesScreen from './screens/MyPoliciesScreen';
import ClaimsScreen from './screens/ClaimsScreen';
import ProfileScreen from './screens/ProfileScreen';
import RenewSelectScreen from './screens/RenewSelectScreen';
import RenewMotorScreen from './screens/RenewMotorScreen';
import RenewHealthScreen from './screens/RenewHealthScreen';
import NewPolicySelectScreen from './screens/NewPolicySelectScreen';
import TermAppScreen from './screens/TermAppScreen';
import UploadInvoiceScreen from './screens/UploadInvoiceScreen';
import ConfirmationScreen from './screens/ConfirmationScreen';

const Layout = ({ children }: { children?: React.ReactNode }) => {
  return (
    <div className="flex justify-center min-h-screen font-display text-slate-900 dark:text-white">
      <div className="relative flex h-full min-h-screen w-full max-w-md flex-col bg-background-light dark:bg-background-dark shadow-2xl overflow-hidden bg-white">
        {children}
      </div>
    </div>
  );
};

const BottomNav = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const isActive = (path: string) => location.pathname === path;

  // Hide bottom nav on specific screens
  const hiddenPaths = ['/', '/renew-select', '/renew-motor', '/renew-health', '/new-policy-select', '/term-app', '/upload-invoice', '/confirmation'];
  if (hiddenPaths.includes(location.pathname)) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto z-50">
      <div className="bg-white/95 dark:bg-background-dark/95 backdrop-blur-md border-t border-slate-100 dark:border-slate-800 pb-6 pt-2 px-6 flex justify-between items-center">
        <button 
          onClick={() => navigate('/home')}
          className={`flex flex-col items-center gap-1 w-16 transition-colors ${isActive('/home') ? 'text-primary' : 'text-slate-400 dark:text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'}`}
        >
          <span className={`material-symbols-outlined text-2xl ${isActive('/home') ? 'material-symbols-filled' : ''}`}>home</span>
          <span className="text-[10px] font-medium">Home</span>
        </button>
        <button 
          onClick={() => navigate('/policies')}
          className={`flex flex-col items-center gap-1 w-16 transition-colors ${isActive('/policies') ? 'text-primary' : 'text-slate-400 dark:text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'}`}
        >
           <div className="relative">
             {isActive('/policies') && <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-1 bg-primary rounded-full shadow-[0_0_8px_rgba(56,224,121,0.6)]"></div>}
             <span className={`material-symbols-outlined text-2xl ${isActive('/policies') ? 'material-symbols-filled' : ''}`}>policy</span>
           </div>
          <span className="text-[10px] font-medium">Policies</span>
        </button>
        <button 
          onClick={() => navigate('/claims')}
          className={`flex flex-col items-center gap-1 w-16 transition-colors ${isActive('/claims') ? 'text-primary' : 'text-slate-400 dark:text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'}`}
        >
          <span className={`material-symbols-outlined text-2xl ${isActive('/claims') ? 'material-symbols-filled' : ''}`}>assignment</span>
          <span className="text-[10px] font-medium">Claims</span>
        </button>
        <button 
          onClick={() => navigate('/profile')}
          className={`flex flex-col items-center gap-1 w-16 transition-colors ${isActive('/profile') ? 'text-primary' : 'text-slate-400 dark:text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'}`}
        >
          <span className={`material-symbols-outlined text-2xl ${isActive('/profile') ? 'material-symbols-filled' : ''}`}>person</span>
          <span className="text-[10px] font-medium">Profile</span>
        </button>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <HashRouter>
      <Layout>
        <div className="flex-1 overflow-x-hidden">
          <Routes>
            <Route path="/" element={<WelcomeScreen />} />
            <Route path="/home" element={<HomeScreen />} />
            <Route path="/policies" element={<MyPoliciesScreen />} />
            <Route path="/claims" element={<ClaimsScreen />} />
            <Route path="/profile" element={<ProfileScreen />} />
            <Route path="/renew-select" element={<RenewSelectScreen />} />
            <Route path="/renew-motor" element={<RenewMotorScreen />} />
            <Route path="/renew-health" element={<RenewHealthScreen />} />
            <Route path="/new-policy-select" element={<NewPolicySelectScreen />} />
            <Route path="/term-app" element={<TermAppScreen />} />
            <Route path="/upload-invoice" element={<UploadInvoiceScreen />} />
            <Route path="/confirmation" element={<ConfirmationScreen />} />
          </Routes>
        </div>
        <BottomNav />
      </Layout>
    </HashRouter>
  );
}