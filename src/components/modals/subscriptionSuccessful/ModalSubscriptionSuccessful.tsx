import React from 'react';
import { observer } from 'mobx-react-lite';
import { controller } from 'controllers/RootController';

import { Modal } from 'components/common/modal/Modal';
import { Button } from 'components/common/buttons/Button/Button';

import background from './components/background.png';
import mobileBackground from './components/mobile-background.png';

import styles from 'components/modals/subscriptionSuccessful/ModalSubscriptionSuccessful.module.scss';
import { langService } from 'services/LangService'

export const ModalSubscriptionSuccessful: React.FC = observer(() => {
  const { isSubscriptionModalOpened, closeSubscriptionModal } = controller.subscription;

  return (
    <Modal
      header={{ type: 'text', content: '' }}
      isSubmitEnabled={false}
      isOpened={isSubscriptionModalOpened}
      showSubmitButton={false}
      showCancelButton={false}
      onCancel={closeSubscriptionModal}
      isTransparentHeader={true}
      frameless
      showExitIcon={false}
    >
      <div className={styles.modal}>
        <picture>
          <source srcSet={mobileBackground} media="(max-width: 767px)" />
          <img src={background} alt={'Modal background'} />
        </picture>
        <div className={styles.content}>
          <div className={styles.title}>
            { langService.getTranslationByPath('subscriptionModal', 'title') }
          </div>
          <div className={styles.description}>
            { langService.getTranslationByPath('subscriptionModal', 'description') }
          </div>
          <div className={styles.actions}>
            <Button onClick={closeSubscriptionModal}>
              { langService.getTranslationByPath('subscriptionModal', 'doneButton') }
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
});
