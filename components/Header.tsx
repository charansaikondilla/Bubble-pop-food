
import React from 'react';
import { LogoIcon } from './Icons';

const Header: React.FC = () => {
  return (
    <header className="bg-black py-6 px-4 text-center sticky top-0 z-10">
      <div className="flex justify-center items-center mb-2">
        <LogoIcon className="h-12 w-12 text-yellow-400" />
      </div>
      <h1 className="text-yellow-400 font-black text-2xl tracking-tight">Bubble Pop Menu</h1>
      <p className="text-yellow-400 font-semibold text-lg">"Pop the Best. Sip the Rest."</p>
    </header>
  );
};

export default Header;
