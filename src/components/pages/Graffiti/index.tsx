import React, { useEffect, useRef } from 'react';
import { observer } from 'mobx-react-lite';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { Button } from 'components/common/buttons/Button/Button';

import { isMobileOrTablet } from 'utils/responsive';
import { controller } from 'controllers/RootController';

import getCenterCoordinates from './getCenterCoordinates';
import { ReactComponent as CollapseIcon } from './components/collapse.svg';
import { ReactComponent as PlusIcon } from './components/plus.svg';
import CustomScroll from './CustomScroll';
import Wall from './Wall';
import styles from './Graffiti.module.scss';

const Graffiti: React.FC = observer(() => {
  const { openAddGraffiti } = controller.registration;
  const defaultScroll = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.classList.add('screen-with-graffiti');

    if (defaultScroll.current) {
      const { x, y } = getCenterCoordinates();

      defaultScroll.current.scrollTo({
        left: x,
        top: y,
      })
    }

    return () => {
      document.documentElement.classList.remove('screen-with-graffiti');
    }
  }, []);

  return (
    <div className={styles.graffitiScreen}>
      {
        isMobileOrTablet() ? (
          <div className={styles.defaultScroll} ref={defaultScroll}>
            <Wall />
          </div>
        ) : (
          <CustomScroll>
            <Wall />
          </CustomScroll>
        )
      }
      <ConstrainedBox
        wrapperClass={styles.controlsWrapper}
        boxClass={styles.controls}
      >
        <Button
          onClick={openAddGraffiti}
          classNames={[styles.addGraffiti]}
          elevation={false}
          buttonType="dark-blue"
          icon={{
            component: (
              <PlusIcon className={styles.plusIcon} />
            ),
            side: 'left',
            gap: 0,
          }}
          id="add-your-graffiti"
        >
          add your graffiti
        </Button>
        <Button
          classNames={[styles.backButton]}
          elevation={false}
          buttonType="orange"
          to="/"
          icon={{
            component: (
              <CollapseIcon
                className={styles.fullScreenIcon}
              />
            ),
            side: 'left',
            gap: 0,
          }}
        />
      </ConstrainedBox>
    </div>
  );
});

export default Graffiti;
