// Defined SI/IAU values: c in vacuum, astronomical unit and Julian year.
export const LIGHT_KM_S = 299792.458;
export const AU_KM = 149597870.7;
export const YEAR_SECONDS = 365.25 * 86400;
export const LY_KM = LIGHT_KM_S * YEAR_SECONDS;
export const PC_KM = AU_KM * 648000 / Math.PI;
export const UNITS = [
  {id:'km',symbol:'km',km:1,en:'Kilometre',bn:'কিলোমিটার'},
  {id:'ls',symbol:'ls',km:LIGHT_KM_S,en:'Light-second',bn:'আলোক সেকেন্ড'},
  {id:'lm',symbol:'lm',km:LIGHT_KM_S*60,en:'Light-minute',bn:'আলোক মিনিট'},
  {id:'lh',symbol:'lh',km:LIGHT_KM_S*3600,en:'Light-hour',bn:'আলোক ঘণ্টা'},
  {id:'ld',symbol:'ld',km:LIGHT_KM_S*86400,en:'Light-day',bn:'আলোক দিন'},
  {id:'au',symbol:'AU',km:AU_KM,en:'Astronomical unit',bn:'জ্যোতির্বৈজ্ঞানিক একক'},
  {id:'ly',symbol:'ly',km:LY_KM,en:'Light-year',bn:'আলোকবর্ষ'},
  {id:'pc',symbol:'pc',km:PC_KM,en:'Parsec',bn:'পারসেক'},
  {id:'kpc',symbol:'kpc',km:PC_KM*1000,en:'Kiloparsec',bn:'কিলোপারসেক'},
  {id:'mpc',symbol:'Mpc',km:PC_KM*1e6,en:'Megaparsec',bn:'মেগাপারসেক'},
  {id:'gpc',symbol:'Gpc',km:PC_KM*1e9,en:'Gigaparsec',bn:'গিগাপারসেক'}
];
export const unitById=id=>UNITS.find(u=>u.id===id);
export const UNIT_SOURCES=[
  {label:'NIST · c',url:'https://physics.nist.gov/cuu/Constants/Value/c.html'},
  {label:'NASA · AU',url:'https://science.nasa.gov/universe/glossary-3/a-g/'},
  {label:'NASA · Light-year',url:'https://science.nasa.gov/exoplanets/what-is-a-light-year/'},
  {label:'NASA · Parsec',url:'https://science.nasa.gov/universe/glossary/'}
];
