import React from 'react';
import cx from 'classnames';

import activeEgg from 'static/images/MainPage/stages/active-egg.png';
import disabledEgg from 'static/images/MainPage/stages/next-egg.png';
import stageEgg from 'static/images/MainPage/stages/completed_egg.png';
// import soonImg from 'static/images/Egg/egg-soon-badge.png';
import soldOut from 'static/images/MainPage/preSaleMainScreen/sold_out.png';
// import completedImg from 'static/images/Egg/egg-completed-badge.png';
import styles from 'components/pages/main/MainPreSale/Stages/Stage/Stage.module.scss';
import { formatNumbersSuffix } from 'utils/numbers';
// import { valueToPrecision } from 'utils/currency';
// import { controller } from 'controllers/RootController';

interface StageProps {
	stageNumber: number;
	title: string;
	eggs?: {
		[key: string]: {
			total: number;
			left: number;
			sold: number;
			price: number;
			// from?: number;
		};
	};
	isActive: boolean;
	isSalesCompleted?: boolean;
	showSoon?: boolean;
	total: number;
	left?: number;
}

export const Stage: React.FC<StageProps> = ({
	title,
	eggs,
	showSoon,
	isSalesCompleted,
	stageNumber,
	isActive,
	total,
	left,
}) => {
	if (!eggs) {
		return (
			<div className={cx(styles.stage, styles.nextWrap)}>
				<div className={cx(styles.nextStage)}>
					<img src={disabledEgg} alt="Egg" />
				</div>
				<div className={styles.stageNumber}>
					<h5
						className={cx(
							styles.stageNumberTitle,
							'headline-semi-micro-font primary-font-color'
						)}
					>
						{title}
					</h5>
				</div>
			</div>
		);
	}

	const isActiveStage = isActive;

	if (isSalesCompleted) {
		return (
			<div className={cx(styles.stage, styles.Completed)}>
				<div className={cx(styles.stageCompleted)}>
					<div className={styles.eggsSold}>
						<p className={styles.number}>
							{total}
							<img src={stageEgg} alt="Egg" />
						</p>
						<img className={styles.soldOut} src={soldOut} alt="Sold out" />
					</div>
					<p className={styles.description}>
						{eggs.random.total} Random sold for{' '}
						<span className={styles.amount}>{eggs.random.price} ETH</span> each
					</p>
					<p className={styles.description}>
						{eggs.epic.total} Epic sold for{' '}
						<span className={styles.amount}>{eggs.epic.price} ETH</span>
					</p>
					<p className={styles.description}>
						{eggs.legendary.total} Legendary sold for{' '}
						<span className={styles.amount}>{eggs.legendary.price} ETH</span>
					</p>
				</div>
				<div className={styles.stageNumber}>
					<h5
						className={cx(
							styles.stageNumberTitle,
							'headline-semi-micro-font primary-font-color'
						)}
					>
						{title}
					</h5>
				</div>
				{/* <div className={styles.badge}>
					<img src={completedImg} alt="Completed" />
				</div> */}
			</div>
		);
	}

	return (
		<div
			className={cx(
				styles.stage,
				isActiveStage && styles.stageActive,
				!!isSalesCompleted && styles.stageCompleted
			)}
		>
			<div className={styles.stageEggs}>
				<div className={cx(styles.egg, isActive && styles.eggActive)}>
					<div className={styles.eggContent}>
						{!!showSoon && (
							<div className={styles.comingSoon}>
								{stageNumber === 3 ? (
									<span>
										November 28 at
										<br />
										12:00 PM EST
									</span>
								) : (
									<span>Coming soon</span>
								)}
							</div>
						)}
						{/* {isSalesStarted && (
							<button
								className={cx(
									styles.actionBadge,
									egg.isActive && styles.actionBadgeActive
								)}
								disabled={!egg.isActive}
							>
								<span className={styles.ethPrice}>
									<span className={styles.priceIcon} />
									0,002 ETH
								</span>
								<span className={styles.dollarPrice}>
									$
									{valueToPrecision(
										controller.convertEthToDollars('0.002'),
										2
									)}
								</span>
							</button>
						)} */}
						<div className={styles.eggImage}>
							<img src={isActive ? activeEgg : disabledEgg} alt="Egg" />
						</div>
						{isActive ? (
							<h6 className={cx(styles.eggLeft, 'body-medium-font')}>
								{`Eggs in the ${formatNumbersSuffix(stageNumber)} Stage`}
							</h6>
						) : (
							<h6 className={cx(styles.eggMinting, 'body-medium-font')}>
								Eggs to be Minted
							</h6>
						)}
						<div className={styles.eggCurrent}>
							<div className={styles.eggCountDown}>
								{left
									? left
											.toString()
											.split('')
											.map((number, index) => (
												<div key={index} className={styles.eggNumber}>
													{number}
												</div>
											))
									: '????'.split('').map((number, index) => (
											<div key={index} className={styles.eggNumber}>
												{number}
											</div>
									  ))}
							</div>
							{/* {egg.isActive && egg.from && (
								<div className={styles.eggFrom}>
									<h6 className="body-small-font ghost-white-font-color">
										from
									</h6>
									<span className={cx(styles.eggFromCount, 'sky-font-color')}>
										{egg.from}
									</span>
								</div>
							)} */}
						</div>
					</div>
				</div>
			</div>
			<div className={styles.stageNumber}>
				<h5
					className={cx(
						styles.stageNumberTitle,
						'headline-semi-micro-font primary-font-color'
					)}
				>
					{title}
				</h5>
				{/* {!isActiveStage && <div className={styles.stageNumberSoon}>Soon</div>} */}
			</div>
			{/* {!!showSoon && (
				<div className={styles.badge}>
					<img src={soonImg} alt="Soon" />
				</div>
			)} */}
		</div>
	);
};
