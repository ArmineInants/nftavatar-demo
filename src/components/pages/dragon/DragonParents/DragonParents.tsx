import React from 'react';

import style from 'components/pages/dragon/DragonParents/DragonParents.module.scss';
import { DragonListCard } from 'components/dragon/DragonListCard/DragonListCard';
import { EDragonParent, EDragonSmartListTheme } from 'enum/dragonList';
import { langService } from 'services/LangService';
import { IDragon } from 'interfaces/Dragon';

interface IDragonParentsProps {
	father: IDragon;
	mother: IDragon;
}

export const DragonParents: React.FC<IDragonParentsProps> = (props) => {
	const { father, mother } = props;

	return (
		<div className={style.dragonParentsWrapper}>
			<h2 className="headline-micro-font primary-font-color">
				{langService.getTranslationByPath('dragon', 'parents')}
			</h2>
			<div className={style.parentsContainer}>
				<div className={style.parentContainer}>
					<div className={style.dragonParent}>
						<DragonListCard
							theme={EDragonSmartListTheme.MINI}
							dragon={father}
							parentType={EDragonParent.FATHER}
							isIdShown={false}
						/>
					</div>
				</div>
				<div className={style.parentContainer}>
					<div className={style.dragonParent}>
						<DragonListCard
							theme={EDragonSmartListTheme.MINI}
							dragon={mother}
							parentType={EDragonParent.MOTHER}
							isIdShown={false}
						/>
					</div>
				</div>
			</div>
		</div>
	);
};
