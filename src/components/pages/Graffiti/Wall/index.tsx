import React, { useEffect } from 'react';
import { observer } from 'mobx-react-lite';

import { ReactComponent as TwitterIcon } from 'static/icons/Socials/box/twitter-box.svg';
import { controller } from 'controllers/RootController';
import { graffitiWallPath } from 'constants/static';
import Image from 'components/common/Image';

import styles from './Wall.module.scss';

const Wall: React.FC = observer(() => {
  const { getGraffiti, graffiti } = controller.graffiti;

  useEffect(() => {
    if (!graffiti) {
      getGraffiti();
    }
  }, []);

  return (
    <div
      className={styles.wall}
    >
      <Image
        className={styles.image}
        alt="illustration"
        desktop={`${graffitiWallPath}.jpg`}
        desktopWebp={`${graffitiWallPath}.webp`}
        desktop2x={`${graffitiWallPath}@2x.jpg`}
        desktopWebp2x={`${graffitiWallPath}@2x.webp`}
      />
      {
        !!graffiti && graffiti.map(({
          geometry: {
            top,
            left,
            width,
            height,
          },
          user,
        }) => (
          <div
            key={`${top}-${left}`}
            className={styles.graffiti}
            style={{
              top,
              left,
              width,
              height,
            }}
          >
            <a
              className={styles.tooltip}
              href={`https://twitter.com/${user}`}
              target="_blank"
              rel="noreferrer"
            >
              <TwitterIcon className={styles.twitterIcon} />
              {`@${user}`}
            </a>
          </div>
        ))
      }
    </div>
  );
});

export default Wall;
