import React from 'react';

import style from 'components/pages/main/MainPreSale/DragonWithEgg/DragonWithEgg.module.scss';

import Background from './components/Drakon 2.svg';

import { magnify } from 'components/utils/ZoomTool/ZoomTool';

export const DragonWithEgg: React.FC = () => {
	return (
		<div className={style.dragonWithEgg}>
			<img
				id="dragonWithEgg"
				alt=""
				src={Background}
				onLoad={() => magnify('dragonWithEgg', 3)}
			/>
		</div>
	);
};
