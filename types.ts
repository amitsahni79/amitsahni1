export enum GasType {
  Nitrogen = 'nitrogen',
  Oxygen = 'oxygen',
  Air = 'air',
  Argon = 'argon',
  CarbonDioxide = 'carbon_dioxide',
  Helium = 'helium',
}

export enum FlowUnit {
  // Volumetric (Standard/Normal)
  Sm3h = 'sm3/h',
  Nm3h = 'nm3/h',
  Scfm = 'scfm',
  
  // Volumetric (Actual)
  Cfm = 'cfm',
  M3h = 'm3/h',
  Lpm = 'l/min',
  M3s = 'm³/s',
  Cfs = 'cfs',
  Gpm = 'gpm', // US Gallons per minute
  Lps = 'l/s',

  // Mass
  KgH = 'kg/h',
}

export enum PressureUnit {
  Bar = 'bar',
  Mbar = 'mbar',
  Psi = 'psi',
  Pa = 'pa',
  Kpa = 'kpa',
  Mpa = 'MPa',
  Atm = 'atm',
  Torr = 'Torr',
  InHg = 'inHg', // Inches of Mercury
  InH2O = 'inH2O', // Inches of Water
  KgfCm2 = 'kgf/cm²', // Kilogram-force per square centimeter
}

export enum LiquidInputType {
    Volume = 'volume',
    Mass = 'mass',
}

export enum GasVolumeUnit {
    Sm3 = 'sm3',
    Nm3 = 'nm3',
    Liters = 'liters',
    Scf = 'scf',
}