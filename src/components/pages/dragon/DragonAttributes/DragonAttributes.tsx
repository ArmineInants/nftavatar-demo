import React from 'react';

import style from 'components/pages/dragon/DragonAttributes/DragonAttributes.module.scss';
import { DragonAttribute } from 'components/pages/dragon/DragonAttributes/DragonAttribute/DragonAttribute';
import { AttributeIcon } from 'components/common/icons/AttributeIcon';
import { langService } from 'services/LangService';

interface IDragonAttributesProps {
	genome?: number[];
}

export const DragonAttributes: React.FC<IDragonAttributesProps> = (props) => {
	const { genome } = props;

	return (
		<div className={style.dragonAttributesWrapper}>
			<h2 className="headline-micro-font primary-font-color">
				{langService.getTranslationByPath('dragon', 'attributes')}
			</h2>
			<div className={style.attributesContainer}>
				{genome &&
					genome.map((item, index) => (
						<DragonAttribute
							key={index}
							attributeIndex={index}
							attribute={item}
							picture={AttributeIcon}
						/>
					))}
			</div>
		</div>
	);
};
