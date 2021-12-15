import React from 'react';
import cx from 'classnames';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import styles from 'components/pages/main/MainCommon/SectionCommonWrapper/SectionCommonWrapper.module.scss';

interface SectionCommonWrapperProps {
	title: string;
	wrapperClass?: string;
	paddingTop?: number;
	titleTop?: number;
	id?: string;
}

export const SectionCommonWrapper: React.FC<SectionCommonWrapperProps> = ({
	title,
	wrapperClass,
	paddingTop = 114,
	titleTop = 58,
	children,
	id,
}) => {
	return (
		<div className={styles['section']} style={{ paddingTop }}>
			<ConstrainedBox>
				<h2
					className={cx(styles['section__title'], 'big-title-font', 'ravine-font-color')}
					style={{ top: titleTop }}
					id={id}
				>
					{title}
				</h2>
				<div className={cx(wrapperClass)}>{children}</div>
			</ConstrainedBox>
		</div>
	);
};
