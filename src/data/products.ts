import ritualCandlesImage from '../assets/images/home/shop/ritual-candles-v1.jpg';
import lunarCalendarImage from '../assets/images/home/shop/lunar-calendar-v1.jpg';
import ritualKitImage from '../assets/images/home/shop/ritual-kit-v1.jpg';
import artifactsImage from '../assets/images/home/shop/artifacts-v1.jpg';
import { workDirections } from './work-directions';

export interface Product {
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  price: string;
  availability: string;
  variants: string;
  delivery: string;
  image: string;
  imageAlt: string;
}

export const products: Product[] = [
  { slug: 'program-candles', title: workDirections[2].title, category: 'Свечи', summary: 'Раздел для будущих авторских свечей ручной работы.', description: 'Состав, назначение и правила безопасного использования будут добавлены после утверждения ассортимента.', price: 'Не указана', availability: 'Каталог готовится', variants: 'Будут добавлены', delivery: 'Условия будут опубликованы до начала продаж', image: ritualCandlesImage.src, imageAlt: workDirections[2].imageAlt },
  { slug: 'calendars', title: workDirections[1].title, category: 'Печатные материалы', summary: 'Место для авторских календарей 2028 года.', description: 'Форматы, содержание и тираж будут добавлены после подготовки продукта.', price: 'Не указана', availability: 'Каталог готовится', variants: 'Будут добавлены', delivery: 'Условия будут опубликованы до начала продаж', image: lunarCalendarImage.src, imageAlt: workDirections[1].imageAlt },
  { slug: 'ritual-sets', title: workDirections[3].title, category: 'Наборы', summary: 'Раздел для будущих травяных сборов, соли и наборов для очищения пространства.', description: 'Карточка не является офертой. Точный состав и рекомендации появятся после подтверждения ассортимента.', price: 'Не указана', availability: 'Каталог готовится', variants: 'Будут добавлены', delivery: 'Условия будут опубликованы до начала продаж', image: ritualKitImage.src, imageAlt: workDirections[3].imageAlt },
  { slug: 'other-artifacts', title: 'Другие артефакты', category: 'Артефакты', summary: 'Открытая категория для новых предметов.', description: 'Здесь можно будет размещать новые категории без изменения структуры сайта.', price: 'Не указана', availability: 'Каталог готовится', variants: 'Будут добавлены', delivery: 'Условия будут опубликованы до начала продаж', image: artifactsImage.src, imageAlt: 'Амулет, кристаллы, чёрное зеркало и ритуальные инструменты' },
];
