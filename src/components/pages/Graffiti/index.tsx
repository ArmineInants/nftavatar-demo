import React from 'react';

import Plug from 'components/common/Plug';

import graffitiDesktop from './images/graffiti.png';
import graffitiDesktop2x from './images/graffiti@2x.png';
import graffitiTablet from './images/graffiti_tablet.png';
import graffitiTablet2x from './images/graffiti_tablet@2x.png';
import graffitiMobile from './images/graffiti_mobile.png';
import graffitiMobile2x from './images/graffiti_mobile@2x.png';
import styles from './Graffiti.module.scss';

const Graffiti: React.FC<any> = ({ history }) => {
  const goToMain = () => {
    history.push('/');
  };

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
};

export default Graffiti;
