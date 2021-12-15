import React from 'react';
// import cx from 'classnames';

import style from 'components/pages/main/MainPreSale/Partner/Partner.module.scss';

import pogba from './components/pogba.jpg';
import pogbaMob from './components/pogba-mobile.jpg';
import insta from './components/insta.svg';
import twitter from './components/twitter.svg';

// import { ReactComponent as TwitterIoon } from 'static/icons/Socials/dark/twitter.svg';

// import { langService } from 'services/LangService';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import UnderlineImg from '../DragonsUniverse/components/underline.svg';
import { GradientText } from 'components/common/GradientText/GradientText';

export const Partner: React.FC = () => {
	return (
		<section className={style.section}>
			<ConstrainedBox boxClass={style.box}>
				<div className={style.wrapper}>
					<div className={style.titleBlock}>
						<h1 className={style.title}>
							Partnering with <GradientText>Paul Pogba</GradientText>
						</h1>
						<h1 className={style.subtitle}>
							<span>"Father of Dragons"</span>
							<img src={UnderlineImg} alt="" />
						</h1>
					</div>
					<div className={style.socials}>
						<a
							href={'https://www.instagram.com/p/CWOVIbBJTEp/?utm_medium=copy_link'}
							target={'_blank'}
							className={style.social}
							rel="noreferrer"
						>
							<img src={insta} alt="" width={'18.4'} height={'18.4'} />
							<span>50M followers</span>
						</a>
						<a
							href={'https://twitter.com/paulpogba'}
							target={'_blank'}
							className={style.social}
							rel="noreferrer"
						>
							<img src={twitter} alt="" width={'18.4'} height={'18.4'} />
							<span>10M followers</span>
						</a>
					</div>
					<picture>
						<source srcSet={pogba} media="(min-width: 768px)" />
						<img src={pogbaMob} alt="pogba" className={style.pogba} />
					</picture>
				</div>
			</ConstrainedBox>
		</section>
	);
};
