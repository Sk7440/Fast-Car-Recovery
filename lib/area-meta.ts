import type { AreaSlug } from './catalog';

/**
 * Second sentence of each area's meta description. The first sentence is
 * "Car recovery and towing in {Area}, Dubai." Totals are tested to 140–160 chars.
 */
export const AREA_META_HOOK: Record<AreaSlug, string> = {
  'bur-dubai': 'Flatbed and roadside help around Al Fahidi, the Creek side lanes and Khalid Bin Al Waleed Road.',
  'al-mankhool': 'Pickups from apartment car parks and busy side streets off Al Mankhool Road, a short walk from BurJuman.',
  deira: 'Flatbed and roadside help in Al Rigga, along Baniyas Road and close to the Al Maktoum and Garhoud bridges.',
  'downtown-dubai': 'Tower basements, valet handovers and the Boulevard loop, with the height limit checked first.',
  'business-bay': 'Tower basements, Marasi Drive and Al Khail Road (E44), with the car park height limit checked first.',
  'trade-centre': 'Exhibition hall car parks, service roads and Sheikh Zayed Road itself, including on busy event days.',
  'sheikh-zayed-road': 'Get behind the barrier, send your direction and last interchange, and we send a recovery truck.',
  'dubai-marina-jbr': 'Marina tower basements, JBR drop-off lanes and Al Sufouh Road, on weekdays and busy weekends alike.',
  jlt: 'Give us the cluster letter, tower and parking level so the recovery truck can be sent to the right entrance.',
  jumeirah: 'Villa driveways, beach-side streets and Al Wasl Road, usually with plenty of room for the recovery truck to load.',
  'al-barsha': 'Al Barsha 1, 2 and 3, the Mall of the Emirates car parks and the quiet residential villa streets behind them.',
  jvc: 'Send your district number, building name and a location pin, and we find you off Hessa Street or Al Khail Road.',
  'emirates-hills': 'Gate pass arranged with community security first, then careful loading from your villa driveway.',
  'dubai-hills': 'Villa clusters, apartment buildings and Dubai Hills Mall car parks, with gate access arranged for you.',
  mirdif: 'Villa streets, City Centre Mirdif car parks, and pickups on Algeria Road and Tripoli Street near the airport.',
  'al-mizhar': 'Villas across Al Mizhar 1 to 4 and along Al Khawaneej Road. Share a location pin and the driver finds you.',
  'dubai-festival-city': 'Festival City Mall car parks, hotel entrances, residential towers and the Garhoud Bridge approaches.',
  'al-jaddaf': 'Culture Village, the Creek waterfront and the new towers and hotels, even when access roads change.',
  'dubai-creek-harbour': 'Tower basements and Ras Al Khor Road pickups, with the car park height limit checked before we set off.',
  'nad-al-sheba': 'Villas in Nad Al Sheba 1 to 4 and Meydan building car parks, including busy race and event nights.',
  'dubai-silicon-oasis': 'Office and apartment car parks, villas and the E311, with safety first on the highway.',
};
