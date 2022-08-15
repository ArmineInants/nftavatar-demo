import React from 'react';
import classNames from 'classnames';

import Image from 'components/common/Image';

import threeAdultsDesktop from '../components/three-adults_desktop.png';
import threeAdultsDesktop2x from '../components/three-adults_desktop@2x.png';
import threeAdultsDesktopWebp from '../components/three-adults_desktop.webp';
import threeAdultsDesktopWebp2x from '../components/three-adults_desktop@2x.webp';
import threeAdultsMobile from '../components/three-adults_mobile.png';
import threeAdultsMobile2x from '../components/three-adults_mobile@2x.png';
import threeAdultsMobileWebp from '../components/three-adults_mobile.webp';
import threeAdultsMobileWebp2x from '../components/three-adults_mobile@2x.webp';
import { ReactComponent as ChevronIcon } from '../components/chevron.svg';

import style from './WhyYourNovatar.module.scss';
import { isMobileWidth } from 'utils/responsive';

const WhyYourNovatar: React.FC<{ onClick: () => void; big?: boolean }> = ({ onClick, big }) => (
	<div
		className={classNames(style.whyYourNovatar, {
			[style.big]: big,
		})}
		onClick={onClick}
	>
		<Image
			alt="Novatar logo"
			className={style.logo}
			desktop={threeAdultsDesktop}
			desktop2x={threeAdultsDesktop2x}
			desktopWebp={threeAdultsDesktopWebp}
			desktopWebp2x={threeAdultsDesktopWebp2x}
			mobile={threeAdultsMobile}
			mobile2x={threeAdultsMobile2x}
			mobileWebp={threeAdultsMobileWebp}
			mobileWebp2x={threeAdultsMobileWebp2x}
			classNamePicture={style.picture}
		/>
		<div className={style.text}>
			{ isMobileWidth() ? 'Why your Novatar can become more' : 'Find out why your Novatar can become more'}
			<div className={style.secondRow}>
				<span className={style.accent}>valuable</span> than others?
				<ChevronIcon />
			</div>
		</div>
	</div>
);

export default WhyYourNovatar;
