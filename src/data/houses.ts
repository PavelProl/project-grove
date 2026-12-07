import { largeGallery, mediumGallery, smallGallery } from './housePhotos'
import largeCover from '../assets/large-house/cover-concept-v2.jpg'
import mediumCover from '../assets/medium-house/cover-concept.jpg'
import smallCover from '../assets/small-house/cover-concept.jpg'

export interface HousePhoto {
  src: string
  alt: string
  width: number
  height: number
  opener?: 'facade' | 'interior'
}

export interface House {
  id: string
  name: string
  titleLines: readonly string[]
  category: string
  description: string
  area?: number
  cover: string
  coverPosition: number
  capacity: string
  gallery: readonly HousePhoto[]
}

export const houses: readonly House[] = [
  {
    id: 'large-log-house',
    name: 'Усадьба Парная',
    titleLines: ['Усадьба', 'Парная'],
    category: 'Бревенчатый дом · 164 м²',
    area: 164,
    description:
      'Просторный бревенчатый дом у озера Парное. Деревянные стены, большие окна и место, чтобы собраться за одним столом. Дом стоит отдельно, на участке 15 соток — для неспешных дней в кругу близких.',
    cover: largeCover,
    coverPosition: 57,
    capacity: 'До 10 гостей зимой, до 12 летом',
    gallery: largeGallery,
  },
  {
    id: 'medium-house',
    name: 'Лад',
    titleLines: ['Лад'],
    category: 'С собственной баней · 76 м²',
    area: 76,
    description:
      'Домик у озера с собственной баней. Свет из больших окон, тёплая деревянная отделка и вечера без спешки. Здесь легко оставить городские заботы за порогом и побыть вместе.',
    cover: mediumCover,
    coverPosition: 73,
    capacity: 'До 8 гостей',
    gallery: mediumGallery,
  },
  {
    id: 'small-house',
    name: 'Тишь и Гладь',
    titleLines: ['Тишь и', 'Гладь'],
    category: 'Два одинаковых дома',
    description:
      'Два одинаковых домика у озера для спокойного отдыха. Деревянный интерьер, большие окна и терраса, на которой хочется задержаться. Выберите даты, а мы подскажем, какой из домов свободен.',
    cover: smallCover,
    coverPosition: 57,
    capacity: 'До 5 гостей в каждом доме',
    gallery: smallGallery,
  },
]

export function findHouse(id: string | undefined): House | undefined {
  return houses.find((house) => house.id === id)
}
