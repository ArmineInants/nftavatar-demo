import React from 'react';
import { observer } from 'mobx-react-lite';
import cx from 'classnames';

import { controller } from 'controllers/RootController';

import { ESaleStageState } from 'controllers/presale/ReserveController';
import { TextField } from 'components/common/inputs/TextField/TextField';
import { Button } from 'components/common/buttons/Button/Button';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';

import desktopBackground from './components/desk-background.png';
import tabletBackground from './components/tab-background.png';
import mobileBackground from './components/mob-background.png';
import desktopAvatars from './components/desk-avatars.png';
import mobileAvatars from './components/mob-avatars.png';
import tabletAvatars from './components/tab-avatars.png';

import { EWrapperStatus } from 'enum/wrapperStatus';

import styles from 'components/pages/main/MainPreSale/SubscribeForUpdates/SubscribeForUpdates.module.scss';

export const SubscribeForUpdates: React.FC = observer(() => {

  const { subscription, reserveController } = controller.home;

  const { finalStageSteps } = reserveController;
  const {
    isEmailValid,
    setEmail,
    subscribe,
    email,
    emailInputError,
    isLoading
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
        SUBSCRIBE FOR UPDATES
      </h1>
      <div className={styles.description}>
        Join our subscribers list to get the latest news, updates<br/>and reminders about important events.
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
              <Button width={132} type={'submit'} disabled={!isEmailValid()} isLoading={isLoading}>
                Subscribe
              </Button>
            </form>
          </div>
        </div>
      </ConstrainedBox>
    </section>
  );
});
