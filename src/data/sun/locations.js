// Approximate city-center coordinates; no device geolocation is requested.
import { LOCATIONS } from '../moon/locations.js';

export const SUN_LOCATIONS = [
  ...LOCATIONS,
  { id:'barishal', en:'Barishal', bn:'বরিশাল', latitude:22.7, longitude:90.36667,
    source:'https://assets.publishing.service.gov.uk/media/650462386771b90014fdab66/Bangladesh_Toponymic_Factfile_July_2023_update2.pdf' },
  { id:'rangpur', en:'Rangpur', bn:'রংপুর', latitude:25.74664, longitude:89.25166,
    source:'https://www.geonames.org/1185188/rangpur.html' },
  { id:'mymensingh', en:'Mymensingh', bn:'ময়মনসিংহ', latitude:24.75636, longitude:90.40646,
    source:'https://www.geonames.org/1185162/mymensingh.html' }
];
