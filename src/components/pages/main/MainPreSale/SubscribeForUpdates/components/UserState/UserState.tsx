import React, { useRef, useState } from 'react';
import { observer } from 'mobx-react-lite';

import cx from 'classnames';

import { controller } from 'controllers/RootController';
import { web3Controller } from 'controllers/Web3Controller';

import { langService } from 'services/LangService';
import { EWindowEvent } from 'enum/windowEvents';
import { getAvatarIconImageUrl } from 'utils/url';

import { Button } from 'components/common/buttons/Button/Button';
import { MetamaskConnection } from 'components/layout/header/MetaMaskConnection/MetamaskConnection';
import { HeaderAvatar } from 'components/layout/header/HeaderAvatar/HeaderAvatar';
import { WindowHandler } from 'components/utils/WindowHandler/WindowHandler';

import AngleBottomIcon from 'static/icons/Header/AngleBottomIcon.svg';

import { DropdownMenu } from '../DropdownMenu/DropdownMenu';

import styles from 'components/pages/main/MainPreSale/SubscribeForUpdates/components/UserState/UserState.module.scss';

export const UserState: React.FC = observer(() => {
  const [isOpenedMenu, setIsOpenedMenu] = useState<boolean>(false);
  const { walletId } = controller.currentUser;
  const dropdownRef = useRef(null);
  const userBarRef = useRef(null);

  const closeWhenClickAway = (e: MouseEvent) => {
    const nodesList = e.composedPath();

    if (
      !nodesList.find(
        (node: any) => node === dropdownRef.current || node === userBarRef.current
      )
    )
      setIsOpenedMenu(false);
  };

  const nickname = walletId
    ? `${walletId.substring(0, 4)}...${walletId.substring(
      walletId.length - 4,
      walletId.length
    )}`
    : langService.getTranslationByPath('common', 'anonymous');
  const { avatarId } = controller.currentUser;

  const { walletStatus, getCurrentWalletId } = web3Controller;

  if (getCurrentWalletId()) {
    return (
      <>
        <WindowHandler event={EWindowEvent.click} callback={closeWhenClickAway} />
        <div className={styles.userState}>
          <div
            ref={userBarRef}
            onClick={() => setIsOpenedMenu(!isOpenedMenu)}
            className={styles.userBar}
          >
            <div ref={dropdownRef}>
              <DropdownMenu isOpen={isOpenedMenu} />
            </div>
            <HeaderAvatar url={getAvatarIconImageUrl(avatarId)} />
            <div className={cx(styles.userBar__info)}>
              <div className={styles.userBar__nicknameWrapper}>
								<span
                  className={cx(
                    styles.userBar__nickname,
                    'body-medium-font',
                    'overflow-ellipsis',
                    'sky-font-color'
                  )}
                >
									{nickname}
								</span>
                <img
                  className={cx(isOpenedMenu && styles.rotatedAngleIcon)}
                  src={AngleBottomIcon}
                  alt=""
                />
              </div>
              <MetamaskConnection walletStatus={walletStatus} />
            </div>
          </div>
        </div>
      </>
    );
  }
  return (
    <Button
      id={'header_start_button'}
      width={181}
      onClick={() => controller.gameStartHandler()}
      classNames={[styles.connectButton]}
    >
      {langService.getTranslationText(
        (path) => path('common', 'connectWallet'),
        (t) => t('Wallet')
      )}
    </Button>
  );
});
