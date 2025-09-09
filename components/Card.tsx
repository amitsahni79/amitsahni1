
import React from 'react';

interface CardProps {
  title: string;
  children: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ title, children }) => {
  return (
    <section className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200/60">
      <header className="p-5 border-b border-gray-200/60">
        <h2 className="text-xl font-bold text-brand-blue">
          {title}
        </h2>
      </header>
      <div className="p-6">
        {children}
      </div>
    </section>
  );
};

export default Card;