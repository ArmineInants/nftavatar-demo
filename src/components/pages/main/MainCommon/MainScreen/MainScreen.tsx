import React from 'react';
import cx from 'classnames';

import { controller } from 'controllers/RootController';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { Button } from 'components/common/buttons/Button/Button';
import leftAvatarSvg from 'static/images/MainPage/dragon-left.svg';
import rightAvatarSvg from 'static/images/MainPage/dragon-right.svg';
import scrollDownSvg from 'static/icons/MainPage/scroll-down.svg';
import styles from 'components/pages/main/MainCommon/MainScreen/MainScreen.module.scss';
import { langService } from 'services/LangService';
import { isMobileOrTablet } from 'utils/responsive';

export const MainScreen: React.FC = () => {
	return (
		<div className={styles['main-screen']}>
			<div className={cx(styles['eclipse'], styles['eclipse--large'])} />
			<div className={cx(styles['eclipse'], styles['eclipse--small'])} />
			<ConstrainedBox
				wrapperClass={styles['main-screen__wrapper']}
				boxClass={styles['main-screen__box']}
			>
				<div className={styles['banner']}>
					<h1
						className={cx(
							styles['banner__title'],
							'headline-large-font',
							'primary-font-color'
						)}
					>
						{langService.getTranslationByPath('landing', 'main', 'header')}
					</h1>
					<h3
						className={cx(
							styles['banner__subtitle'],
							'body-large-font',
							'ghost-primary-font-color'
						)}
					>
						{langService.getTranslationByPath('landing', 'main', 'description')}
					</h3>
					<div className={styles['banner__connect']}>
						<div className={styles['banner__connect-wrapper']}>
							<Button
								classNames={[styles['banner__connect-button']]}
								buttonType="void"
								size="large"
								fontSize="large"
								onClick={() => controller.gameStartHandler()}
								icon
								elevation
								fullWidth
							>
								{langService.getTranslationReactNode(
									(path) => path('common', 'connectWallet'),
									(t) =>
										t(
											isMobileOrTablet()
												? langService.getTranslationByPath(
														'common',
														'coinbase'
												  )
												: langService.getTranslationByPath(
														'common',
														'metamask'
												  )
										)
								)}
							</Button>
						</div>
						<h5 className={cx('body-micro-font', 'ghost-primary-font-color')}>
							{langService.getTranslationReactNode(
								(path) => path('landing', 'joinToUs', 'disclaimer'),
								(t) =>
									t(
										isMobileOrTablet()
											? langService.getTranslationByPath('common', 'coinbase')
											: langService.getTranslationByPath('common', 'metamask')
									)
							)}
						</h5>
					</div>
				</div>
				<img
					className={cx(styles['dragon'], styles['dragon--left'])}
					src={leftAvatarSvg}
					alt="Black dragon"
				/>
				<div className={styles['scrollDownWrapper']}>
					<div className={styles['scrollDown']}>
						<span className={cx(styles['scrollDown__description'], 'body-micro-font')}>
							{langService.getTranslationByPath('landing', 'main', 'scrollDown')}
						</span>
						<img
							src={scrollDownSvg}
							className={styles['scrollDown__image']}
							alt="Scroll down"
						/>
					</div>
				</div>
				<img
					className={cx(styles['dragon'], styles['dragon--right'])}
					src={rightAvatarSvg}
					alt="White dragon"
				/>
			</ConstrainedBox>
		</div>
	);
};
