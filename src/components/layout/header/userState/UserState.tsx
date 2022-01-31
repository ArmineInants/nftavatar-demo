import React, { useRef, useState } from 'react';
import { observer } from 'mobx-react-lite';
import { controller } from 'controllers/RootController';
import { Button } from 'components/common/buttons/Button/Button';
import style from 'components/layout/header/userState/UserState.module.scss';
import { MetamaskConnection } from 'components/layout/header/MetaMaskConnection/MetamaskConnection';
// import ThreeLines from 'static/icons/Header/ThreeLines.svg';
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
	const {
		// TODO: раскомменть после продажи яиц
		// balance,
		avatarId,
	} = controller.currentUser;
	const { walletStatus } = web3Controller;

	if (controller.currentUser.isRegistered()) {
		return (
			<>
				<WindowHandler event={EWindowEvent.click} callback={closeWhenClickAway} />
				<div className={style.userState}>
					{/* TODO: раскомменть после продажи яиц */}
					{/* <div className={cx(style.totalEarned, 'hidden-mobile')}>
						<span className="moon-font-color body-micro-font">
							{langService.getTranslationByPath('common', 'totalEarned')}
						</span>
						<div className={style.totalEarned__amount}>
							<img src={ThreeLines} alt="" />
							{balance.totalEarned !== null ? (
								<span className={cx('sky-font-color', 'body-medium-font')}>
									{`${Number(balance.totalEarned).toFixed(3)} ETH`}
								</span>
							) : (
								<Loader size={20} />
							)}
						</div>
					</div> */}
					<div
						ref={userBarRef}
						onClick={() => setIsOpenedMenu(!isOpenedMenu)}
						className={style.userBar}
					>
						<div ref={dropdownRef}>
							<DropdownMenu isOpen={isOpenedMenu} />
						</div>
						<HeaderAvatar url={getAvatarIconImageUrl(avatarId)} />
						{/* <img
							className={cx(isOpenedMenu && style.rotatedAngleIcon, 'show-mobile')}
							src={AngleBottomIcon}
							alt=""
						/> */}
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
									{nickname}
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
				widht={isMobileWidth() ? 120 : undefined}
			>
				<div className="hidden-mobile">
					{langService.getTranslationText(
						(path) => path('common', 'connectWallet'),
						(t) => t('Wallet')
					)}
				</div>
				<div className="show-mobile">
					{langService.getTranslationByPath('layout', 'startAction')}
				</div>
			</Button>
		</div>
	);
});
