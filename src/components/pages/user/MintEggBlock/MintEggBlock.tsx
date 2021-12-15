import React, { useState } from 'react';
import cx from 'classnames';

import style from 'components/pages/user/MintEggBlock/MintEggBlock.module.scss';

import { Button } from 'components/common/buttons/Button/Button';
import ArrowUp from 'components/pages/main/MainPreSale/Whitelist/components/images/arrowUp.svg';
import ArrowDown from 'components/pages/main/MainPreSale/Whitelist/components/images/arrowDown.svg';
import { langService } from 'services/LangService';

interface IMintEggBlock {
	userReservedEggs: number;
}

export const MintEggBlock: React.FC<IMintEggBlock> = ({ userReservedEggs }) => {
	const [eggsAmount, setEggsAmount] = useState<number>(1);

	const increaseAmount = () => {
		setEggsAmount((prevState) =>
			prevState < userReservedEggs ? prevState + 1 : userReservedEggs
		);
	};

	const decreaseAmount = () => {
		setEggsAmount((prevState) => (prevState > 1 ? prevState - 1 : 1));
	};

	return (
		<div className={style.reserveEggWrapper}>
			<div className={style.reserveEgg}>
				<h3 className={'sky-font-color'}>
					{langService.getTranslationByPath('preSale', 'UserPage', 'MintEgg', 'Title')}
				</h3>
				<p className={'simple-font-color'}>
					{langService.getTranslationByPath(
						'preSale',
						'UserPage',
						'MintEgg',
						'description'
					)}
				</p>

				<div className={style.amount}>
					<span className={cx(style.tip, 'sky-font-color')}>
						{langService.getTranslationByPath(
							'preSale',
							'UserPage',
							'MintEgg',
							'counterLabel'
						)}
					</span>

					<div className={style.input}>
						<input type="number" value={eggsAmount} onChange={() => null} />
						<div className={style.input__controls}>
							<div className={style.controlUp} onClick={() => increaseAmount()}>
								<img src={ArrowUp} alt="" />
							</div>
							<div className={style.controlDown} onClick={() => decreaseAmount()}>
								<img src={ArrowDown} alt="" />
							</div>
						</div>
					</div>
				</div>

				<div className={style.buttonWrapper}>
					<Button icon fullWidth buttonType={'void'} size={'large'} disabled>
						{langService.getTranslationByPath(
							'preSale',
							'UserPage',
							'MintEgg',
							'buttonText'
						)}
					</Button>
				</div>

				<span className={cx(style.actionExplain, 'sky-font-color')}>
					{langService.getTranslationByPath(
						'preSale',
						'UserPage',
						'MintEgg',
						'actionExplanation'
					)}
				</span>
			</div>
			<div className={style.backLight} />
		</div>
	);
};
