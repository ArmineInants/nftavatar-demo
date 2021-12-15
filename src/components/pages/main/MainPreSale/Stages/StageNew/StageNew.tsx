import React, { useState } from 'react';
import cx from 'classnames';

import stageEgg from 'static/images/MainPage/stages/completed_egg.png';
import soldOut from 'static/images/MainPage/preSaleMainScreen/sold_out.svg';
import soldOutIn5Sec from 'static/images/MainPage/preSaleMainScreen/sold_out_in5sec.svg';
import styles from 'components/pages/main/MainPreSale/Stages/StageNew/StageNew.module.scss';
import { GradientText } from 'components/common/GradientText/GradientText';
import listSvg from 'static/images/MainPage/preSaleMainScreen/list.svg';
import { ReactComponent as InfoIcon } from 'static/icons/InfoIcon.svg';
import { viewportScrollTo } from 'utils/viewport';

interface StageProps {
	stageNumber: number;
	eggs?: {
		[key: string]: {
			total?: number;
			left?: number;
			sold?: number;
			price?: number;
		};
	};
	mini?: boolean;
	total?: number;
	forMainPage?: boolean;
}

export const StageNew: React.FC<StageProps> = ({ eggs, stageNumber, total, mini, forMainPage }) => {
	const [showTooltip, setShowTooltip] = useState(false);

	if (!eggs) {
		return (
			<div
				style={{ overflow: mini ? 'hidden' : 'visible' }}
				className={cx(styles.stage, mini && styles.stage_mini)}
				onClick={() => viewportScrollTo('presale-stages')}
			>
				<div className={styles.wrapper}>
					<GradientText variant={'secondary'}>
						<span className={styles.stageNumber}>STAGE {stageNumber}</span>
					</GradientText>
					<p className={styles.live}>LIVE</p>
					<img className={styles.list} src={listSvg} alt="" />
				</div>
			</div>
		);
	}

	return (
		<div
			className={cx(styles.stage, mini && styles.stage_mini, forMainPage && styles.stage_mid)}
			onClick={() => viewportScrollTo('presale-stages')}
		>
			<div className={cx(styles.wrapper)}>
				<GradientText variant={'secondary'}>
					<span className={styles.stageNumber}>STAGE {stageNumber}</span>
				</GradientText>
				{mini && (
					<div
						className={styles.infoBtn}
						onMouseEnter={() => setShowTooltip(true)}
						onMouseLeave={() => setShowTooltip(false)}
						onTouchStart={() => setShowTooltip(true)}
						onTouchCancel={() => setShowTooltip(false)}
						onClick={(e) => e.preventDefault()}
					>
						<div
							className={cx(styles.tooltipWrapper, 'body-small-font')}
							style={{ display: showTooltip ? 'unset' : 'none' }}
						>
							<div>
								<span>Stage {stageNumber}: Sold out</span>
								<div>
									<p className={styles.descriptionInTooltip}>
										{eggs.random.total}{' '}
										<span className={styles.eggType}>Random</span> sold for{' '}
										<span className={styles.amount}>
											{eggs.random.price} ETH
										</span>{' '}
										each
									</p>
									<p className={styles.descriptionInTooltip}>
										{eggs.epic.total}{' '}
										<span className={styles.eggType}>Epic</span> sold for{' '}
										<span className={styles.amount}>{eggs.epic.price} ETH</span>
									</p>
									<p className={styles.descriptionInTooltip}>
										{eggs.legendary.total}{' '}
										<span className={styles.eggType}>Legendary</span> sold for{' '}
										<span className={styles.amount}>
											{eggs.legendary.price} ETH
										</span>
									</p>
								</div>
							</div>
						</div>
						<div
							className={styles.tooltipTriangle}
							style={{ display: showTooltip ? 'unset' : 'none' }}
						/>
						<InfoIcon />
					</div>
				)}
				<div className={styles.eggsSold}>
					<p className={styles.number}>
						{total}
						<img src={stageEgg} alt="Egg" />
					</p>
					{stageNumber !== 1 && (
						<img className={styles.soldOut} src={soldOut} alt="Sold out" />
					)}
					{stageNumber === 1 && (
						<img
							className={styles.soldOutIn5Sec}
							src={soldOutIn5Sec}
							alt="Sold out in 5 sec"
						/>
					)}
				</div>
				<p className={styles.description}>
					{eggs.random.total} <span className={styles.eggType}>Random</span> sold for{' '}
					<span className={styles.amount}>{eggs.random.price} ETH</span> each
				</p>
				<p className={styles.description}>
					{eggs.epic.total} <span className={styles.eggType}>Epic</span> sold for{' '}
					<span className={styles.amount}>{eggs.epic.price} ETH</span>
				</p>
				<p className={styles.description}>
					{eggs.legendary.total} <span className={styles.eggType}>Legendary</span> sold
					for <span className={styles.amount}>{eggs.legendary.price} ETH</span>
				</p>
			</div>
		</div>
	);
};
