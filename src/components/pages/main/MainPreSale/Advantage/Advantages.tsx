import React from 'react';
import style from 'components/pages/main/MainPreSale/Advantage/Advantages.module.scss';

import first from './components/Benefit1.png';
import second from './components/Benefit2.png';
import third from './components/Benefit3.png';
import fourth from './components/Benefit4.png';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';

type TAdvantages = {
	name: string;
	info: string;
	image: string;
};

const ADVANTAGES: TAdvantages[] = [
	{
		name: 'Your own Avatar for social life',
		info: 'Novatars can act as NFT profile pics on social networks. Twitter has recently applied NFT profile picture integration to its platform.',
		image: third,
	},
	{
		name: 'aging technology for Avatars',
		info: 'The owner has the choice to  launch the aging process on the blockchain for revealing the adult version of the baby avatar.',
		image: second,
	},
	{
		name: '25K Unique ai generated Novatars',
		info: 'Each of the 25K Novatars has its unique facial traits, expressions, character and sometimes even profession.',
		image: first,
	},
	{
		name: 'Find your Meta identity',
		info: 'Novatars present the real life persona resembling diversity of human race, gender and sexual orientation. ',
		image: fourth,
	},
];

export const Advantages: React.FC = () => {
	return (
		<section className={style.section}>
			<ConstrainedBox>
				<div className={style.wrapper}>
					<div className={style.scrollWrapper}>
						<div className={style.content}>
							{ADVANTAGES.map((member, i) => (
								<div className={style.teamMember} key={i}>
									<div className={style.imgWrap}>
										<img
											className={style.teamMember__photo}
											src={member.image}
											alt={member.name}
											loading="lazy"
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
