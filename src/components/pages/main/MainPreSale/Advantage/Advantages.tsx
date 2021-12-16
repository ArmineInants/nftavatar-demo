import React from 'react';
// import cx from 'classnames';

import style from 'components/pages/main/MainPreSale/Advantage/Advantages.module.scss';

import first from './components/Avatar-min.png';
import second from './components/Avatar-min.png';
import third from './components/Avatar-min.png';
import fourth from './components/Avatar-min.png';
import box from './components/box-small.svg';
import eclipse from 'static/images/MainPage/pre-sale-eclipse/eclipse-round.svg';

// import { ReactComponent as TwitterIoon } from 'static/icons/Socials/dark/twitter.svg';

// import { langService } from 'services/LangService';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';

type TAdvantages = {
	name: string;
	info: string;
	image: string;
};

const ADVANTAGES: TAdvantages[] = [
	{
		name: 'First aging NFT',
		info: 'Take part in the aging process on the blockchain, see how your baby Avatar will turn into an adult.',
		image: first,
	},
	{
		name: '20K Unique ai generated avatars',
		info: 'No equal Avatar, each of 20K have their unique vacial traits, expressions, character and even professions',
		image: second,
	},
	{
		name: 'Your own Avatar for social life',
		info: 'Use your unique Avatar as your new identity on Social Networks and our Novatar Metaverse.',
		image: third,
	},
	{
		name: 'Find your digital identity',
		info: 'Find an Avatar which looks like you and have similar character, develop your meta-human which resembles yourself.',
		image: fourth,
	},
];

export const Advantages: React.FC = () => {
	return (
		<section className={style.section}>
			{/* <div className={style.eclipse} />  */}
			<ConstrainedBox>
				<div className={style.wrapper}>
					<img src={eclipse} alt={''} className={style.eclipse} />
					<div className={style.content}>
						{ADVANTAGES.map((member, i) => (
							<div className={style.teamMember} key={i}>
								<div className={style.imgWrap}>
									<img
										className={style.teamMember__photo}
										src={member.image}
										alt={member.name}
									/>
									<img
										className={style.wrapBox}
										src={box}
										alt={member.name}
									/>
								</div>

								<p className={style.teamMember__name}>{member.name}</p>
								<p className={style.teamMember__info}>{member.info}</p>
							</div>
						))}
					</div>
				</div>
			</ConstrainedBox>
		</section>
	);
};
