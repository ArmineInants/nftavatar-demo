import React, { useEffect } from 'react';
import { observer } from 'mobx-react-lite';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { Button } from 'components/common/buttons/Button/Button';

import { controller } from 'controllers/RootController';
import { web3Controller } from 'controllers/Web3Controller';

import { ReactComponent as CollapseIcon } from './components/collapse.svg';
import { ReactComponent as PlusIcon } from './components/plus.svg';
import styles from './Graffiti.module.scss';

const Graffiti: React.FC<any> = observer(() => {
  const { isRegistered } = controller.currentUser;
  const {
    openAddGraffiti,
  } = controller.registration;
  const { isRightNetwork } = web3Controller;
  const shouldShowWrongNetworkBanner = !isRightNetwork && isRegistered();

  useEffect(() => {
    if (!shouldShowWrongNetworkBanner) {
      document.body.classList.add('page-without-scroll');
    }

    return () => {
      document.body.classList.remove('page-without-scroll');
    }
  }, [shouldShowWrongNetworkBanner]);

  return (
    <div className={styles.graffitiScreen}>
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
