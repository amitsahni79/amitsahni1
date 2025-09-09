// --- Constants and Definitions ---
const TEMP_STD_K = 273.15 + 15; // 288.15 K (Standard Temperature)
const TEMP_NORM_K = 273.15;      // 273.15 K (Normal Temperature, 0°C)
const P_STD_PA = 101325;         // Sea level standard atmospheric pressure, Pa (1 atm)

// Constants for barometric formula
const g = 9.80665; // Gravity, m/s^2
const M_AIR = 0.0289644; // Molar mass of Earth's air, kg/mol
const R = 8.31447; // Universal gas constant, J/(mol·K)

/**
 * Calculates atmospheric pressure at a given altitude using the barometric formula.
 * @param {number} altitude in meters.
 * @returns {number} Pressure in Pascals (Pa).
 */
function pressureAtAltitude(altitude: number): number {
  return P_STD_PA * Math.exp((-g * M_AIR * altitude) / (R * TEMP_STD_K));
}

/**
 * Calculates saturation vapor pressure of water at a given temperature.
 * @param {number} tempC Temperature in Celsius.
 * @returns {number} Saturation vapor pressure in Pascals (Pa).
 */
function saturationVaporPressure(tempC: number): number {
  return 610.94 * Math.exp((17.625 * tempC) / (243.04 + tempC));
}


// --- Flow Rate Converter Logic ---

const molarMasses = {
  nitrogen: 0.028014, // kg/mol
  oxygen: 0.031998,   // kg/mol
  air: 0.0289644,    // kg/mol
};

const standardDensities: { [key: string]: number } = {
    nitrogen: (P_STD_PA * molarMasses.nitrogen) / (R * TEMP_STD_K), // kg/sm³
    oxygen: (P_STD_PA * molarMasses.oxygen) / (R * TEMP_STD_K),
    air: (P_STD_PA * molarMasses.air) / (R * TEMP_STD_K),
};

const flowRateUnitDetails: { [key:string]: { type: 'standard' | 'normal' | 'actual' | 'mass'; toBase: number } } = {
  'sm3/h': { type: 'standard', toBase: 1 },
  'nm3/h': { type: 'normal',   toBase: TEMP_STD_K / TEMP_NORM_K }, 
  'scfm':  { type: 'standard', toBase: 1.699 },                    
  'cfm':   { type: 'actual',   toBase: 1.699 }, // converts cfm to m³/h (actual)
  'm3/h':  { type: 'actual',   toBase: 1 },                        
  'l/min': { type: 'actual',   toBase: 0.06 },  // converts l/min to m³/h (actual)
  'kg/h':  { type: 'mass',     toBase: 1 }, // Special handling based on gas type
  'm³/s':  { type: 'actual',   toBase: 3600 },
  'cfs':   { type: 'actual',   toBase: 101.94 },
  'gpm':   { type: 'actual',   toBase: 0.227125 },
  'l/s':   { type: 'actual',   toBase: 3.6 },
};

interface FlowConversionParams {
    value: number;
    fromUnit: keyof typeof flowRateUnitDetails;
    toUnit: keyof typeof flowRateUnitDetails;
    temperatureC: number;
    altitude: number;
    humidity: number;
    gasType: keyof typeof molarMasses;
}

