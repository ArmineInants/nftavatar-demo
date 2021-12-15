import React, { useState } from 'react';
import cx from 'classnames';

import style from 'components/pages/fightPreparing/components/AwardCard.module.scss';

import { DragonFaceIcon } from 'components/common/icons/DragonFaceIcon';
import { CheckIconPurple } from 'components/common/icons/CheckIconPurple';
import { MoneyIcon } from 'components/common/icons/MoneyIcon';

import { controller } from 'controllers/RootController';

const AWARD_MONEY_OPTIONS = [0.001, 0.002, 0.003, 0.004];

export const AwardCard: React.FC = () => {
	const { convertEthToDollars } = controller;

	const [awardType, setAwardType] = useState<'dragon' | 'money'>('dragon');
	const [moneyAmount, setMoneyAmount] = useState<number | string>(AWARD_MONEY_OPTIONS[0]);

	const isDragonChosenAwardType = awardType === 'dragon';
	const isMoneyChosenAwardType = awardType === 'money';

	return (
		<div className={style.awardCard}>
			<div className={style.awardCard__content}>
				<span className={style.awardCard__content__title}>Award</span>
				<div className={style.awardCard__content__typeSelector}>
					<div
						className={cx(
							style.awardCard__content__typeSelector__type,
							isDragonChosenAwardType &&
								style['awardCard__content__typeSelector__type--chosen']
						)}
						onClick={() => setAwardType('dragon')}
					>
						<div className={style.awardCard__content__typeSelector__type__content}>
							<div className={style.awardType__icon}>
								<DragonFaceIcon
									{...(isDragonChosenAwardType && { color: '#7742EE' })}
								/>
							</div>
							<div className={style.awardType__content}>
								<div className={style.awardType__content__title}>Dragon</div>
								<div className={style.awardType__content__description}>
									The winner will take the opponent's dragon
								</div>
							</div>
							<div>{isDragonChosenAwardType && <CheckIconPurple />}</div>
						</div>
					</div>
					<div
						className={cx(
							style.awardCard__content__typeSelector__type,
							isMoneyChosenAwardType &&
								style['awardCard__content__typeSelector__type--chosen']
						)}
						onClick={() => setAwardType('money')}
					>
						<div className={style.awardCard__content__typeSelector__type__content}>
							<div className={style.awardType__icon}>
								<MoneyIcon {...(isMoneyChosenAwardType && { color: '#7742EE' })} />
							</div>
							<div className={style.awardType__content}>
								<div className={style.awardType__content__title}>Money ETH</div>
								<div className={style.awardType__content__description}>
									The winner will take the opponent's dragon
								</div>
							</div>
							<div>{isMoneyChosenAwardType && <CheckIconPurple />}</div>
						</div>
					</div>
				</div>
				{isDragonChosenAwardType && (
					<div>
						<div className={style.awardCard__content__awardDescription}>
							If you win, you will receive an enemy dragon
						</div>
						<div className={style.awardCard__content__awardDescription}>
							If you are defeated, you will lose your dragon.
						</div>
					</div>
				)}
				{isMoneyChosenAwardType && (
					<div className={style.moneyAward}>
						<div className={style.moneyAward__title}>Award</div>
						<div className={style.moneyAward__options}>
							{AWARD_MONEY_OPTIONS.map((option) => {
								return (
									<div
										className={cx(
											style.moneyAward__options__option,
											moneyAmount === option &&
												style['moneyAward__options__option--chosen']
										)}
										onClick={() => setMoneyAmount(option)}
									>
										<div className={style.moneyAward__option__wrapper}>
											<MoneyIcon
												className={style.moneyAward__option__icon}
												color="#7742EE"
											/>
											<div className={style.moneyAward__option__content}>
												<div>{option} ETH</div>
												<div>${convertEthToDollars(option.toString())}</div>
											</div>
											<div className={style.moneyAward__option__check}>
												{moneyAmount === option && <CheckIconPurple />}
											</div>
										</div>
									</div>
								);
							})}
							<div
								className={cx(
									style.moneyAward__options__option,
									moneyAmount === 'other' &&
										style['moneyAward__options__option--chosen']
								)}
								onClick={() => setMoneyAmount('other')}
							>
								<div className={style.moneyAward__option__wrapper}>
									<div className={style.moneyAward__option__icon} />
									<div className={style.moneyAward__option__content}>
										<div>Other</div>
									</div>
									<div className={style.moneyAward__option__check}>
										{moneyAmount === 'other' && <CheckIconPurple />}
									</div>
								</div>
							</div>
						</div>
					</div>
				)}
			</div>
		</div>
	);
};
