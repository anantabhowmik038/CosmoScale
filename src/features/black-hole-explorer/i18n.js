import { lang } from '../../i18n/index.js';

const strings = {
  en: {
    nav:'Black holes', title:'Black Hole Explorer',
    intro:'Compare observed supermassive black holes and discover how mass changes the size of an event horizon.',
    photoNote:'Real EHT radio observations reconstructed into colour images. The bright ring and dark shadow are not the event horizon itself. Images have different fields of view and are not to scale.',
    mass:'Estimated mass', distance:'Distance from Earth', horizon:'Model horizon diameter', released:'Image released',
    photoCredit:'Image credit', source:'Research source', original:'Original image', license:'CC BY 4.0',
    compare:'Compare black holes', first:'First black hole', second:'Second black hole', swap:'Swap', ratio:'Model diameter ratio',
    linear:'Linear diameter scale. Very small bars may appear as a thin line or be invisible. For non-rotating black holes, horizon diameter is proportional to mass.',
    lab:'Event Horizon Lab', labIntro:'Change the mass to see the size of a theoretical, non-rotating black hole.',
    massInput:'Mass (solar masses)', slider:'Mass slider (logarithmic)', one:'1 solar mass', ten:'10 solar masses',
    value:'Selected mass', radius:'Horizon radius', diameter:'Horizon diameter', au:'Diameter in AU', reference:'Compare diameter with',
    earth:'Earth', sun:'Sun', earthOrbit:'Earth’s orbit (2 AU across)', model:'Model black hole',
    invalid:'Enter a number from 1 to 100 billion solar masses.',
    note:'Schwarzschild model: a non-rotating, uncharged black hole. Real black holes can spin, so these are reference sizes, not measured horizon diameters. The mass range is the calculator’s range, not a physical limit.',
    linearLab:'Both bars use the same linear diameter scale. Extremely small bars may be invisible.',
    concepts:'Understanding black holes',
    eventTitle:'Event horizon', eventText:'The boundary beyond which no signal, including light, can reach a distant observer. It is not a solid surface.',
    diskTitle:'Accretion disk', diskText:'Hot orbiting gas can radiate intensely before crossing the horizon. Not every black hole has a bright disk.',
    shadowTitle:'Shadow and bright ring', shadowText:'Gravity bends light and captures some of it, creating a shadow larger than the horizon; surrounding emissions can form a bright ring.',
    typesTitle:'How they form', typesText:'The cores of some massive stars collapse to form stellar-mass black holes. Black holes may grow by accretion and mergers; the origins of supermassive black holes are still studied.',
    anatomy:'NASA · Black hole anatomy', types:'NASA · Black hole types', constants:'IAU · Nominal solar GM'
  },
  bn: {
    nav:'ব্ল্যাক হোল', title:'ব্ল্যাক হোল পরিচিতি',
    intro:'পর্যবেক্ষিত অতিভারী ব্ল্যাক হোলের তুলনা করুন এবং ভরের সঙ্গে ঘটনা দিগন্তের আকার কীভাবে বদলায় তা জানুন।',
    photoNote:'ইএইচটির বাস্তব রেডিও পর্যবেক্ষণ থেকে পুনর্গঠিত রঙিন চিত্র। উজ্জ্বল বলয় ও অন্ধকার ছায়া ঘটনা দিগন্ত নিজে নয়। ছবিগুলোর দৃশ্যক্ষেত্র ভিন্ন এবং একই স্কেলে নয়।',
    mass:'আনুমানিক ভর', distance:'পৃথিবী থেকে দূরত্ব', horizon:'মডেলে দিগন্তের ব্যাস', released:'চিত্র প্রকাশ',
    photoCredit:'চিত্রের কৃতিত্ব', source:'গবেষণার উৎস', original:'মূল চিত্র', license:'CC BY 4.0',
    compare:'ব্ল্যাক হোল তুলনা', first:'প্রথম ব্ল্যাক হোল', second:'দ্বিতীয় ব্ল্যাক হোল', swap:'অদলবদল', ratio:'মডেলের ব্যাসের অনুপাত',
    linear:'দণ্ডগুলো একই রৈখিক ব্যাসের স্কেলে। অতি ছোট দণ্ড সরু রেখার মতো বা অদৃশ্য হতে পারে। ঘূর্ণনহীন ব্ল্যাক হোলের ঘটনা দিগন্তের ব্যাস ভরের সমানুপাতিক।',
    lab:'ঘটনা দিগন্ত ল্যাব', labIntro:'তাত্ত্বিক ঘূর্ণনহীন ব্ল্যাক হোলের আকার দেখতে ভর পরিবর্তন করুন।',
    massInput:'ভর (সৌর ভরে)', slider:'ভরের স্লাইডার (লগারিদমিক)', one:'১ সৌর ভর', ten:'১০ সৌর ভর',
    value:'নির্বাচিত ভর', radius:'দিগন্তের ব্যাসার্ধ', diameter:'দিগন্তের ব্যাস', au:'AU-তে ব্যাস', reference:'যার সঙ্গে ব্যাস তুলনা করবেন',
    earth:'পৃথিবী', sun:'সূর্য', earthOrbit:'পৃথিবীর কক্ষপথ (ব্যাস ২ AU)', model:'মডেল ব্ল্যাক হোল',
    invalid:'১ থেকে ১০,০০০ কোটি সৌর ভরের মধ্যে সংখ্যা দিন।',
    note:'শোয়ার্জশিল্ড মডেল: ঘূর্ণন ও বৈদ্যুতিক আধানহীন ব্ল্যাক হোল। বাস্তব ব্ল্যাক হোল ঘুরতে পারে, তাই এগুলো মানদণ্ডভিত্তিক আনুমানিক আকার; সরাসরি মাপা দিগন্তের ব্যাস নয়। ভরের সীমা শুধু এই ক্যালকুলেটরের সীমা, প্রকৃতির সীমা নয়।',
    linearLab:'দুটি দণ্ড একই রৈখিক ব্যাসের স্কেলে। অতি ছোট দণ্ড অদৃশ্য হতে পারে।',
    concepts:'ব্ল্যাক হোলকে বুঝি',
    eventTitle:'ঘটনা দিগন্ত', eventText:'যে সীমানা পেরিয়ে কোনো সংকেত, এমনকি আলোও, দূরের পর্যবেক্ষকের কাছে পৌঁছাতে পারে না। এটি কঠিন পৃষ্ঠ নয়।',
    diskTitle:'পদার্থ সঞ্চয়ের চাকতি', diskText:'ঘুরতে থাকা উত্তপ্ত গ্যাস দিগন্ত পেরোনোর আগে প্রচুর বিকিরণ করতে পারে। সব ব্ল্যাক হোলের উজ্জ্বল চাকতি থাকে না।',
    shadowTitle:'ছায়া ও উজ্জ্বল বলয়', shadowText:'মহাকর্ষ আলোর পথ বাঁকায় এবং কিছু আলো আটকে যায়। ফলে দিগন্তের চেয়ে বড় ছায়া তৈরি হয়; চারপাশের বিকিরণ উজ্জ্বল বলয় গঠন করতে পারে।',
    typesTitle:'কীভাবে তৈরি হয়', typesText:'কিছু অতিভারী নক্ষত্রের কেন্দ্র ধসে নাক্ষত্রিক ভরের ব্ল্যাক হোল তৈরি হয়। পদার্থ সঞ্চয় ও একীভবনে ভর বাড়তে পারে; অতিভারী ব্ল্যাক হোলের উৎপত্তি নিয়ে গবেষণা চলছে।',
    anatomy:'নাসা · ব্ল্যাক হোলের গঠন', types:'নাসা · ব্ল্যাক হোলের ধরন', constants:'IAU · সৌর GM মান'
  }
};
export const bhText = key => strings[lang==='bn'?'bn':'en'][key];
export const BH_TRANSLATIONS = Object.freeze(strings);