export function performFlowConversion({ value, fromUnit, toUnit, temperatureC, altitude, humidity, gasType }: FlowConversionParams): { result?: number, error?: string } {
  if (humidity < 0 || humidity > 100) {
    return { error: 'Humidity must be between 0 and 100.' };
  }

  const fromDetails = flowRateUnitDetails[fromUnit];
  const toDetails = flowRateUnitDetails[toUnit];
  
  const temperatureK = temperatureC + 273.15;
  const pressurePa = pressureAtAltitude(altitude);
  
  const pSat = saturationVaporPressure(temperatureC);
  const pVapor = (humidity / 100) * pSat;

  if (pVapor >= pressurePa) {
    return { error: 'Vapor pressure cannot exceed atmospheric pressure. Please check inputs.' };
  }
  
  // 1. Convert input value to a common base rate (sm³/h)
  let valueInSm3h: number;

  if (fromDetails.type === 'mass') {
    const density = standardDensities[gasType];
    if (!density) return { error: `Density data for ${gasType} not available.` };
    valueInSm3h = value / density;
  } else if (fromDetails.type === 'actual') {
    const valueInActualM3h = value * fromDetails.toBase;
    const pDry = pressurePa - pVapor;
    const correction = (pDry / P_STD_PA) * (TEMP_STD_K / temperatureK);
    valueInSm3h = valueInActualM3h * correction;
  } else {
    valueInSm3h = value * fromDetails.toBase;
  }
  
  // 2. Convert from base rate (sm³/h) to the target unit
  let finalValue: number;

  if (toDetails.type === 'mass') {
    const density = standardDensities[gasType];
    if (!density) return { error: `Density data for ${gasType} not available.` };
    finalValue = valueInSm3h * density;
  }
  else if (toDetails.type === 'actual') {
    const pDry = pressurePa - pVapor;
    const correction = (P_STD_PA / pDry) * (temperatureK / TEMP_STD_K);
    const targetValueInActualM3h = valueInSm3h * correction;
    finalValue = targetValueInActualM3h / toDetails.toBase;
  } else {
    finalValue = valueInSm3h / toDetails.toBase;
  }

  return { result: finalValue };
}

// --- Pressure Unit Converter Logic ---

const pressureConversionFactors = { // to Pascal
  pa: 1,
  kpa: 1000,
  MPa: 1000000,
  bar: 100000,
  mbar: 100,
  psi: 6894.76,
  atm: 101325,
  Torr: 133.322,
  inHg: 3386.39,
  inH2O: 249.089,
  'kgf/cm²': 98066.5,
};

export function performPressureConversion(value: number, fromUnit: keyof typeof pressureConversionFactors, toUnit: keyof typeof pressureConversionFactors): number {
    const valueInPa = value * pressureConversionFactors[fromUnit];
    return valueInPa / pressureConversionFactors[toUnit];
}


// --- Liquid to Gas Volume Converter Logic ---

const liquidToGasExpansion: { [key: string]: number } = { // liters liquid to sm³ gas
  nitrogen: 0.694,
  oxygen: 0.862,
  argon: 0.826,
  carbon_dioxide: 0.554,
  helium: 0.738,
};

const liquidDensities: { [key: string]: number } = { // kg/liter
  nitrogen: 0.808,
  oxygen: 1.141,
  argon: 1.395,
  carbon_dioxide: 1.032, // At -20°C
  helium: 0.125,
};

const volumeConversionFactors = { // from sm³
  sm3: 1,
  nm3: TEMP_STD_K / TEMP_NORM_K,
  liters: 1000,
  scf: 35.3147,
};

interface LiquidToGasParams {
    gasType: keyof typeof liquidDensities;
    inputType: 'volume' | 'mass';
    liquidInput: number;
    gasUnit: keyof typeof volumeConversionFactors;
}

export function performLiquidToGasConversion({ gasType, inputType, liquidInput, gasUnit }: LiquidToGasParams): { result?: number; error?: string } {
  if (!liquidDensities[gasType] || !liquidToGasExpansion[gasType]) {
    return { error: `Conversion data not available for ${gasType}` };
  }

  let liquidVolumeLiters = liquidInput;
  if (inputType === 'mass') {
    liquidVolumeLiters = liquidInput / liquidDensities[gasType];
  }

  const gasVolumeSm3 = liquidVolumeLiters * liquidToGasExpansion[gasType];

  let convertedGasVolume: number;
  if (gasUnit === 'nm3') {
    convertedGasVolume = gasVolumeSm3 * (TEMP_STD_K / TEMP_NORM_K);
  } else {
    convertedGasVolume = gasVolumeSm3 * volumeConversionFactors[gasUnit];
  }

  return { result: convertedGasVolume };
}