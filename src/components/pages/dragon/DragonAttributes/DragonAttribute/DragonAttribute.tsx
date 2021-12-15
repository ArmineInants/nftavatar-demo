import React from 'react';
import cx from 'classnames';

import style from 'components/pages/dragon/DragonAttributes/DragonAttribute/DragonAttribute.module.scss';

import { attributeNames } from 'constants/DragonAttributeNames';

import { AttributeIcon } from 'components/common/icons/AttributeIcon';
import { NoAttributeIcon } from 'components/common/icons/NoAttributeIcon';

import { attributeIndexToName } from 'utils/attributeIndexToName';
import { genomeNumberToName } from 'utils/genome';

interface IDragonAttributeProps {
	picture: React.FC<{ className?: string | undefined }>;
	attribute: number;
	attributeIndex: number;
}

export const DragonAttribute: React.FC<IDragonAttributeProps> = (props) => {
	const { attribute, attributeIndex } = props;
	const YAttribute = attributeIndex >= 15 && attributeIndex <= 19;
	const ZAttribute = attributeIndex >= 20 && attributeIndex <= 24;
	const noAttribute = attribute === 0;

	if (attributeIndex < 15) return <></>;

	const isAttributeVisible = (attribute: number) => {
		return !(attribute === 0);
	};

	const genomeNumber = (attribute: number) => {
		if (YAttribute) {
			return noAttribute ? 'Y' : `Y-${attribute}`;
		} else if (ZAttribute) {
			return noAttribute ? 'Z' : `Z-${attribute}`;
		}
	};

	return (
		<div className={style.attributeContainer}>
			{isAttributeVisible(attribute) ? (
				<div className={style.attributePictureContainer}>
					<AttributeIcon className={style.attributePicture} />
					<div className={cx(style.attributeGen, YAttribute ? style.YGen : style.ZGen)}>
						{genomeNumber(attributeIndex)}
					</div>
				</div>
			) : (
				<div className={style.attributePictureContainer}>
					<NoAttributeIcon className={style.attributePicture} />
					<div className={cx(style.attributeGen, style.noGen)}>
						{genomeNumber(attribute)}
					</div>
				</div>
			)}
			<div className={style.attributeNameAndDescription}>
				<div className={style.attributeName}>
					{attributeIndexToName(attributeIndex, attributeNames)}
				</div>
				{isAttributeVisible(attribute) && (
					<div>{genomeNumberToName(attributeIndex, attribute)} </div>
				)}
			</div>
		</div>
	);
};
