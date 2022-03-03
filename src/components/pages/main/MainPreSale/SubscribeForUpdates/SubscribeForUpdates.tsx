import React from 'react';
import { observer } from 'mobx-react-lite';
import cx from 'classnames';

import { controller } from 'controllers/RootController';

import { langService } from 'services/LangService';

import { ESaleStageState } from 'controllers/presale/ReserveController';
import { TextField } from 'components/common/inputs/TextField/TextField';
import { Button } from 'components/common/buttons/Button/Button';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';

import desktopBackground from './components/images/desk-background.png';
import tabletBackground from './components/images/tab-background.png';
import mobileBackground from './components/images/mob-background.png';
import desktopAvatars from './components/images/desk-avatars.png';
import mobileAvatars from './components/images/mob-avatars.png';
import tabletAvatars from './components/images/tab-avatars.png';

import { ReactComponent as WarningIcon } from './components/images/warning-icon.svg';
import { UserState } from './components/UserState/UserState';

import { EWrapperStatus } from 'enum/wrapperStatus';

import styles from 'components/pages/main/MainPreSale/SubscribeForUpdates/SubscribeForUpdates.module.scss';

export const SubscribeForUpdates: React.FC = observer(() => {

  const { walletId } = controller.currentUser;

  const { subscription, reserveController } = controller.home;

  const { finalStageSteps } = reserveController;

  const {
    isEmailValid,
    setEmail,
    subscribe,
    email,
    emailInputError,
    isLoading,
    isUserSubscribed
  } = subscription;

  const status = finalStageSteps[0].state;

  if (status !== ESaleStageState.SoldOut) return <></>;

  const handleEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value);
  }

  const handleSubmit = (event: React.SyntheticEvent) => {
    event.preventDefault();
    subscribe();
  }

  return (
    <section className={styles.section}>
      <h1 className={cx('headline-semi-large-font')}>
        { langService.getTranslationByPath('preSale', 'MainPage', 'subscribeForUpdate', 'title') }
      </h1>
      <div className={styles.description}>
        { langService.getTranslationByPath('preSale', 'MainPage', 'subscribeForUpdate', 'description1') }
        <br />
        { langService.getTranslationByPath('preSale', 'MainPage', 'subscribeForUpdate', 'description2') }
      </div>
      <ConstrainedBox>
        <div className={styles.subscribe}>
          <picture className={styles.backgroundImage}>
            <source srcSet={mobileBackground} media="(max-width: 767px)" />
            <source srcSet={tabletBackground} media="(max-width: 1279px)" />
            <img
              src={desktopBackground}
              alt="outline"
              loading={'lazy'}
            />
          </picture>

          <picture className={styles.avatarsImage}>
            <source srcSet={mobileAvatars} media="(max-width: 767px)" />
            <source srcSet={tabletAvatars} media="(max-width: 1279px)" />
            <img
              src={desktopAvatars}
              alt="avatars"
              loading={'lazy'}
            />
          </picture>
          <div className={styles.subscribeFormWrapper}>
            <UserState />

            {
              !isUserSubscribed && (
                <form onSubmit={handleSubmit} className={emailInputError ? styles.error : ''}>
                  <TextField
                    helpText={emailInputError || ''}
                    inputLabel={{ name: 'E-MAIL'}}
                    theme="dark"
                    status={emailInputError ? EWrapperStatus.Error : EWrapperStatus.Default}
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
              isUserSubscribed && (
                <div className={styles.subscriptionSuccessful}>
                  { langService.getTranslationByPath('preSale', 'MainPage', 'subscribeForUpdate', 'successful') }
                </div>
              )
            }
          </div>
        </div>
      </ConstrainedBox>
    </section>
  );
});
