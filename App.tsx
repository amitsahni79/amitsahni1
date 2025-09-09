
import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import FlowConverter from './components/FlowConverter';
import PressureConverter from './components/PressureConverter';
import LiquidToGasConverter from './components/LiquidToGasConverter';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-brand-blue mb-2">
              Gas Unit Conversion Tools
            </h1>
            <p className="text-lg text-gray-500">
              Precision converters for industrial and scientific applications.
            </p>
          </div>
          <div className="space-y-12">
            <FlowConverter />
            <PressureConverter />
            <LiquidToGasConverter />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;