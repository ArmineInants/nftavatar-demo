import React from 'react';
import cx from 'classnames';

import { Socials } from 'components/common/Socials/Socials';
import { Button } from 'components/common/buttons/Button/Button';

import styles from 'components/pages/main/MainPreSale/FollowUs/FollowUs.module.scss';

import DragonAndStars from './components/images/dragon.jpg';
import DragonAndStarsMobile from './components/images/dragon_mobile.png';
import DiscordLogo from './components/images/discord_logo.svg';
import FlowerEllipse from 'static/icons/MainPage/preSaleMainScreen/flower-ellipse.svg';

import { langService } from 'services/LangService';

import { DISCORD_LINK } from 'constants/socials';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';

export const FollowUs: React.FC = () => {
	return (
		<section className={styles.section}>
			<div className={styles.wrapper}>
				<h2 className={cx(styles.title, 'headline-medium-font', 'ravine-font-color')}>
					{langService.getTranslationByPath(
						'preSale',
						'MainPage',
						'FollowUs',
						'title',
						'1'
					)}
					<img src={FlowerEllipse} alt="" />
				</h2>
				<h2 className={cx(styles.title, 'headline-medium-font', 'ravine-font-color')}>
					{langService.getTranslationByPath(
						'preSale',
						'MainPage',
						'FollowUs',
						'title',
						'2'
					)}
				</h2>
				<div className={styles.socials}>
					<Socials theme="colored" listClass={styles.socialsList} />
				</div>
				<div className={styles.joinUsSection}>
					<ConstrainedBox>
						<div className={styles.discordWrapper}>
							<div
								className={cx(styles.glow, styles['glow--first'], 'hidden-mobile')}
							/>
							<div className={styles.joinWrapper}>
								<img className={styles.discordLogo} src={DiscordLogo} alt="" />
								<h2
									className={cx(
										styles.discordTitle,
										'headline-medium-font',
										'ravine-font-color'
									)}
								>
									{langService.getTranslationByPath(
										'preSale',
										'MainPage',
										'FollowUs',
										'cardTitle'
									)}
								</h2>
								<Button
									to={DISCORD_LINK}
									buttonType="void"
									classNames={[styles.joinButton, 'hover-transformation']}
									fontSize="large"
									icon
									id={'join_2'}
								>
									{langService.getTranslationByPath('common', 'join')}
								</Button>
							</div>
							<img
								className={cx(styles.card, 'hidden-mobile')}
								src={DragonAndStars}
								alt="cryptodragon"
							/>
							<img
								className={cx(styles.card, 'show-mobile')}
								src={DragonAndStarsMobile}
								alt="cryptodragon"
								loading={'lazy'}
							/>
							<div
								className={cx(styles.glow, styles['glow--second'], 'hidden-mobile')}
							/>
						</div>
					</ConstrainedBox>
				</div>
			</div>
		</section>
	);
};
