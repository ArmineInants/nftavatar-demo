import React from 'react';
import { observer } from 'mobx-react-lite';

import { controller } from 'controllers/RootController';
import Image from 'components/common/Image';

import threeChildrenDesktop from '../images/three-children_desktop.png';
import threeChildrenDesktop2x from '../images/three-children_desktop@2x.png';
import threeChildrenDesktopWebp from '../images/three-children_desktop.webp';
import threeChildrenDesktop2xWebp from '../images/three-children_desktop@2x.webp';
import { ReactComponent as ChevronIcon } from '../components/chevron_16.svg';
import style from './SalesStatus.module.scss';

export interface SalesStatusProps {
	id?: string;
}

const SalesStatus: React.FC<SalesStatusProps> = observer(({ id }) => {
	const { activePhase } = controller.home.reserveController;
	const { scrollIntoView } = controller.home.appearingNovacity;

	const handleClick = () => {
		scrollIntoView('avatar-reservation');
	};

	return (
		<button className={style.salesStatus} id={id} onClick={handleClick}>
			<Image
				alt=""
				className={style.image}
				desktop={threeChildrenDesktop}
				desktop2x={threeChildrenDesktop2x}
				desktopWebp={threeChildrenDesktopWebp}
				desktopWebp2x={threeChildrenDesktop2xWebp}
			/>
			<div className={style.phase}>
				Phase {activePhase} is
				<div className={style.circle} />
				<div className={style.live}>
					live
				</div>
			</div>
			<div className={style.getYourNovatar}>
				Get your Novatar
				<ChevronIcon
					className={style.icon}
				/>
			</div>
		</button>
	);
});

export default SalesStatus;
