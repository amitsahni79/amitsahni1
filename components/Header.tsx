import React from 'react';

const navItems = [
  { name: 'INDUSTRIES WE SERVE', href: 'https://absstem.com' },
  { name: 'PRODUCTS', href: 'https://absstem.com' },
  { name: 'RESOURCES', href: 'https://absstem.com' },
  { name: 'CLIENTS', href: 'https://absstem.com' },
  { name: 'ABOUT US', href: 'https://absstem.com' },
  { name: 'CONTACT US', href: 'https://absstem.com' },
  { name: 'NEWSROOM', href: 'https://absstem.com' },
];

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <a href="https://absstem.com" target="_blank" rel="noopener noreferrer" className="flex items-center">
              <img 
                src="https://absstem.com/wp-content/uploads/2025/03/Absstem_logo.svg" 
                alt="Absstem Logo" 
                className="h-12 w-auto"
              />
            </a>
          </div>
          
          <nav className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <a 
                key={item.name} 
                href={item.href} 
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-brand-blue font-medium text-sm tracking-wider uppercase transition-colors"
              >
                {item.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center">
            <a href="https://absstem.com" target="_blank" rel="noopener noreferrer">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-500 hover:text-brand-blue cursor-pointer" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;