import React from 'react';
import { observer } from 'mobx-react-lite';

import { controller } from 'controllers/RootController';

import { langService } from 'services/LangService';

import { TextField } from 'components/common/inputs/TextField/TextField';
import { Button } from 'components/common/buttons/Button/Button';

import desktopBackground from './components/images/desk-bg.png';
import tabletBackground from './components/images/tab-background.png';
import mobileBackground from './components/images/mob-background.png';

import { ReactComponent as WarningIcon } from './components/images/warning-icon.svg';

import styles from './SubscribeForUpdates.module.scss';

export const SubscribeForUpdates: React.FC = observer(() => {

  const { walletId } = controller.currentUser;

  const { subscription } = controller;

  const {
    isEmailValid,
    setEmail,
    subscribe,
    email,
    emailHelpText,
    emailInputState,
    isLoading,
    isUserSubscribed
  } = subscription;


  const handleEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value);
  }

  const handleSubmit = (event: React.SyntheticEvent) => {
    event.preventDefault();
    subscribe();
  }

  return (
    <div className={styles.section}>
      <div className={styles.textBlock}>
        <div className={styles.title}>
          { langService.getTranslationByPath('preSale', 'MainPage', 'subscribeForUpdate', 'title') }
        </div>
        <div className={styles.description}>
          <span>
            { langService.getTranslationByPath('preSale', 'MainPage', 'subscribeForUpdate', 'description1') }&nbsp;
            { langService.getTranslationByPath('preSale', 'MainPage', 'subscribeForUpdate', 'description2') }
          </span>
        </div>
      </div>

      <div>
        <picture>
          <source srcSet={mobileBackground} media="(max-width: 767px)" />
          <source srcSet={tabletBackground} media="(max-width: 1279px)" />
          <img
            className={styles.backgroundImage}
            src={desktopBackground}
            alt="outline"
            loading={'lazy'}
          />
        </picture>
        <div className={styles.subscribeFormWrapper}>
          {
            isUserSubscribed && (
              <form onSubmit={handleSubmit} className={styles.emailInputState}>
                <TextField
                  helpText={emailHelpText}
                  inputLabel={{ name: 'E-MAIL'}}
                  theme="dark"
                  status={emailInputState}
                  placeholder={'example@gmail.com'}
                  classNames={[styles.textField]}
                  width={48}
                  value={email}
                  onInput={handleEmailChange}
                />
                <div className={styles.actions}>
                  <Button width={132} type={'submit'} disabled={!isEmailValid() || !walletId} isLoading={isLoading}>
                    { langService.getTranslationByPath('preSale', 'MainPage', 'subscribeForUpdate', 'subscribeButton') }
                  </Button>
                  {
                    !walletId && (
                      <div className={styles.warning}>
                        <WarningIcon />
                        <span>
                            { langService.getTranslationByPath('preSale', 'MainPage', 'subscribeForUpdate', 'warning') }
                          </span>
                      </div>
                    )
                  }
                </div>
              </form>
            )
          }

          {
            false && (
              <div className={styles.subscriptionSuccessful}>
                { langService.getTranslationByPath('preSale', 'MainPage', 'subscribeForUpdate', 'successful') }
              </div>
            )
          }
        </div>
      </div>

    </div>
  );
});
