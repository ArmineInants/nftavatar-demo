import React from 'react';
import { observer } from 'mobx-react-lite';
import { controller } from 'controllers/RootController';
import { Modal } from 'components/common/modal/Modal';
import style from 'components/modals/twitter/ModalTwitter.module.scss';
// import cx from 'classnames';
// import { map, range } from 'lodash';
// import { ReactComponent as ArrowIcon } from 'static/icons/ArrowRight.svg';
// import { ReactComponent as Box } from 'static/images/AvatarBox.svg';
import BG from './components/BG-image.png';
import BGTablet from './components/BG-tablet.png';
import BGMob from './components/BG-mob.png';
import Avatar from './components/Avatar-bordered.png';
// import dna from './components/dna.png';
// import link from './components/link.png';
import calendar from './components/calendar.png';
import { TWITTER_LINK } from 'constants/socials';
import arrow from './components/Arrow.svg';

// const pointsCount = 5;
export const ModalTwitter: React.FC = observer(() => {
	const { isOpenedTwitterModal, closeTwitterModal } = controller.home;

	return (
		<Modal
			maxWidth={`744px`}
			header={{
				type: 'custom',
				content: <></>,
			}}
			onCancel={() => {
				closeTwitterModal();
			}}
			isOpened={isOpenedTwitterModal}
			showCancelButton={false}
			classNames={[style['modalBox']]}
			frameless
		>
			<picture className={style.backgroundPicture}>
				<source srcSet={BGMob} media="(max-width: 767px)" />
				<source srcSet={BGTablet} media="(max-width: 1279px)" />
				<img src={BG} alt={'Meta Identity'} />
			</picture>
			<div className={style.content}>
				<div className={style.commentBlock}>
					<div className={style.commentBox}>
						Your NFT avatar <span>will be here</span>
					</div>
					<img src={arrow} alt={'Meta Identity'} />
				</div>
				<a className={style.follow} href={TWITTER_LINK} target={'_blank'} rel="noreferrer">
					Follow
				</a>
				<img src={Avatar} alt={'Meta Identity'} className={style.avatar} />
				<p className={style.title}>CaseyNFT</p>
				<p className={style.greyText}>@сasey_nft</p>
				<p className={style.description}>
					<span>
						NFT Art Collector & Enthusiast
						{/* <img src={dna} alt={'dna'} className={style.dna} width={18} height={18} /> */}
					</span>
					{/* <span>
						Join us{' '}
						<a href={'http://discord.gg/thenovatar'} target={'_blank'} rel="noreferrer">
							http://discord.gg/thenovatar
						</a>
					</span> */}
				</p>
				<p className={style.description}>
					{/* <span>
						<img
							src={link}
							alt={'Novatar'}
							className={style.link}
							width={16}
							height={17}
						/>
						<a href={'https://thenovatar.com/'} target={'_blank'} rel="noreferrer">
							thenovatar.com
						</a>
					</span> */}
					<span className={style.date}>
						<img
							src={calendar}
							alt={''}
							className={style.calendar}
							width={17}
							height={17}
						/>
						Joined December 2021
					</span>
				</p>
				{/* <img
					src={''}
					alt="novatar"
				/> */}
			</div>
		</Modal>
	);
});
