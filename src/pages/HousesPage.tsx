import type { RefObject } from 'react'
import { houses } from '../data/houses'
import { RevealHeading } from '../components/RevealHeading'
import { HouseCard } from '../components/HouseCard'
import { LeisureSection } from '../components/LeisureSection'
import { ContactLinks } from '../components/ContactLinks'
import { mapEmbedUrl, mapUrl, routeUrl } from '../data/site'
import { Arrow } from '../components/Arrow'
import heroConcept from '../assets/large-house/cover-concept.jpg'
import styles from './HousesPage.module.css'

const sharedAmenities = [
  {
    label: 'Wi-Fi и ТВ',
    icon: 'M3 9a14 14 0 0 1 18 0 M6 12a9 9 0 0 1 12 0 M9 15a4.5 4.5 0 0 1 6 0 M12 18h.01',
  },
  {
    label: 'Мангальные зоны',
    icon: 'M4 11h16a8 8 0 0 1-16 0Z M9 18l-2 4m8-4 2 4 M8 8c-1.5-2 1.5-2 0-4m4 4c-1.5-2 1.5-2 0-4m4 4c-1.5-2 1.5-2 0-4',
  },
  {
    label: 'Панорамные домики с террасами',
    icon: 'M2 11 10 4l8 7 M4 10v10m12-10v10 M7 20v-8h6v8m-3-8v8 M16 15h6v5m-3-5v5 M2 20h20',
  },
  {
    label: 'Бесплатные сапы',
    icon: 'M5 14c1.5-4 6.5-6 12-5 1.7.3 2.6 1 2.6 2 0 2.7-4.6 5-10.6 5-2.6 0-4.4-.6-4-2Z M8 13 18 3m-1-1 2 2 M2 19c1.7 0 1.7 1 3.4 1s1.7-1 3.4-1 1.7 1 3.4 1 1.7-1 3.4-1 1.7 1 3.4 1 1.7-1 3.4-1',
  },
  {
    label: 'Бани и купели',
    icon: 'M3 13c0-1.7 4-3 9-3s9 1.3 9 3v5c0 1.7-4 3-9 3s-9-1.3-9-3v-5Zm0 0c0 1.7 4 3 9 3s9-1.3 9-3 M8 16v4m8-4v4 M8 8c-1.4-2 1.4-2 0-4m4 4c-1.4-2 1.4-2 0-4m4 4c-1.4-2 1.4-2 0-4',
  },
]

interface HousesPageProps {
  visualRef: RefObject<HTMLDivElement | null>
  activeHouseId?: string
  busy: boolean
}

export function HousesPage({ visualRef, activeHouseId, busy }: HousesPageProps) {
  return (
    <>
      <section className={styles.intro} aria-labelledby="intro-heading">
        <img
          className={styles.introImage}
          src={heroConcept}
          alt="Сгенерированная концепция бревенчатого дома в лесу у озера"
          width={1672}
          height={941}
          fetchPriority="high"
        />
        <p className={`eyebrow ${styles.location}`}>Роща · Красноярский край · Озеро Парное</p>
        <h1 id="intro-heading">
          Неспешные
          <br />
          <span>дни у озера.</span>
        </h1>
        <p className={styles.introDescription}>
          Домики у озера, где можно выдохнуть,
          <br />
          побыть с близкими и услышать тишину.
        </p>
        <ContactLinks reveal={false} />
        <div className={styles.introBottom}>
          <a className={styles.scrollLink} href="#houses" aria-label="Перейти к домам">
            <Arrow direction="down" />
            <span>Найти свой домик</span>
          </a>
          <p>
            Приезжайте за спокойствием.
            <br />
            Остальное подождёт.
          </p>
        </div>
        <p className={styles.concept}>Концепция · сгенерированное изображение</p>
      </section>
      <section className={styles.amenities} aria-labelledby="amenities-heading">
        <h2 id="amenities-heading">Для вашего отдыха</h2>
        <ul>
          {sharedAmenities.map(({ label, icon }) => (
            <li key={label}>
              <span className={styles.amenityIcon} aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.45"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d={icon} />
                </svg>
              </span>
              {label}
            </li>
          ))}
        </ul>
      </section>
      <section className={styles.place} aria-labelledby="place-heading">
        <p className="eyebrow" data-reveal>
          О месте
        </p>
        <div className={styles.placeBody}>
          <RevealHeading id="place-heading" lines={['Оставьте суету.', 'Побудьте здесь.']} />
          <div>
            <p data-reveal>
              «Роща» — домики у озера Парное в Красноярском крае. Для утра без будильника, долгих
              разговоров и отдыха на природе.
            </p>
            <p data-reveal>
              Большая усадьба, дом с собственной баней или один из двух маленьких домов — выберите
              пространство под свой отдых. Интерьеры и благоустройство продуманы хозяйкой — с
              заботой о спокойном отдыхе у озера.
            </p>
          </div>
        </div>
      </section>
      <section id="houses" className={styles.houses} aria-labelledby="houses-heading">
        <div className={styles.sectionHeading}>
          <h2 id="houses-heading">Выберите свой домик</h2>
          <span>Три типа домов</span>
        </div>
        {houses.map((house, index) => (
          <div key={house.id} className={styles.houseEntry}>
            <HouseCard
              house={house}
              visualRef={house.id === activeHouseId ? visualRef : undefined}
              busy={busy}
              hidden={busy && house.id === activeHouseId}
            />
            <p className={styles.caption}>
              <span>
                {String(index + 1).padStart(2, '0')} / {String(houses.length).padStart(2, '0')} —{' '}
                {house.name}
              </span>
              <span>
                Открыть и рассмотреть <Arrow />
              </span>
            </p>
          </div>
        ))}
      </section>
      <LeisureSection />
      <section id="location" className={styles.locationSection} aria-labelledby="location-heading">
        <div className={styles.locationInfo}>
          <p className="eyebrow" data-reveal>
            Как нас найти
          </p>
          <RevealHeading id="location-heading" lines={['Встретимся', 'у озера.']} />
          <p data-reveal>
            Красноярский край, Шарыповский муниципальный округ, Берендейка, квартал 63.
          </p>
          <p data-reveal>
            Перед поездкой свяжитесь с нами — подскажем дорогу и договоримся о встрече.
          </p>
          <a className="text-link" href={routeUrl} target="_blank" rel="noopener noreferrer">
            Построить маршрут ↗
          </a>
          <a className="text-link" href={mapUrl} target="_blank" rel="noopener noreferrer">
            Открыть «Рощу» на Яндекс Картах ↗
          </a>
        </div>
        <iframe
          className={styles.map}
          src={mapEmbedUrl}
          title="Роща — расположение домиков у озера Парное на Яндекс Картах"
          loading="lazy"
          allowFullScreen
        />
      </section>
      <section className={styles.invitation} aria-labelledby="contact-heading">
        <p className="eyebrow" data-reveal>
          Пора на природу
        </p>
        <RevealHeading id="contact-heading" lines={['Ваши тихие дни', 'начинаются со звонка.']} />
        <p data-reveal>Подскажем свободные даты и поможем выбрать домик у озера.</p>
        <ContactLinks />
      </section>
    </>
  )
}
