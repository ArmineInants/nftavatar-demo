import React, { ReactNode } from 'react';
import styles from 'components/common/EstimationGrid/EstimationGrid.module.scss';
import cx from 'classnames';
import { ThreeLinesIcon } from 'components/common/icons/ThreeLinesIcon';
import { langService } from 'services/LangService';

interface IFeeUnitProps {
	key: string;
	label: string;
	value: number;
}

interface IEstimationGridProps {
	feeUnits: IFeeUnitProps[];
	actionArea?: ReactNode;
}

export const EstimationGrid: React.FC<IEstimationGridProps> = ({ feeUnits, actionArea }) => {
	const finalFeeCost = feeUnits.reduce((acc, unit) => Number(acc) + Number(unit.value), 0);
	return (
		<div className={styles.wrapper}>
			<div className={styles.feesWrapper}>
				{feeUnits.map((unit) => (
					<div key={unit.key} className={styles.feeWrapper}>
						<span className={styles.feeTitle}>{unit.label}</span>
						<span title={unit.value + ' ETH'}>{unit.value.toFixed(4)} ETH</span>
					</div>
				))}
				<div className={cx('headline-semi-micro-font', styles.totalFeeWrapper)}>
					<span>{langService.getTranslationByPath('common', 'estimatedTotal')}</span>
					<span className={styles.costWrapper} title={finalFeeCost + ' ETH'}>
						<ThreeLinesIcon />
						{finalFeeCost.toFixed(4)} ETH
					</span>
				</div>
				<div className={styles.info}>
					{langService.getTranslationByPath('common', 'estimatedDescription')}
				</div>
			</div>
			{actionArea}
		</div>
	);
};
