import { langService } from 'services/LangService'

import avatar from './components/avatar.png'
import mobileAvatar from './components/mobile-avatar.png'

import styles from './MaintenanceBanner.module.scss'

export const MaintenanceBanner = () => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.banner}>
        <picture>
          <source srcSet={mobileAvatar} media="(max-width: 767px)" />
          <img src={avatar} alt={'avatar'} />
        </picture>
        <div className={styles.content}>
          <div className={styles.title}>
            { langService.getTranslationByPath('maintenance', 'title') }
          </div>
          <div className={styles.description}>
            The magical hands of the Novatar team are working to ensure the website will be glossier than ever. We’ll be back soon.
          </div>
        </div>
      </div>
    </div>
  )
};
