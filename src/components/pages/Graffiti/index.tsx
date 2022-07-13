import React, { useEffect, useRef, Suspense } from 'react';
import { observer } from 'mobx-react-lite';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { Button } from 'components/common/buttons/Button/Button';
import { BackdropLoader } from 'components/common/Loader/BackdropLoader/BackdropLoader';

import { isMobileOrTablet } from 'utils/responsive';
import { controller } from 'controllers/RootController';

import getCenterCoordinates from './getCenterCoordinates';
import { ReactComponent as ChevronIcon } from './components/chevron.svg';
import { ReactComponent as PlusIcon } from './components/plus.svg';
import Wall from './Wall';
import styles from './Graffiti.module.scss';

const CustomScroll = React.lazy(() => import('./CustomScroll'));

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
          <Suspense fallback={<BackdropLoader />}>
            <CustomScroll>
              <Wall />
            </CustomScroll>
          </Suspense>
        )
      }
      <ConstrainedBox
        wrapperClass={styles.controlsWrapper}
        boxClass={styles.controls}
      >
        <Button
          classNames={[styles.backButton]}
          elevation={false}
          buttonType="dark-blue-transparent"
          to="/"
          icon={{
            component: (
              <ChevronIcon
                className={styles.chevronIcon}
              />
            ),
            side: 'left',
            gap: 0,
          }}
        >
          back
        </Button>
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
      </ConstrainedBox>
    </div>
  );
});

export default Graffiti;
