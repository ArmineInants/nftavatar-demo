import React from 'react';

import style from 'components/pages/dragon/DragonBio/BirthDateContainer/BirthDateContainer.module.scss';
import { CrackedEggIcon } from 'components/common/icons/CrackedEggIcon';
import { formatDate } from 'utils/formatDate';
import { langService } from 'services/LangService';

interface IBirthDateContainerProps {
	birthDate?: number;
}

export const BirthDateContainer: React.FC<IBirthDateContainerProps> = (props) => {
	const { birthDate } = props;

	return (
		<div className={style.birthDateContainer}>
			<div className={style.birthDateContainer__eggWrapper}>
				<CrackedEggIcon />
			</div>
			<div>
				<div className="body-small-font moon-font-color">
					{langService.getTranslationByPath('dragon', 'birthday')}
				</div>
				<div>{birthDate && formatDate(birthDate, 'MMMM dd, yyyy')}</div>
			</div>
		</div>
	);
};
