import React, { useEffect, useState } from 'react';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { Chat } from 'components/pages/arena/chat/Chat';
import { ContentLayout } from 'components/layout/contentLayout/ContentLayout';
import { Battles } from 'components/pages/arena/Battles/Battles';
import { UserDragons } from 'components/pages/arena/UserDragons/UserDragons';
import { ReadyFightDragons } from 'components/pages/arena/ReadyFightDragons/ReadyFightDragons';
import styles from 'components/pages/arena/Arena.module.scss';

// import { BattleResult } from 'components/pages/arena/BattleResult/BattleResult';
import { BattleInvite } from './battleInvite/BattleInvite';

import { InitTestBattleRequest } from 'components/pages/arena/InitTestBattleRequest';
import { isMobileOrTablet, isMobileWidth, isMoreThenMobileWidth } from 'utils/responsive';
import { WindowHandler } from 'components/utils/WindowHandler/WindowHandler';
import { EWindowEvent } from 'enum/windowEvents';

export const Arena: React.FC = () => {
	const [isShowChatOnMobile, setIsShowChatOnMobile] = useState<boolean>(false);

	useEffect(() => {
		checkHowShowChat();
	}, []);

	const checkHowShowChat = (): void => {
		if (isMobileOrTablet() && isMobileWidth()) {
			setIsShowChatOnMobile(true);
		}
		if (isMoreThenMobileWidth()) {
			setIsShowChatOnMobile(false);
		}
	};

	return (
		<>
			<WindowHandler event={EWindowEvent.resize} callback={checkHowShowChat} />
			<ConstrainedBox>
				<ContentLayout wrapperClass={styles.arena}>
					{/* TODO при интеграции инвайта на бой - переместить в правильное место. Пока верное расположение инвайта не известно */}
					<BattleInvite />
					{!isShowChatOnMobile && (
						<div className="hidden-mobile">
							<Chat />
						</div>
					)}

					<Battles />

					<UserDragons />

					<ReadyFightDragons />
				</ContentLayout>
				{isShowChatOnMobile && (
					<div className="show-mobile">
						<Chat isFixed />
					</div>
				)}

				<InitTestBattleRequest />
			</ConstrainedBox>
			{/* <BattleResult
				isCurrentUserWon
				dragon={{ name: 'Oleg', image: 'https://avatars.dicebear.com/api/bottts/789.svg' }}
				onCancel={() => console.info(123)}
				onLinkButton={() => console.info(656456457)}
			/> */}
		</>
	);
};
