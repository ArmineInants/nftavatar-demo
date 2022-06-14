import React, { useEffect } from 'react';
import { observer } from 'mobx-react-lite';

import Plug from 'components/common/Plug';

import { controller } from 'controllers/RootController';
import { web3Controller } from 'controllers/Web3Controller';

import comicsDesktop from './images/comics.jpg';
import comicsDesktop2x from './images/comics@2x.jpg';
import comicsTablet from './images/comics_tablet.jpg';
import comicsTablet2x from './images/comics_tablet@2x.jpg';
import comicsMobile from './images/comics_mobile.jpg';
import comicsMobilw2x from './images/comics_mobile@2x.jpg';

import styles from './Comics.module.scss';

const Comics: React.FC<any> = observer(({ history }) => {
  const { isRegistered } = controller.currentUser;
  const { isRightNetwork } = web3Controller;
  const shouldShowWrongNetworkBanner = !isRightNetwork && isRegistered();

  const goToMain = () => {
    history.push('/');
  };

  useEffect(() => {
    if (!shouldShowWrongNetworkBanner) {
      document.body.classList.add('page-without-scroll');
    }

    return () => {
      document.body.classList.remove('page-without-scroll');
    }
  }, [shouldShowWrongNetworkBanner]);

  return (
    <Plug
      title="comics is coming"
      desktopImage={comicsDesktop}
      desktopImage2x={comicsDesktop2x}
      tabletImage={comicsTablet}
      tabletImage2x={comicsTablet2x}
      mobileImage={comicsMobile}
      mobileImage2x={comicsMobilw2x}
      illustrationClass={styles.image}
      onClick={goToMain}
    />
  );
});

export default Comics;
