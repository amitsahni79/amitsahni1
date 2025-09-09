
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-800 text-white">
      <div className="container mx-auto py-6 px-6 text-center">
        <p className="text-sm text-slate-400">
          © {new Date().getFullYear()} Absstem Technologies. All Rights Reserved.
        </p>
        <p className="text-sm text-slate-400 mt-1">
          For more information, visit{' '}
          <a href="https://absstem.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-slate-300 hover:text-white transition-colors">
            absstem.com
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;