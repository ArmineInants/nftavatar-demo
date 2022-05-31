import React from 'react';
import cx from 'classnames';

import style from 'components/pages/main/MainNovacity/NovacityMainBlock/NovacityMainBlock.module.scss';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { Button } from 'components/common/buttons/Button/Button';
import { viewportScrollTo } from 'utils/viewport';
import Lottie from 'react-lottie-player';
import { isMobileWidth, isMobileOrTablet, isWatchWidth } from 'utils/responsive';
import line1 from '../layout/lottie/line_1.json';
import line1Tablet from '../layout/lottie/line_1_tablet.json';
import line1Mobile from '../layout/lottie/line_1_mobile.json';
import line1Watch from '../layout/lottie/line_1_watch.json';

export const NovacityMainBlock: React.FC = () => {
	let line = line1;
	if (isWatchWidth()) {
		line = line1Watch;
	} else if (isMobileWidth()) {
		line = line1Mobile;
	}
	else if (isMobileOrTablet()) {
		line = line1Tablet;
	}
	return (
		<section className={style.section} id={'novacity-block1-section'}>
			<ConstrainedBox boxClass={style.box}>
				<div className={style.wrapper}>
					<h1 className={cx(style.title, 'h1-novacity')}>
						Novacity
					</h1>
					<div className={style.textBlock}>
						<p className={'p-novacity'}>
							The Novacity is located in WebScapes - the world between the Blockchain and real life. It is meant to be the home for your new identities - the Novatars.
						</p>
					</div>
					<Button
						onClick={() => viewportScrollTo('novacity-block2-section')}
						size="medium"
						fontSize="small"
						elevation={false}
						width={145}
						height={64}
					>
						Explore
					</Button>
					<Lottie className={style.lottie} animationData={line} play loop={false} />
				</div>
			</ConstrainedBox>
		</section>
	);
};
