import { workDirections } from './work-directions';

export interface Service {
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  description: string;
  suitableFor: string[];
  format: string;
  duration: string;
  price: string;
  image: string;
  imageAlt: string;
  status: 'editorial';
}

export const services: Service[] = [
  {
    slug: 'individual-reading-diagnostics',
    title: workDirections[0].title,
    eyebrow: 'Индивидуальная работа',
    summary: 'Страница индивидуального расклада и диагностики готовится к наполнению.',
    description: 'Содержание расклада, формат диагностики и условия заказа будут добавлены после подтверждения автором.',
    suitableFor: ['Запросы и границы работы будут описаны после согласования', 'Формат не заменяет медицинскую или психотерапевтическую помощь'],
    format: 'Уточняется',
    duration: 'Уточняется',
    price: 'Будет объявлена после утверждения программы',
    image: workDirections[0].image,
    imageAlt: workDirections[0].imageAlt,
    status: 'editorial',
  },
];
