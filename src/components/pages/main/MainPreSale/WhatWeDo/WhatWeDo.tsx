import React from 'react';
import cx from 'classnames';

import style from 'components/pages/main/MainPreSale/WhatWeDo/WhatWeDo.module.scss';
import starFall1Svg from 'static/icons/MainPage/star-fall-1.svg';
import starFall2Svg from 'static/icons/MainPage/star-fall-2.svg';
import starFall3Svg from 'static/icons/MainPage/star-fall-3.svg';
import { langService } from 'services/LangService';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';

export const WhatWeDo: React.FC = () => {
	return (
		<ConstrainedBox>
			<div className={style.whatWeDoWrapper}>
				<div className={style.titleWrapper}>
					{/* <div className={style.eclipse} /> */}
					<img
						src={starFall1Svg}
						alt={''}
						className={cx(style.starFall, style.starFall__1, 'hidden-mobile')}
					/>
					<img
						src={starFall2Svg}
						alt={''}
						className={cx(style.starFall, style.starFall__2, 'hidden-mobile')}
					/>
					<img
						src={starFall3Svg}
						alt={''}
						className={cx(style.starFall, style.starFall__3, 'hidden-mobile')}
					/>
					<span className={style.text}>
						{langService.getTranslationByPath(
							'preSale',
							'MainPage',
							'WhatWeDo',
							'title'
						)}
					</span>
				</div>
				<div className={style.textWrapper}>
					<p>
						{langService.getTranslationByPath(
							'preSale',
							'MainPage',
							'WhatWeDo',
							'text',
							'1'
						)}
					</p>
				</div>
			</div>
		</ConstrainedBox>
	);
};
