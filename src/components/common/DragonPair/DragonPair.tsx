import React, { ReactNode } from 'react';
import cx from 'classnames';
import styles from 'components/common/DragonPair/DragonPair.module.scss';
import {
	DragonListCard,
	IDragonCardPropsBase,
} from 'components/dragon/DragonListCard/DragonListCard';
import { EDragonParent, EDragonSmartListTheme } from 'enum/dragonList';
import { PlusIcon } from 'components/common/icons/PlusIcon';
import { capitalizeFirstLetter } from 'utils/capitalize';
import { MaleIcon } from 'components/common/icons/MaleIcon';
import { FemaleIcon } from 'components/common/icons/FemaleIcon';
import { langService } from 'services/LangService';
import { getParentLabel } from 'utils/getParentLabel';
import { Avatar } from 'components/common/Avatar/Avatar';

import D1 from 'static/images/Dragon/DragonBlackPlaceholder.svg';
import D2 from 'static/images/Dragon/DragonWhitePalceholder.svg';
import { Dragon } from 'models/dragon/Dragon';
import { observer } from 'mobx-react-lite';

type IDragonPairUnitPosition = 'first' | 'second';

interface IPairUnitEmptyProps {
	onPickUnit?: () => void;
	position: IDragonPairUnitPosition;
	type?: EDragonParent;
	isAlternativeType?: boolean;
	title?: string;
	changeCard?: boolean;
}

const DragonPairUnitEmpty: React.FC<IPairUnitEmptyProps> = ({
	onPickUnit,
	position,
	type,
	isAlternativeType,
	title,
	changeCard,
}) => {
	return (
		<div
			className={cx(
				styles.dragonPickCardContainer,
				styles.pickCard,
				styles[`pickCard--${position}`],
				type && styles[`pickCard--${type}`],
				changeCard && styles[`pickCard--changeCard`]
			)}
			onClick={onPickUnit}
		>
			{type && (
				<div className={cx(styles.cardType, styles[`cardType--${type}`])}>
					{type === EDragonParent.FATHER ? <MaleIcon /> : <FemaleIcon />}
					<span>{capitalizeFirstLetter(getParentLabel(type, isAlternativeType))}</span>
				</div>
			)}
			<PlusIcon className={styles.cardIcon} />
			<h6 className={cx(styles.cardTitle, 'headline-semi-micro-font', 'primary-font-color')}>
				{title || langService.getTranslationByPath('dragon', 'dragonPick')}
			</h6>
			<p className="body-small-font moon-font-color">
				{changeCard
					? langService.getTranslationByPath('dragon', 'dragonChange', 'description')
					: langService.getTranslationByPath('dragon', 'willBePreggers')}
			</p>
		</div>
	);
};

interface IPairUnitFilledProps extends Pick<IDragonCardPropsBase, 'dragon'> {
	onChangeUnit?: () => void;
	position: IDragonPairUnitPosition;
	parentType?: EDragonParent;
	isAlternativeType?: boolean;
	changeTitle?: string;
}

const DragonPairUnitFilled: React.FC<IPairUnitFilledProps> = observer(
	({ dragon, position, parentType, isAlternativeType, onChangeUnit, changeTitle }) => {
		return (
			<div
				className={cx(
					styles.myDragonWrapper,
					styles.dragonWrapper,
					styles[`dragonWrapper--${position}`]
				)}
				onClick={onChangeUnit}
			>
				<DragonListCard
					isIdShown
					theme={EDragonSmartListTheme.MINI}
					dragon={dragon}
					parentType={parentType}
					isAlternativeType={isAlternativeType}
					isActionHidden
				/>
				<DragonPairUnitEmpty
					position={'first'}
					changeCard
					title={
						changeTitle ||
						langService.getTranslationByPath('dragon', 'dragonChange', 'title')
					}
					type={parentType}
					isAlternativeType={isAlternativeType}
				/>
			</div>
		);
	}
);

interface IDragonPairProps {
	icon?: ReactNode;
	dragons?: {
		firstDragon?: Dragon | null;
		secondDragon?: Dragon | null;
	};
	handlers?: {
		onPickDragonFirst: () => void;
		onPickDragonSecond: () => void;
	};
	options?: {
		firstDragonParent?: EDragonParent;
		secondDragonParent?: EDragonParent;
		firstTitle?: string;
		firstChangeTitle?: string;
		secondTitle?: string;
		firstSecondTitle?: string;
		showUsersInfo?: boolean;
		isAlternativeType?: boolean;
	};
}

export const DragonPair: React.FC<IDragonPairProps> = observer(
	({ icon, dragons, handlers, options }) => {
		const { onPickDragonFirst, onPickDragonSecond } = handlers || {};
		const { firstDragon, secondDragon } = dragons || {};
		const {
			firstDragonParent,
			secondDragonParent,
			firstTitle,
			secondTitle,
			firstChangeTitle,
			firstSecondTitle,
			showUsersInfo,
			isAlternativeType,
		} = options || {};

		return (
			<div className={styles.wrapper} id={'dragon_pair_wrapper'}>
				<div className={styles.usersInfo}>
					{showUsersInfo && (
						<>
							<div className={styles.usersInfo__user}>
								{firstDragon && (
									<>
										<span>dragon21231231</span>
										<Avatar src={D1} wrapperClass={styles.usersInfo__avatar} />
									</>
								)}
							</div>
							{icon}
							<div className={styles.usersInfo__user}>
								{secondDragon && (
									<>
										<Avatar src={D2} wrapperClass={styles.usersInfo__avatar} />
										<span>dragon2</span>
									</>
								)}
							</div>
						</>
					)}
					{!showUsersInfo && icon}
				</div>
				<div className={styles.avatarsContainer}>
					{firstDragon ? (
						<DragonPairUnitFilled
							onChangeUnit={onPickDragonFirst}
							position="first"
							dragon={firstDragon}
							parentType={firstDragonParent}
							changeTitle={firstChangeTitle}
							isAlternativeType={isAlternativeType}
						/>
					) : (
						<DragonPairUnitEmpty
							position="first"
							type={firstDragonParent}
							onPickUnit={onPickDragonFirst}
							title={firstTitle}
							isAlternativeType={isAlternativeType}
						/>
					)}
					{secondDragon ? (
						<DragonPairUnitFilled
							onChangeUnit={onPickDragonSecond}
							position="second"
							dragon={secondDragon}
							parentType={secondDragonParent}
							changeTitle={firstSecondTitle}
							isAlternativeType={isAlternativeType}
						/>
					) : (
						<DragonPairUnitEmpty
							position="second"
							type={secondDragonParent}
							onPickUnit={onPickDragonSecond}
							title={secondTitle}
							isAlternativeType={isAlternativeType}
						/>
					)}
				</div>
			</div>
		);
	}
);
