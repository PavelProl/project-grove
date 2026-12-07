import { useState } from 'react'
import { leisure, type LeisureActivity } from '../data/leisure'
import { Arrow } from './Arrow'
import styles from './LeisureSection.module.css'

function LeisurePhotos({ activity }: { activity: LeisureActivity }) {
  const [index, setIndex] = useState(0)
  const photo = activity.photos[index]

  function move(step: number) {
    setIndex((current) => (current + step + activity.photos.length) % activity.photos.length)
  }

  return (
    <div className={styles.photos} role="group" aria-label={`Фотографии: ${activity.title}`}>
      <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
      {activity.photos.length > 1 && (
        <>
          <button
            type="button"
            className={`round-button ${styles.previous}`}
            onClick={() => move(-1)}
            aria-label="Предыдущее фото"
          >
            <Arrow direction="left" />
          </button>
          <button
            type="button"
            className={`round-button ${styles.next}`}
            onClick={() => move(1)}
            aria-label="Следующее фото"
          >
            <Arrow direction="right" />
          </button>
          <span className={styles.count} aria-live="polite" aria-atomic="true">
            {index + 1} / {activity.photos.length}
          </span>
        </>
      )}
    </div>
  )
}

export function LeisureSection() {
  return (
    <section id="leisure" className={styles.leisure} aria-labelledby="leisure-heading">
      <h2 id="leisure-heading">Чем заняться</h2>
      {leisure.map((activity) => (
        <article
          className={styles.activity}
          key={activity.id}
          aria-labelledby={`leisure-${activity.id}`}
        >
          <div className={styles.copy}>
            <h3 id={`leisure-${activity.id}`}>{activity.title}</h3>
            {activity.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {activity.url && (
              <a className="text-link" href={activity.url} target="_blank" rel="noreferrer">
                Сайт «Амурлыка» ↗
              </a>
            )}
          </div>
          <LeisurePhotos activity={activity} />
        </article>
      ))}
    </section>
  )
}
