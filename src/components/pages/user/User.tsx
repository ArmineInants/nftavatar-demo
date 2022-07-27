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
	const { activeTab, setActiveTab } = controller.userProfile;
	return (
		<div className={style.profile__content__tabs}>
			<button
				className={cx(style.profile__content__tabs__tab, {
					[style.profile__content__tabs__tab_active]: activeTab === 1,
				})}
				onClick={() => setActiveTab(1)}
			>
				All Novatars
			</button>
			<button
				className={cx(style.profile__content__tabs__tab, {
					[style.profile__content__tabs__tab_active]: activeTab === 2,
				})}
				onClick={() => setActiveTab(2)}
			>
				Minted Novatars
			</button>
		</div>
	)
}

const UserProfileHeader = ({ isSelfProfile, reserved }) => {
	const text: string = isSelfProfile ? 'My Novatars' : 'Novatars'
	const count: string = !!reserved && isSelfProfile ? reserved : ''
	return (
		<h1 className={style.profile__content__title}>
			<span className={style.profile__content__title__text}>{text}</span>
			<span className={style.profile__content__title__count}>{count}</span>
		</h1>
	)
}

/**
 * Main Profile Page
 */
export const User: React.FC = observer(() => {
	const { userProfile, currentUser } = controller

	const {
		maximumNovatars,
		activeTab,
		avatars,
	} = userProfile;
	const {
		userState,
	} = currentUser;

	if (controller.userProfile.isPageNotFound()) {
		return <NotFound />;
	}

	const avatarCards = activeTab === 1 ? avatars : avatars.filter(avatar => !!avatar.mintedAt);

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
				<UserCard />

				<div className={style.profile__content}>
					<UserProfileTabs />
					<UserProfileHeader isSelfProfile={userProfile.isSelf} reserved={activeTab === 1 ? userState.reserved + userState.bought : userState.bought + userState.claimed} />

					{userProfile.isSelf && (
						<>
							{activeTab === 1 &&
								<p className={style.profile__content__description}>
									Here you will see all the bought Novatars, they will appear after the transaction completes of the blockchain. In case you will not see your Novatar immediately after claiming, buying or transforming it, please wait a bit or follow the status change of your transaction on the blockchain.
								</p>
							}

							<div className={style.profile__content__avatars}>
								<GetNewAvaCard />
								{avatarCards.map((ava, i) => <AvatarCard avatar = {ava} key={i} index={i + 1} />)}
								{avatarCards.length < maximumNovatars && range(maximumNovatars - avatarCards.length).map((_, i) => <AvatarCardStub key={i} />)}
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
