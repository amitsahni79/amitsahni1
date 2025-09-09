
import React, { useState } from 'react';
import Card from './Card';
import FormInput from './forms/FormInput';
import FormSelect from './forms/FormSelect';
import { GasType, LiquidInputType, GasVolumeUnit } from '../types';
import { performLiquidToGasConversion } from '../services/conversionLogic';

const gasTypeOptions = [
    { value: GasType.Nitrogen, label: 'Nitrogen' },
    { value: GasType.Oxygen, label: 'Oxygen' },
    { value: GasType.Argon, label: 'Argon' },
    { value: GasType.CarbonDioxide, label: 'Carbon Dioxide' },
    { value: GasType.Helium, label: 'Helium' },
];

const inputTypeOptions = [
    { value: LiquidInputType.Volume, label: 'Volume (liters)' },
    { value: LiquidInputType.Mass, label: 'Mass (kg)' },
];

const gasVolumeUnitOptions = [
    { value: GasVolumeUnit.Sm3, label: 'Standard Cubic Meter (sm³)' },
    { value: GasVolumeUnit.Nm3, label: 'Normal Cubic Meter (nm³)' },
    { value: GasVolumeUnit.Liters, label: 'Liters (standard)' },
    { value: GasVolumeUnit.Scf, label: 'Standard Cubic Feet (scf)' },
];

const LiquidToGasConverter: React.FC = () => {
    const [gasType, setGasType] = useState<GasType>(GasType.Nitrogen);
    const [inputType, setInputType] = useState<LiquidInputType>(LiquidInputType.Volume);
    const [inputValue, setInputValue] = useState('1');
    const [gasUnit, setGasUnit] = useState<GasVolumeUnit>(GasVolumeUnit.Sm3);
    const [result, setResult] = useState<string>('');
    
    const handleConvert = () => {
        const numericValue = parseFloat(inputValue);
        if (isNaN(numericValue)) {
            setResult('Error: Please enter a valid input value.');
            return;
        }

        const conversion = performLiquidToGasConversion({
            gasType: gasType as any,
            inputType: inputType,
            liquidInput: numericValue,
            gasUnit: gasUnit as any,
        });

        if (conversion.error) {
            setResult(`Error: ${conversion.error}`);
        } else if (conversion.result !== undefined) {
            const fromUnitLabel = inputType === LiquidInputType.Volume ? 'liters' : 'kg';
            const gasLabel = gasTypeOptions.find(opt => opt.value === gasType)?.label || gasType;
            setResult(`${numericValue} ${fromUnitLabel} of liquid ${gasLabel} = ${conversion.result.toFixed(4)} ${gasUnit}`);
        }
    };

    const inputLabel = inputType === LiquidInputType.Volume ? 'Liquid Volume (liters)' : 'Liquid Mass (kg)';
    const inputPlaceholder = inputType === LiquidInputType.Volume ? 'Enter liquid volume' : 'Enter liquid mass';

    return (
        <Card title="Liquid to Gas Volume Converter">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormSelect label="Gas Type" options={gasTypeOptions} value={gasType} onChange={(e) => setGasType(e.target.value as GasType)} />
                <FormSelect label="Input Type" options={inputTypeOptions} value={inputType} onChange={(e) => setInputType(e.target.value as LiquidInputType)} />
                <FormInput label={inputLabel} type="number" placeholder={inputPlaceholder} value={inputValue} onChange={(e) => setInputValue(e.target.value)} />
                <FormSelect label="Gas Volume Unit" options={gasVolumeUnitOptions} value={gasUnit} onChange={(e) => setGasUnit(e.target.value as GasVolumeUnit)} />
            </div>
             <button onClick={handleConvert} className="w-full mt-6 bg-brand-blue hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-colors text-lg">
                Convert
            </button>
            {result && (
                <div 
                  className={`mt-6 p-4 text-center font-semibold text-lg rounded-lg ${result.startsWith('Error:') ? 'bg-red-50 text-red-800 border border-red-200' : 'bg-green-50 text-green-800 border-green-200'}`} 
                  aria-live="polite"
                >
                  {result}
                </div>
            )}
        </Card>
    );
};

export default LiquidToGasConverter;