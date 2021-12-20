import React from 'react';

import style from 'components/pages/user/ReserveEggBlock/ReserveEggBlock.module.scss';

import { PlusIcon } from 'components/common/icons/PlusIcon';
import firstEgg from 'components/pages/user/ReserveEggBlock/components/first-egg.png';
import secondEgg from 'components/pages/user/ReserveEggBlock/components/second-egg.png';
import thirdEgg from 'components/pages/user/ReserveEggBlock/components/third-egg.png';
import fourthEgg from 'components/pages/user/ReserveEggBlock/components/fourth-egg.png';
import fiftEgg from 'components/pages/user/ReserveEggBlock/components/fift-egg.png';
import { controller } from 'controllers/RootController';
import { ERoute } from 'enum/route';
import { langService } from 'services/LangService';
import { capitalizeFirstLetter } from 'utils/capitalize';
import cx from 'classnames';
import { Loader } from 'components/common/Loader/Loader';
import { FULL_PRESALE_AMOUNT } from 'constants/constants';

const EmptySlot: React.FC<{ isPending: boolean }> = ({ isPending }) => {
	return <div className={style.emptyEggWrapper}>{isPending && <Loader />}</div>;
};

const FilledSlot = (props: { type: 'random' | 'epic' | 'legendary' }) => {
	const imgArr = [firstEgg, secondEgg, thirdEgg, fourthEgg, fiftEgg];

	return (
		<div className={style.filledSlotWrapper}>
			<div className={cx(style.rarityBubble, style[`rarityBubble__${props.type}`])}>
				{capitalizeFirstLetter(props.type)}
			</div>
			<img src={imgArr[Math.floor(Math.random() * 5)]} />
		</div>
	);
};

interface IReserveEggBlock {
	isPending: boolean;
	userReservedEggs: {
		random: {
			count: number;
			isLocked: boolean;
		};
		epic: {
			count: number;
			isLocked: boolean;
		};
		legendary: {
			count: number;
			isLocked: boolean;
		};
	};
}

export const ReserveEggBlock: React.FC<IReserveEggBlock> = ({
	userReservedEggs,
	isPending = false,
}) => {
	const reserveEggAction = () => {
		controller.storage.setItem('eggReservation', 'false');
		controller.router.changePage(ERoute.Main);
	};

	const eggsAmount =
		userReservedEggs.random.count +
		userReservedEggs.legendary.count +
		userReservedEggs.epic.count;

	return (
		<div className={style.reservedEggs}>
			{eggsAmount < FULL_PRESALE_AMOUNT && (
				<div className={style.pickEggWrapper} onClick={reserveEggAction}>
					<PlusIcon width={32} height={32} />
					<h3 className={'sky-font-color'}>
						{langService.getTranslationByPath(
							'preSale',
							'UserPage',
							'ReservedEggs',
							'reserveEggCard',
							'title'
						)}
					</h3>
				</div>
			)}

			{Array.from({ length: userReservedEggs.random.count }).map((_, index) => (
				<FilledSlot key={index} type={'random'} />
			))}

			{Array.from({ length: userReservedEggs.epic.count }).map((_, index) => (
				<FilledSlot key={index} type={'epic'} />
			))}

			{Array.from({ length: userReservedEggs.legendary.count }).map((_, index) => (
				<FilledSlot key={index} type={'legendary'} />
			))}

			{eggsAmount < 5 &&
				Array.from({ length: 5 - eggsAmount }).map((_, index) => (
					<EmptySlot key={index} isPending={index === 0 && isPending} />
				))}

			{isPending && eggsAmount >= 5 && <EmptySlot isPending={true} />}
		</div>
	);
};
