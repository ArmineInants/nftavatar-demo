import React, { useRef, useState } from 'react';
import { observer } from 'mobx-react-lite';
import { controller } from 'controllers/RootController';
import { Button } from 'components/common/buttons/Button/Button';
import style from 'components/layout/header/userState/UserState.module.scss';
import { MetamaskConnection } from 'components/layout/header/MetaMaskConnection/MetamaskConnection';
import { HeaderAvatar } from 'components/layout/header/HeaderAvatar/HeaderAvatar';
import cx from 'classnames';
import AngleBottomIcon from 'static/icons/Header/AngleBottomIcon.svg';
import { DropdownMenu } from '../DropdownMenu/DropdownMenu';
import { EWindowEvent } from 'enum/windowEvents';
import { WindowHandler } from 'components/utils/WindowHandler/WindowHandler';
import { getAvatarIconImageUrl } from 'utils/url';
import { isMobileWidth } from 'utils/responsive';
import { langService } from 'services/LangService';
import { web3Controller } from 'controllers/Web3Controller';
import { EWalletStatus } from 'enum/web3';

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
	const { walletStatus, getCurrentWalletId } = web3Controller;
	const currentWalletId = walletId || getCurrentWalletId();
	
	const nickname = currentWalletId
	? `${currentWalletId.substring(0, 4)}...${currentWalletId.substring(
		currentWalletId.length - 4,
		currentWalletId.length
		)}`
		: langService.getTranslationByPath('common', 'anonymous');
		const { avatarId } = controller.currentUser;

	if (getCurrentWalletId()) {
		return (
			<>
				<WindowHandler event={EWindowEvent.click} callback={closeWhenClickAway} />
				<div className={style.userState}>
					<div
						ref={userBarRef}
						onClick={() => setIsOpenedMenu(!isOpenedMenu)}
						className={style.userBar}
					>
						<div ref={dropdownRef}>
							<DropdownMenu isOpen={isOpenedMenu} />
						</div>
						<HeaderAvatar url={getAvatarIconImageUrl(avatarId)} />
						<div className={cx(style.userBar__info)}>
							<div className={style.userBar__nicknameWrapper}>
								<span
									className={cx(
										style.userBar__nickname,
										'body-medium-font',
										'overflow-ellipsis',
										'sky-font-color'
									)}
								>
									{walletStatus === EWalletStatus.CONNECTING ? 'In progress...' : nickname}
								</span>
								<img
									className={cx(isOpenedMenu && style.rotatedAngleIcon)}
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
		<div className={style.userState__startButtonWrapper}>
			<Button
				buttonType={'transparent'}
				id={'header_start_button'}
				classNames={[style.userState__startButton]}
				onClick={() => controller.gameStartHandler()}
				size="small"
				fontSize="small"
				heightToWidth={isMobileWidth() ? 'xhigh' : 'default'}
				width={isMobileWidth() ? 120 : undefined}
				animated
				accent
			>
				<div className={cx('hidden-mobile', style.buttonText)}>
					{langService.getTranslationText(
						(path) => path('common', 'connectWallet'),
						(t) => t('Wallet')
					)}
				</div>
				<div className={cx('show-mobile', style.buttonText)}>
					{langService.getTranslationByPath('layout', 'startAction')}
				</div>
			</Button>
		</div>
	);
});
