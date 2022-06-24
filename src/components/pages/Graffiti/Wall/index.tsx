import React, { useEffect } from 'react';
import { observer } from 'mobx-react-lite';

import { ReactComponent as DiscordIcon } from 'static/icons/Socials/box/discord.svg';
import { controller } from 'controllers/RootController';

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
      style={{
        backgroundImage: `url(${'https://i.postimg.cc/C1Rdj4j8/graffiti-min-2.jpg'})`
      }}
    >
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
              href={`https://google.com`}
              target="_blank"
              rel="noreferrer"
            >
              <DiscordIcon className={styles.discordIcon} />
              {user}
            </a>
          </div>
        ))
      }
    </div>
  );
});

export default Wall;
