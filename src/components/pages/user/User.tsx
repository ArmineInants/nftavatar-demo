import React from 'react';
import cx from 'classnames';
import { observer } from 'mobx-react-lite';
import range from 'lodash/range';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { NotFound } from 'components/pages/notFound/NotFound';
import { Breadcrumbs } from 'components/common/Breadcrumbs/Breadcrumbs';
import { controller } from 'controllers/RootController';
import { ERoute } from 'enum/route';
import style from './User.module.scss';
import { SubscribeForUpdates } from 'components/pages/user/SubscribeForUpdates/SubscribeForUpdates'
import { UserCard } from './user.card'
import { AvatarCardStub, AvatarCard, GetNewAvaCard } from './avatar.card';


const UserProfileTabs = () => {
	return (
		<div className={style.profile__content__tabs}>
			<button
				className={cx(style.profile__content__tabs__tab, {
					[style.profile__content__tabs__tab_active]: true,
				})}
			>
				All Novatars
			</button>
			<button className={style.profile__content__tabs__tab}>
				Minted Novatars
			</button>
		</div>
	)
}

const UserProfileHeader = ({ isSelfProfile, reserved }) => {
	const text: string = isSelfProfile ? 'My Novatars' : 'Novatars'
	const count: string = !!reserved && isSelfProfile ? reserved : ''
	return (
		<h1 className={style.profile__content__title}> {text}
			<span className={style.profile__content__title__count}>{count}</span>
		</h1>
	)
}

/**
 * Main Profile Page
 */
export const User: React.FC = observer(() => {
	const { userProfile } = controller

	const {
		userState,
		maximumNovatars,
	} = userProfile

	if (controller.userProfile.isPageNotFound()) {
		return <NotFound />;
	}

	return (
		<ConstrainedBox>
			<Breadcrumbs
				crumbs={[
					{
						text: 'Home page',
						link: ERoute.Main,
					},
					{
						text: 'My profile',
					},
				]}
			/>
			<div className={style.profile}>
				{ userProfile.isSelf && <UserCard /> }

				<div className={style.profile__content}>
					<UserProfileTabs />
					<UserProfileHeader isSelfProfile={userProfile.isSelf} reserved={userState.reserved} />

					{userProfile.isSelf && (
						<>
							<p className={style.profile__content__description}>
								Here you will see all the bought Novatars, they will appear after
								the transaction completes on the blockchain. In case you will not
								see your Novatar immediately after buying it, please wait a bit or
								follow the status change of your transaction on the blockchain.
							</p>

							<div className={style.profile__content__avatars}>
								<GetNewAvaCard />
								{userProfile.avatars.map((ava, i) => <AvatarCard avatar = {ava} key={i}/>)}
								{range(maximumNovatars - userState.reserved).map((_, i) => <AvatarCardStub key={i} />)}
							</div>

							<div className={style.subscribeForUpdates}>
								<SubscribeForUpdates />
							</div>
						</>
					)}
				</div>
			</div>
		</ConstrainedBox>
	);
});
