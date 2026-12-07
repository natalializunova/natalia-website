import individualReadingImage from '../assets/images/home/services/individual-practice-v1.jpg';
import lunarCalendarImage from '../assets/images/home/shop/lunar-calendar-v1.jpg';
import ritualCandlesImage from '../assets/images/home/shop/ritual-candles-v1.jpg';
import ritualKitImage from '../assets/images/home/shop/ritual-kit-v1.jpg';

export interface WorkDirection {
  id: 'individual-reading' | 'calendars-2028' | 'program-candles' | 'cleansing-sets';
  title: string;
  href: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
}

export const workDirections: WorkDirection[] = [
  {
    id: 'individual-reading',
    title: 'Заказать индивидуальный расклад и диагностику',
    href: '/services/individual-reading-diagnostics/',
    image: individualReadingImage.src,
    imageAlt: 'Карты и пространство для индивидуального расклада и диагностики',
    imagePosition: 'center 42%',
  },
  {
    id: 'calendars-2028',
    title: 'Календари 2028',
    href: '/shop/calendars/',
    image: lunarCalendarImage.src,
    imageAlt: 'Авторский календарь с лунными циклами',
    imagePosition: 'center 48%',
  },
  {
    id: 'program-candles',
    title: 'Программные свечи ручной работы',
    href: '/shop/program-candles/',
    image: ritualCandlesImage.src,
    imageAlt: 'Программные свечи ручной работы с травами и растениями',
    imagePosition: 'center 48%',
  },
  {
    id: 'cleansing-sets',
    title: 'Травяные сборы, соль и наборы для очищения пространства',
    href: '/shop/ritual-sets/',
    image: ritualKitImage.src,
    imageAlt: 'Травяные сборы, соль и наборы для очищения пространства',
    imagePosition: 'center 52%',
  },
];
