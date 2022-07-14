import React from 'react';
import { observer } from 'mobx-react-lite';

import { controller } from 'controllers/RootController';
import { viewportScrollTo } from 'utils/viewport';
import Image from 'components/common/Image';

import threeChildrenDesktop from '../images/three-children_desktop.png';
import threeChildrenDesktop2x from '../images/three-children_desktop@2x.png';
import threeChildrenDesktopWebp from '../images/three-children_desktop.webp';
import threeChildrenDesktop2xWebp from '../images/three-children_desktop@2x.webp';
import threeChildrenMintDesktop from '../images/three-children-pink_desktop.png';
import threeChildrenMintDesktop2x from '../images/three-children-pink_desktop@2x.png';
import threeChildrenMintDesktopWebp from '../images/three-children-pink_desktop.webp';
import threeChildrenMintDesktop2xWebp from '../images/three-children-pink_desktop@2x.webp';
import { ReactComponent as ChevronIcon } from '../components/chevron_16.svg';
import style from './SalesStatus.module.scss';
import cx from 'classnames';

export interface SalesStatusProps {
	id?: string;
}

const SalesStatus: React.FC<SalesStatusProps> = observer(({ id }) => {
	const {isPublicsaleDateNotExpired} = controller.home;
	const { activePhase } = controller.home.reserveController;

	const handleClick = () => {
		viewportScrollTo('avatar-reservation', 'smooth');
	};

	return (
		<button className={cx(style.salesStatus, !isPublicsaleDateNotExpired && style.salesStatusMint)} id={id} onClick={handleClick}>
			{isPublicsaleDateNotExpired ?
				<Image
					alt=""
					className={style.image}
					desktop={threeChildrenDesktop}
					desktop2x={threeChildrenDesktop2x}
					desktopWebp={threeChildrenDesktopWebp}
					desktopWebp2x={threeChildrenDesktop2xWebp}
				/>
			:
				<Image
					alt=""
					className={style.image}
					desktop={threeChildrenMintDesktop}
					desktop2x={threeChildrenMintDesktop2x}
					desktopWebp={threeChildrenMintDesktopWebp}
					desktopWebp2x={threeChildrenMintDesktop2xWebp}
				/>
			}
			<div className={style.phase}>
				{isPublicsaleDateNotExpired ? `Phase ${activePhase} is` : 'Mint is'}
				<div className={style.circle} />
				<div className={style.live}>
					live
				</div>
			</div>
			<div className={style.getYourNovatar}>
				{isPublicsaleDateNotExpired ? 'Get your Novatar' : 'Mint your Novatar' }
				<ChevronIcon
					className={style.icon}
				/>
			</div>
		</button>
	);
});

export default SalesStatus;
