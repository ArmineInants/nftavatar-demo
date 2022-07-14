import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';

import { isMobileWidth } from 'utils/responsive';
import { ERoute } from 'enum/route';
import Image from 'components/common/Image';
import { ExitIcon } from 'components/common/icons/ExitIcon';

import graffitiWallDesktop from '../images/graffiti-wall_desktop.png';
import graffitiWallDesktop2x from '../images/graffiti-wall_desktop@2x.png';
import graffitiWallDesktopWebp from '../images/graffiti-wall_desktop.webp';
import graffitiWallDesktop2xWebp from '../images/graffiti-wall_desktop@2x.webp';
import { ReactComponent as FullScreenIcon } from '../components/full-screen.svg';
import style from './GraffitiWall.module.scss';

export interface GraffitiWallProps {
	id?: string;
}

const GraffitiWall: React.FC<GraffitiWallProps> = ({ id }) => {
	const history = useHistory();

	const [isOpenedTooltip, setIsOpenedTooltip] = useState(!isMobileWidth());

	const goToGraffiti = () => {
		history.push(ERoute.Graffiti);
	};

	return (
		<div className={style.graffitiWall} id={id}>
			<div className={style.button}>
				<FullScreenIcon
					onClick={goToGraffiti}
					className={style.fullScreenIcon}
				/>
				{
					isOpenedTooltip && localStorage.getItem('graffity-btn') !== 'true' && (
						<div className={style.tooltip}>
							<p>GRAFFITI WALL</p>
							<p>Try to add your nickname!</p>
							<button onClick={() => {
								setIsOpenedTooltip(false);
								localStorage.setItem('graffity-btn', 'true')
							}}>
								<ExitIcon className={style.exit} />
							</button>
						</div>
					)
				}
			</div>
			<Image
				alt=""
				className={style.image}
				desktop={graffitiWallDesktop}
				desktop2x={graffitiWallDesktop2x}
				desktopWebp={graffitiWallDesktopWebp}
				desktopWebp2x={graffitiWallDesktop2xWebp}
			/>
		</div>
	);
};

export default GraffitiWall;
