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
		name: '25K Unique ai generated Novatars',
		info: 'Each of the 25K Novatars has its unique facial traits, expressions, character and sometimes even profession',
		image: first,
	},
	{
		name: 'aging technology for Avatars',
		info: 'Make a choice to launch the aging process on the blockchain, reveal the adult version of your baby avatar',
		image: second,
	},
	{
		name: 'Your own Avatar for social life',
		info: 'Novatars can act as NFT profile pics on social networks. Twitter recently announced about new feature allowing to use NFTs as avatars.',
		image: third,
	},
	{
		name: 'GAIN your Meta identity',
		info: 'Get your unique passing ticket into virtual life that has no boundaries',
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
