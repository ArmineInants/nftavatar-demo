import React from 'react';
// import cx from 'classnames';

import style from 'components/pages/main/MainPreSale/OurTeam/OurTeam.module.scss';

import first from './components/1.png';
import second from './components/2.png';
import third from './components/3.png';
import fourth from './components/4.png';

// import { ReactComponent as TwitterIoon } from 'static/icons/Socials/dark/twitter.svg';

// import { langService } from 'services/LangService';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';

type TTeamMember = {
	name: string;
	info: string;
	image: string;
};

const TEAM_MEMBERS: TTeamMember[] = [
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

export const OurTeam: React.FC = () => {
	return (
		<section className={style.section}>
			<ConstrainedBox>
				<div className={style.wrapper}>
					<div className={style.content}>
						{TEAM_MEMBERS.map((member, i) => (
							<div className={style.teamMember} key={i}>
								<img
									className={style.teamMember__photo}
									src={member.image}
									alt={member.name}
								/>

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
