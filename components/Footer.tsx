import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 py-12">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
             <div className="w-6 h-6 bg-slate-300 rounded-lg flex items-center justify-center text-white text-xs font-bold">L</div>
             <span className="font-bold text-slate-400">LinguaConnect</span>
        </div>
        <p className="text-slate-400 text-sm">
          © {new Date().getFullYear()} LinguaConnect. Redefining global connection.
        </p>
      </div>
    </footer>
  );
};

export default Footer;