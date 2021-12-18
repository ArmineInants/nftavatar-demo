import React from 'react';
// import cx from 'classnames';

import style from 'components/pages/main/MainPreSale/Advantage/Advantages.module.scss';

import first from './components/Benefit1.png';
import second from './components/Benefit2.png';
import third from './components/Benefit3.png';
import fourth from './components/Benefit4.png';
// import box from './components/box-small.svg';
// import eclipse from 'static/images/MainPage/pre-sale-eclipse/eclipse-round.svg';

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
		name: 'aging technology for Avatars',
		info: 'Take part in the aging process on the blockchain, see how your baby avatar will turn into an adult.',
		image: first,
	},
	{
		name: '25K Unique ai generated Novatars',
		info: 'Each of the 25K Novatars has its unique facial traits, expressions, character and sometimes even profession.',
		image: second,
	},
	{
		name: 'Your own Avatar for social life ',
		info: 'Use your unique Novatar as your new identity on Social Networks and Metaverses.',
		image: third,
	},
	{
		name: 'Find your Meta identity',
		info: 'Find a Novatar that looks like you and has similar character, develop your meta-human that resembles yourself.',
		image: fourth,
	},
];

export const Advantages: React.FC = () => {
	return (
		<section className={style.section}>
			{/* <div className={style.eclipse} />  */}
			<ConstrainedBox>
				<div className={style.wrapper}>
					{/*<img src={eclipse} alt={''} className={style.eclipse} />*/}
					<div className={style.scrollWrapper}>
						<div className={style.content}>
							{ADVANTAGES.map((member, i) => (
								<div className={style.teamMember} key={i}>
									<div className={style.imgWrap}>
										<img
											className={style.teamMember__photo}
											src={member.image}
											alt={member.name}
										/>
									</div>

									<p className={style.teamMember__name}>{member.name}</p>
									<p className={style.teamMember__info}>{member.info}</p>
								</div>
							))}
						</div>
					</div>
				</div>
			</ConstrainedBox>
		</section>
	);
};
