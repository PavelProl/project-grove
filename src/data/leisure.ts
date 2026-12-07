import { leisurePhotos } from './leisurePhotos'

export interface LeisureActivity {
  id: string
  title: string
  description: readonly string[]
  photos: readonly { src: string; alt: string }[]
  url?: string
}

export const leisure: readonly LeisureActivity[] = [
  {
    id: 'sauna',
    title: 'Баня',
    description: [
      'В «Усадьбе Парной», нашем большом бревенчатом доме, есть баня на дровах с берёзовыми вениками.',
      'В доме «Лад» — арома-сауна с системой «Второе дыхание». В парной есть веники и травы.',
      'В обеих банях есть шапочки, халаты, простыни и тапочки. А после можно выпить чаю.',
    ],
    photos: leisurePhotos.sauna,
  },
  {
    id: 'fishing',
    title: 'Рыбалка',
    description: [
      'Возьмите удочку и проведите утро на озере Парное. На базе есть спуск для лодок, если захочется выйти на воду.',
    ],
    photos: leisurePhotos.fishing,
  },
  {
    id: 'sup',
    title: 'Сапы',
    description: [
      'По озеру Парное можно пройтись на сапе. Есть и доски с подсветкой для прогулки по воде в сумерках.',
    ],
    photos: leisurePhotos.sup,
  },
  {
    id: 'grill',
    title: 'Мангальные зоны',
    description: [
      'Для обеда или ужина на свежем воздухе есть мангалы, угли и розжиг. Берите продукты и готовьте то, что любите.',
    ],
    photos: leisurePhotos.grill,
  },
  {
    id: 'hot-tub',
    title: 'Подогреваемый чан',
    description: [
      'В чане под открытым небом подогревают воду. Можно погреться после прогулки и отдохнуть в тишине.',
    ],
    photos: leisurePhotos.hotTub,
  },
  {
    id: 'tubing',
    title: 'Тюбинг',
    description: [
      'Зимой у озера можно покататься на плюшках всей семьёй. Подходящее место и условия катания подскажут хозяева.',
    ],
    photos: leisurePhotos.tubing,
  },
  {
    id: 'amurlyk',
    title: 'Горнолыжный комплекс «Амурлык»',
    description: [
      'До «Амурлыка» можно дойти пешком от «Рощи». Это отдельный семейный горнолыжный комплекс с трассой для начинающих и более длинным спуском. Режим работы лучше уточнить у комплекса перед прогулкой.',
    ],
    photos: leisurePhotos.amurlyk,
    url: 'https://xn--80aucdur2d.xn--p1ai/',
  },
  {
    id: 'nature',
    title: 'Природо-терапия',
    description: [
      'Прогуляйтесь среди берёз, спуститесь к озеру или устройте паузу на берегу. Здесь приятно идти без спешки, слушать воду и смотреть, как меняется свет над озером.',
    ],
    photos: leisurePhotos.nature,
  },
]
