import React, { useState, useRef, useEffect } from 'react';
import { Bell, Search, User, LogOut, Menu, Newspaper, Wallet, Shield } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface HeaderProps {
  onMenuClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  return (
    <header className="bg-slate-900 border-b border-slate-800 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center flex-1">
          <button
            aria-label="Open sidebar"
            onClick={onMenuClick}
            className="md:hidden mr-3 p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>
          <div className="hidden sm:block flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search transactions, coins..."
                className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-4 py-2 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setOpen((v) => !v)}
              className="relative p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
            </button>
            {open && (
              <div className="absolute right-0 mt-2 w-80 bg-slate-900 border border-slate-700 rounded-lg shadow-xl z-50">
                <div className="p-3 border-b border-slate-700 text-slate-300 font-medium">Notifications</div>
                <ul className="max-h-96 overflow-auto divide-y divide-slate-800">
                  <li className="p-3 flex items-start gap-3 hover:bg-slate-800/50">
                    <Wallet className="w-4 h-4 text-blue-400 mt-1" />
                    <div>
                      <p className="text-white text-sm">Deposit address generated</p>
                      <p className="text-slate-400 text-xs">Your BTC deposit address is ready.</p>
                    </div>
                  </li>
                  <li className="p-3 flex items-start gap-3 hover:bg-slate-800/50">
                    <Newspaper className="w-4 h-4 text-emerald-400 mt-1" />
                    <div>
                      <p className="text-white text-sm">Market update</p>
                      <p className="text-slate-400 text-xs">BTC breaks above 70k resistance.</p>
                    </div>
                  </li>
                  <li className="p-3 flex items-start gap-3 hover:bg-slate-800/50">
                    <Shield className="w-4 h-4 text-amber-400 mt-1" />
                    <div>
                      <p className="text-white text-sm">Security tip</p>
                      <p className="text-slate-400 text-xs">Enable Authenticator App for extra safety.</p>
                    </div>
                  </li>
                  <li className="p-3 flex items-start gap-3 hover:bg-slate-800/50">
                    <Newspaper className="w-4 h-4 text-purple-400 mt-1" />
                    <div>
                      <p className="text-white text-sm">Altcoin news</p>
                      <p className="text-slate-400 text-xs">SOL announces major upgrade next week.</p>
                    </div>
                  </li>
                </ul>
              </div>
            )}
          </div>
          
          <div className="flex items-center space-x-3">
            <img
              src={user?.avatar || 'https://images.pexels.com/photos/1933873/pexels-photo-1933873.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2'}
              alt={user?.name}
              className="w-8 h-8 rounded-full object-cover"
            />
            <div className="text-sm">
              <p className="text-white font-medium">{user?.name}</p>
              <p className="text-slate-400">{user?.verified ? 'Verified' : 'Unverified'}</p>
            </div>
          </div>
          
          <button
            onClick={logout}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};