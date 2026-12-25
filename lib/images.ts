import type { StaticImageData } from 'next/image';
import bmwX5 from '@/public/images/jobs/bmw-x5-suv-flatbed-dubai.jpg';
import camaroResidential from '@/public/images/jobs/camaro-loaded-flatbed-residential-dubai.jpg';
import camaroLow from '@/public/images/jobs/camaro-low-car-flatbed-dubai.jpg';
import flatbedRecoveryTruckPickup from '@/public/images/jobs/flatbed-recovery-truck-pickup.jpeg';
import gmcSierra from '@/public/images/jobs/gmc-sierra-pickup-flatbed-dubai.jpg';
import isuzuTruck from '@/public/images/jobs/isuzu-flatbed-recovery-truck-dubai.jpg';
import jetourT2 from '@/public/images/jobs/jetour-t2-suv-flatbed-dubai.jpg';
import gClass from '@/public/images/jobs/mercedes-g-class-accident-recovery-dubai.jpg';
import rangeRoverDay from '@/public/images/jobs/range-rover-flatbed-towing-dubai.jpg';
import rangeRoverNight from '@/public/images/jobs/range-rover-on-flatbed-night-dubai.jpg';
import stockBattery from '@/public/images/stock/stock-battery-jump-start.jpg';
import stockLockout from '@/public/images/stock/stock-car-lockout.jpg';
import stockSkyline from '@/public/images/stock/stock-dubai-skyline-night.jpg';
import stockTyre from '@/public/images/stock/stock-flat-tyre.jpg';
import stockSzr from '@/public/images/stock/stock-sheikh-zayed-road-interchange.jpg';

/**
 * Every photo on the site. Static imports give width, height and a blur
 * placeholder at build time. `stock: true` photos are licensed stock that the
 * client should replace; they never appear in "Our truck. Our jobs."
 */
export interface SitePhoto {
  src: StaticImageData;
  alt: string;
  /** Job-sheet caption, mono, uppercase. Never names a place it wasn't taken. */
  caption: string;
  stock: boolean;
  /** Public path, for OG images and JSON-LD. */
  path: string;
}

export const PHOTOS = {
  rangeRoverNight: {
    src: rangeRoverNight,
    alt: 'Range Rover secured on our recovery truck at night in Dubai',
    caption: 'REAL JOB · RANGE ROVER · 02:40',
    stock: false,
    path: '/images/jobs/range-rover-on-flatbed-night-dubai.jpg',
  },
  isuzuTruck: {
    src: isuzuTruck,
    alt: 'Our white Isuzu recovery truck with a GMC Sierra loaded on the yellow deck',
    caption: 'OUR ISUZU FLATBED · GMC SIERRA ON BOARD',
    stock: false,
    path: '/images/jobs/isuzu-flatbed-recovery-truck-dubai.jpg',
  },
  flatbedRecoveryTruckPickup: {
    src: flatbedRecoveryTruckPickup,
    alt: 'White recovery truck carrying a white pickup on a palm-lined road',
    caption: 'FLATBED RECOVERY · PICKUP ON BOARD',
    stock: false,
    path: '/images/jobs/flatbed-recovery-truck-pickup.jpeg',
  },
  rangeRoverDay: {
    src: rangeRoverDay,
    alt: 'Range Rover secured on our white recovery truck on a Dubai street',
    caption: 'REAL JOB · RANGE ROVER · FLATBED TRANSFER',
    stock: false,
    path: '/images/jobs/range-rover-flatbed-towing-dubai.jpg',
  },
  gClass: {
    src: gClass,
    alt: 'Accident-damaged Mercedes G-Class secured on our recovery truck',
    caption: 'REAL JOB · G-CLASS · ACCIDENT RECOVERY',
    stock: false,
    path: '/images/jobs/mercedes-g-class-accident-recovery-dubai.jpg',
  },
  camaroResidential: {
    src: camaroResidential,
    alt: 'Yellow Chevrolet Camaro loaded on our recovery truck outside a residential tower',
    caption: 'REAL JOB · CAMARO · TOWER PICKUP',
    stock: false,
    path: '/images/jobs/camaro-loaded-flatbed-residential-dubai.jpg',
  },
  camaroLow: {
    src: camaroLow,
    alt: 'Low Chevrolet Camaro strapped down on our deck, seen from behind',
    caption: 'REAL JOB · CAMARO · LOW CAR',
    stock: false,
    path: '/images/jobs/camaro-low-car-flatbed-dubai.jpg',
  },
  gmcSierra: {
    src: gmcSierra,
    alt: 'GMC Sierra pickup on our recovery truck beside palm trees',
    caption: 'REAL JOB · GMC SIERRA · PICKUP',
    stock: false,
    path: '/images/jobs/gmc-sierra-pickup-flatbed-dubai.jpg',
  },
  bmwX5: {
    src: bmwX5,
    alt: 'White BMW X5 secured on our recovery truck',
    caption: 'REAL JOB · BMW X5 · SUV',
    stock: false,
    path: '/images/jobs/bmw-x5-suv-flatbed-dubai.jpg',
  },
  jetourT2: {
    src: jetourT2,
    alt: 'Rear of our recovery truck with hazard chevrons and a Jetour T2 SUV loaded',
    caption: 'REAL JOB · JETOUR T2 · SUV',
    stock: false,
    path: '/images/jobs/jetour-t2-suv-flatbed-dubai.jpg',
  },
  stockBattery: {
    src: stockBattery,
    alt: 'Jump leads clamped to a car battery',
    caption: 'BATTERY JUMP START',
    stock: true,
    path: '/images/stock/stock-battery-jump-start.jpg',
  },
  stockTyre: {
    src: stockTyre,
    alt: 'Flat tyre on a parked car',
    caption: 'FLAT TYRE HELP',
    stock: true,
    path: '/images/stock/stock-flat-tyre.jpg',
  },
  stockLockout: {
    src: stockLockout,
    alt: 'Car key held beside a locked car door',
    caption: 'CAR LOCKOUT',
    stock: true,
    path: '/images/stock/stock-car-lockout.jpg',
  },
  stockSzr: {
    src: stockSzr,
    alt: 'Sheikh Zayed Road interchange seen from above',
    caption: 'SHEIKH ZAYED ROAD',
    stock: true,
    path: '/images/stock/stock-sheikh-zayed-road-interchange.jpg',
  },
  stockSkyline: {
    src: stockSkyline,
    alt: 'Dubai skyline at night',
    caption: 'DUBAI AT NIGHT',
    stock: true,
    path: '/images/stock/stock-dubai-skyline-night.jpg',
  },
} as const satisfies Record<string, SitePhoto>;

export type PhotoKey = keyof typeof PHOTOS;
