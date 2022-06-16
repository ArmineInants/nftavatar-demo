import React, { useEffect } from 'react';
import { observer } from 'mobx-react-lite';

import Plug from 'components/common/Plug';

import { controller } from 'controllers/RootController';
import { web3Controller } from 'controllers/Web3Controller';

import graffitiDesktop from './images/graffiti.png';
import graffitiDesktop2x from './images/graffiti@2x.png';
import graffitiTablet from './images/graffiti_tablet.png';
import graffitiTablet2x from './images/graffiti_tablet@2x.png';
import graffitiMobile from './images/graffiti_mobile.png';
import graffitiMobile2x from './images/graffiti_mobile@2x.png';
import styles from './Graffiti.module.scss';

const Graffiti: React.FC<any> = observer(({ history }) => {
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
      title="graffiti is coming"
      illustrationClass={styles.illustration}
      onClick={goToMain}
      desktopImage={graffitiDesktop}
      desktopImage2x={graffitiDesktop2x}
      tabletImage={graffitiTablet}
      tabletImage2x={graffitiTablet2x}
      mobileImage={graffitiMobile}
      mobileImage2x={graffitiMobile2x}
    />
  );
});

export default Graffiti;
