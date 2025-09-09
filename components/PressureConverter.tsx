
import React, { useState } from 'react';
import Card from './Card';
import FormInput from './forms/FormInput';
import FormSelect from './forms/FormSelect';
import { PressureUnit } from '../types';
import { performPressureConversion } from '../services/conversionLogic';

const pressureUnitOptions = [
  { value: PressureUnit.Bar, label: 'Bar' },
  { value: PressureUnit.Mbar, label: 'Millibar (mbar)' },
  { value: PressureUnit.Psi, label: 'PSI' },
  { value: PressureUnit.Pa, label: 'Pascal (Pa)' },
  { value: PressureUnit.Kpa, label: 'Kilopascal (kPa)' },
  { value: PressureUnit.Mpa, label: 'Megapascal (MPa)' },
  { value: PressureUnit.Atm, label: 'Atmosphere (atm)' },
  { value: PressureUnit.Torr, label: 'Torr (mmHg)' },
  { value: PressureUnit.InHg, label: 'Inches of Mercury (inHg)' },
  { value: PressureUnit.InH2O, label: 'Inches of Water (inH₂O)' },
  { value: PressureUnit.KgfCm2, label: 'kgf/cm²' },
];

const PressureConverter: React.FC = () => {
    const [value, setValue] = useState('1');
    const [fromUnit, setFromUnit] = useState<PressureUnit>(PressureUnit.Bar);
    const [toUnit, setToUnit] = useState<PressureUnit>(PressureUnit.Psi);
    const [result, setResult] = useState<string>('');

    const handleConvert = () => {
        const numericValue = parseFloat(value);
        if (isNaN(numericValue)) {
            setResult('Error: Please enter a valid number.');
            return;
        }

        const convertedValue = performPressureConversion(numericValue, fromUnit as any, toUnit as any);
        setResult(`${numericValue} ${fromUnit} = ${convertedValue.toPrecision(6)} ${toUnit}`);
    };

    return (
        <Card title="Pressure Unit Converter">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-1">
                    <FormInput label="Value" type="number" placeholder="Enter pressure" value={value} onChange={(e) => setValue(e.target.value)} />
                </div>
                <div className="md:col-span-1">
                    <FormSelect label="From Unit" options={pressureUnitOptions} value={fromUnit} onChange={(e) => setFromUnit(e.target.value as PressureUnit)} />
                </div>
                <div className="md:col-span-1">
                    <FormSelect label="To Unit" options={pressureUnitOptions} value={toUnit} onChange={(e) => setToUnit(e.target.value as PressureUnit)} />
                </div>
            </div>
            <button onClick={handleConvert} className="w-full mt-6 bg-brand-blue hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-colors text-lg">
                Convert
            </button>
            {result && (
                <div className={`mt-6 p-4 text-center font-semibold text-lg rounded-lg ${result.startsWith('Error:') ? 'bg-red-50 text-red-800 border border-red-200' : 'bg-green-50 text-green-800 border-green-200'}`} aria-live="polite">
                {result}
                </div>
            )}
        </Card>
    );
};

export default PressureConverter;