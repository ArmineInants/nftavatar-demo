import React from 'react';
import { observer } from 'mobx-react-lite';
import { controller } from 'controllers/RootController';

import { Modal } from 'components/common/modal/Modal';
import { Button } from 'components/common/buttons/Button/Button';

import background from './components/background.png';
import mobileBackground from './components/mobile-background.png';

import styles from 'components/modals/subscriptionSuccessful/ModalSubscriptionSuccessful.module.scss';

export const ModalSubscriptionSuccessful: React.FC = observer(() => {
  const { isSubscriptionModalOpened, closeSubscriptionModal } = controller.home;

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
            Subscription successful!
          </div>
          <div className={styles.description}>
            We will send you useful information about the project’s development and upcoming events. Stay tuned!
          </div>
          <div className={styles.actions}>
            <Button onClick={closeSubscriptionModal}>
              DONE
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
});
