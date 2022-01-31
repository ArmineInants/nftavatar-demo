import React from 'react';
import cx from 'classnames';

import { controller } from 'controllers/RootController';
import { GradientText } from 'components/common/GradientText/GradientText';
import { Button } from 'components/common/buttons/Button/Button';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import gradientSvg from 'static/icons/MainPage/join-gradient.svg';
import styles from 'components/pages/main/MainCommon/JoinToUs/JoinToUs.module.scss';
import { langService } from 'services/LangService';
import { isMobileOrTablet } from 'utils/responsive';

export const JoinToUs: React.FC = () => {
	return (
		<div className={styles['join']}>
			<ConstrainedBox>
				<div className={styles['join__content']}>
					<h2
						className={cx(
							styles['join__title'],
							'headline-semi-large-font',
							'primary-font-color'
						)}
					>
						{langService.getTranslationReactNode(
							(path) => path('landing', 'joinToUs', 'header'),
							(t) =>
								t(
									<GradientText svg={gradientSvg} svgClass={styles['join__svg']}>
										{langService.getTranslationByPath(
											'landing',
											'joinToUs',
											'headerInner'
										)}
									</GradientText>
								)
						)}
					</h2>
					<h3
						className={cx(
							styles['join__subtitle'],
							'body-large-font',
							'moon-font-color'
						)}
					>
						{langService.getTranslationByPath('landing', 'joinToUs', 'description')}
					</h3>
					<div className={styles['join__connect']}>
						<div className={styles['join__connect-wrapper']}>
							<Button
								classNames={[styles['join__connect-button']]}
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
			</ConstrainedBox>
		</div>
	);
};
