import React from 'react';

import Plug from 'components/common/Plug';

import comicsDesktop from './images/comics.jpg';
import comicsDesktop2x from './images/comics@2x.jpg';
import comicsTablet from './images/comics_tablet.jpg';
import comicsTablet2x from './images/comics_tablet@2x.jpg';
import comicsMobile from './images/comics_mobile.jpg';
import comicsMobilw2x from './images/comics_mobile@2x.jpg';

import styles from './Comics.module.scss';

const Comics: React.FC<any> = ({ history }) => {
  const goToMain = () => {
    history.push('/');
  };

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
};

export default Comics;
