
import React, { useState } from 'react';
import Card from './Card';
import FormInput from './forms/FormInput';
import FormSelect from './forms/FormSelect';
import { GasType, FlowUnit } from '../types';
import { performFlowConversion } from '../services/conversionLogic';

const gasOptions = [
  { value: GasType.Nitrogen, label: 'Nitrogen' },
  { value: GasType.Oxygen, label: 'Oxygen' },
  { value: GasType.Air, label: 'Air' },
];

const flowUnitOptions = [
  { value: FlowUnit.Sm3h, label: 'Std Cubic Meter/Hour (sm³/h)' },
  { value: FlowUnit.Nm3h, label: 'Normal Cubic Meter/Hour (nm³/h)' },
  { value: FlowUnit.Scfm, label: 'Std Cubic Feet/Minute (scfm)' },
  { value: FlowUnit.Cfm, label: 'Cubic Feet/Minute (cfm - actual)' },
  { value: FlowUnit.M3h, label: 'Cubic Meter/Hour (m³/h - actual)' },
  { value: FlowUnit.Lpm, label: 'Liters/Minute (l/min - actual)' },
  { value: FlowUnit.M3s, label: 'Cubic Meter/Second (m³/s - actual)' },
  { value: FlowUnit.Cfs, label: 'Cubic Feet/Second (cfs - actual)' },
  { value: FlowUnit.Gpm, label: 'US Gallons/Minute (gpm - actual)' },
  { value: FlowUnit.Lps, label: 'Liters/Second (l/s - actual)' },
  { value: FlowUnit.KgH, label: 'Kilogram/Hour (kg/h - mass)' },
];

const FlowConverter: React.FC = () => {
  const [value, setValue] = useState('1');
  const [gasType, setGasType] = useState<GasType>(GasType.Air);
  const [fromUnit, setFromUnit] = useState<FlowUnit>(FlowUnit.Sm3h);
  const [toUnit, setToUnit] = useState<FlowUnit>(FlowUnit.KgH);
  const [temperature, setTemperature] = useState('15');
  const [altitude, setAltitude] = useState('0');
  const [humidity, setHumidity] = useState('0');
  const [result, setResult] = useState<string>('');
  
  const handleConvert = () => {
    const numericValue = parseFloat(value);
    const numericTemp = parseFloat(temperature);
    const numericAlt = parseFloat(altitude);
    const numericHumid = parseFloat(humidity);

    if (isNaN(numericValue) || isNaN(numericTemp) || isNaN(numericAlt) || isNaN(numericHumid)) {
      setResult('Error: Please enter valid numbers for all fields.');
      return;
    }

    const conversion = performFlowConversion({
      value: numericValue,
      fromUnit: fromUnit as any,
      toUnit: toUnit as any,
      temperatureC: numericTemp,
      altitude: numericAlt,
      humidity: numericHumid,
      gasType: gasType as any,
    });
    
    if (conversion.error) {
        setResult(`Error: ${conversion.error}`);
    } else if (conversion.result !== undefined) {
        setResult(`${numericValue} ${fromUnit} = ${conversion.result.toFixed(4)} ${toUnit}`);
    }
  };

  return (
    <Card title="Flow Rate Converter">
        <div className="p-4 bg-slate-100 border border-slate-200 text-slate-700 rounded-lg mb-6">
            <p className="text-sm leading-relaxed">
                Conversions for flow at 'actual' conditions use the temperature, altitude, and relative humidity inputs. Mass flow conversions depend on the selected gas type.
                <br />
                <span className="font-semibold">Standard Conditions:</span> 15°C at 1 atm, dry gas.
                <br />
                <span className="font-semibold">Normal Conditions:</span> 0°C at 1 atm, dry gas.
            </p>
        </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
        <FormSelect label="Gas Type (for mass conversion)" options={gasOptions} value={gasType} onChange={(e) => setGasType(e.target.value as GasType)} />
        <FormInput label="Value" type="number" placeholder="Enter flow value" value={value} onChange={(e) => setValue(e.target.value)} />
        <FormSelect label="From Unit" options={flowUnitOptions} value={fromUnit} onChange={(e) => setFromUnit(e.target.value as FlowUnit)} />
        <FormSelect label="To Unit" options={flowUnitOptions} value={toUnit} onChange={(e) => setToUnit(e.target.value as FlowUnit)} />
        <FormInput label="Actual Temperature (°C)" type="number" placeholder="e.g., 15" value={temperature} onChange={(e) => setTemperature(e.target.value)} />
        <FormInput label="Altitude (meters)" type="number" placeholder="e.g., 0" value={altitude} onChange={(e) => setAltitude(e.target.value)} />
        <div className="md:col-span-2">
            <FormInput label="Relative Humidity (%)" type="number" placeholder="e.g., 0" min="0" max="100" value={humidity} onChange={(e) => setHumidity(e.target.value)} />
        </div>
      </div>
      <button onClick={handleConvert} className="w-full mt-6 bg-brand-blue hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-colors text-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue">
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

export default FlowConverter;