import React from 'react';
import cx from 'classnames';
import { GradientText } from 'components/common/GradientText/GradientText';
import gradient1Svg from 'static/icons/MainPage/egg-sales-gradient-1.svg';
import styles from 'components/pages/main/MainPreSale/Stages/StagesNew.module.scss';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { StageNew } from 'components/pages/main/MainPreSale/Stages/StageNew/StageNew';
import { EGGS_STAGING_CONFIG } from 'constants/constants';
import { observer } from 'mobx-react-lite';
import { controller } from 'controllers/RootController';

export const StagesNew: React.FC = observer(() => {
	const { presaleEggs } = controller.home.reserveEggsController;
	const { isPresaleDateNotExpired } = controller.home;

	const isSoldOut =
		presaleEggs.random.left !== undefined &&
		presaleEggs.epic.left !== undefined &&
		presaleEggs.legendary.left !== undefined
			? presaleEggs.random.left + presaleEggs.epic.left + presaleEggs.legendary.left === 0 &&
			  presaleEggs.random.price === 0.75
			: false;

	const totalEggs =
		presaleEggs.random.total && presaleEggs.epic.total && presaleEggs.legendary.total
			? presaleEggs.random.total + presaleEggs.epic.total + presaleEggs.legendary.total
			: 0;

	return (
		<section className={styles.section}>
			<ConstrainedBox>
				<div className={styles.headerWrap}>
					<div className={styles.header}>
						<h2 className={cx(styles.title, 'headline-medium-font', 'sky-font-color')}>
							<GradientText
								svg={gradient1Svg}
								svgClass={styles.gradientSvg}
								variant="default"
							>
								Already
							</GradientText>{' '}
							reserved
							<br /> for past stages
						</h2>
					</div>
				</div>
				<div className={styles.box}>
					<StageNew eggs={EGGS_STAGING_CONFIG['1']} stageNumber={1} total={500} />
					<StageNew eggs={EGGS_STAGING_CONFIG['2']} stageNumber={2} total={1000} />
					{!isPresaleDateNotExpired && (
						<div className={styles.thirdStage}>
							<StageNew
								stageNumber={3}
								total={isSoldOut ? totalEggs : undefined}
								eggs={isSoldOut ? presaleEggs : undefined}
							/>
						</div>
					)}
				</div>
			</ConstrainedBox>
		</section>
	);
});
