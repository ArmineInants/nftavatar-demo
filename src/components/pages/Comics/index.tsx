import React, { useRef, useState } from 'react';
import { observer } from 'mobx-react-lite';

import Image from 'components/common/Image';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { comicsVideoPath } from 'constants/static';

import videoPoster from './images/video-poster.jpg';

// import firstPageDesktop from './images/comics-1.jpg';
// import firstPageDesktop2x from './images/comics-1@2x.jpg';
import firstPageDesktopWebp from './images/comics-1.webp';
import firstPageDesktop2xWebp from './images/comics-1@2x.webp';
import firstPageMobile from './images/comics-1_mobile.jpg';
import firstPageMobile2x from './images/comics-1_mobile@2x.jpg';
import firstPageMobileWebp from './images/comics-1_mobile.webp';
import firstPageMobile2xWebp from './images/comics-1_mobile@2x.webp';

// import secondPageDesktop from './images/comics-2.jpg';
// import secondPageDesktop2x from './images/comics-2@2x.jpg';
import secondPageDesktopWebp from './images/comics-2.webp';
import secondPageDesktop2xWebp from './images/comics-2@2x.webp';
import secondPageMobile from './images/comics-2_mobile.jpg';
import secondPageMobile2x from './images/comics-2_mobile@2x.jpg';
import secondPageMobileWebp from './images/comics-2_mobile.webp';
import secondPageMobile2xWebp from './images/comics-2_mobile@2x.webp';

import { ReactComponent as PlayIcon } from './components/play.svg';

import styles from './Comics.module.scss';

const Comics: React.FC = observer(() => {
  const [isPlay, setIsPlay] = useState(false);
  const [isPlayed, setIsPlayed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlayVideo = () => {
    if (videoRef.current) {
      setIsPlayed(true);

      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlay(true);
      } else {
        videoRef.current.pause();
        setIsPlay(false);
      }
    }
  }

  return (
    <ConstrainedBox
      boxClass={styles.comics}
    >
      <div className={styles.videoWrapper}>
        <video
          muted
          preload="metadata"
          loop
          playsInline
          className={styles.video}
          poster={videoPoster}
          onClick={handlePlayVideo}
          ref={videoRef}
        >
          <source src={comicsVideoPath} type="video/mp4" />
        </video>
        {
          !isPlay && (
            <PlayIcon
              className={styles.play}
              onClick={handlePlayVideo}
            />
          )
        }
        {
          !isPlayed && (
            <div className={styles.title}>
              video version of comics
            </div>
          )
        }
      </div>
      <Image
        alt="first page"
        classNamePicture={styles.page}
        className={styles.image}

        // desktop={firstPageDesktop}
        // desktop2x={firstPageDesktop2x}
        desktopWebp={firstPageDesktopWebp}
        desktopWebp2x={firstPageDesktop2xWebp}

        mobile={firstPageMobile}
        mobile2x={firstPageMobile2x}
        mobileWebp={firstPageMobileWebp}
        mobileWebp2x={firstPageMobile2xWebp}
      />
      <Image
        alt="second page"
        classNamePicture={styles.page}
        className={styles.image}

        // desktop={secondPageDesktop}
        // desktop2x={secondPageDesktop2x}
        desktopWebp={secondPageDesktopWebp}
        desktopWebp2x={secondPageDesktop2xWebp}

        mobile={secondPageMobile}
        mobile2x={secondPageMobile2x}
        mobileWebp={secondPageMobileWebp}
        mobileWebp2x={secondPageMobile2xWebp}
      />
    </ConstrainedBox>
  );
});

export default Comics;
