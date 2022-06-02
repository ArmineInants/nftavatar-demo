import React from 'react';
// import cx from 'classnames';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';

import GraffitiWall from './GraffitiWall';
import SalesStatus from './SalesStatus';
import style from './FixedFooter.module.scss';

export const FixedFooter: React.FC = () => {
	return (
		<section className={style.section}>
			<ConstrainedBox boxClass={style.box}>
				<GraffitiWall
					id="short-graffiti-wall"
				/>
				<SalesStatus
					id="sales-status"
				/>
			</ConstrainedBox>
		</section>
	);
};
