import React, { useEffect, useRef, useState } from 'react';
import cx from 'classnames';
import style from 'components/pages/arena/chat/Chat.module.scss';
//import { MessagesList } from 'components/pages/arena/messagesList/MessagesList';
//import { MessageField } from 'components/pages/arena/messageField/MessageField';
import { observer } from 'mobx-react-lite';
//import { controller } from 'controllers/RootController';
//import { EChatConnectionStatus } from 'enum/chat';
import { ChatHeader } from 'components/pages/arena/chatHeader/ChatHeader';
import { WindowHandler } from 'components/utils/WindowHandler/WindowHandler';
import { EWindowEvent } from 'enum/windowEvents';
import { throttle } from 'lodash';
import { isMobileWidth } from 'utils/responsive';

export const Chat: React.FC<{ isFixed?: boolean; isForceHiddenList?: boolean }> = observer(
	({ isFixed, isForceHiddenList = false }) => {
		const chatRef = useRef<HTMLDivElement>(null);
		const [isOpened, setIsOpened] = useState<boolean>(false);
		const [isHidden, setIsHidden] = useState<boolean>(false);
		// const { chatConnectionStatus } = controller.chat;
		//const { isRegistered } = controller.currentUser;
		//const isInitNotStarted = chatConnectionStatus === EChatConnectionStatus.IDLE;

		useEffect(() => {
			const body = document.body;

			if (isOpened && isMobileWidth()) {
				body.classList.add('modal-open');
			} else {
				body.classList.remove('modal-open');
			}
		}, [isOpened]);

		const hiddenChatWhenScrollOnBottom = throttle((e: any): void => {
			const scrollTop = +e.target.scrollingElement.scrollTop;
			const clientHeight = +e.target.scrollingElement.clientHeight;
			const scrollHeight = +e.target.scrollingElement.scrollHeight;
			setIsHidden(Math.round(scrollTop + clientHeight) === scrollHeight);
		}, 120);

		return (
			<>
				{isFixed && (
					<WindowHandler
						event={EWindowEvent.scroll}
						callback={hiddenChatWhenScrollOnBottom}
					/>
				)}
				<div className={cx(style.chatWrapper, isOpened && style['chatWrapper--opened'])}>
					<div
						ref={chatRef}
						className={cx(
							style.chat,
							isFixed && style['chat--fixed'],
							isOpened && style['chat--opened'],
							isFixed && !isOpened && isHidden && style['chat--hidden']
						)}
					>
						<ChatHeader
							onClick={isFixed ? () => setIsOpened(!isOpened) : undefined}
							isShowedCrossIconOnMobile={isOpened && !!isFixed}
							onCrossIconClick={() => setIsOpened(false)}
						/>
						{/*<MessagesList
							isVisibleList={
								(!isFixed || (isFixed && isOpened)) && !isForceHiddenList
							}
							isLoading={
								chatConnectionStatus === EChatConnectionStatus.PENDING ||
								isInitNotStarted
							}
						/>*/}
						{/*{isRegistered() && (
							<MessageField
								isDisabled={
									chatConnectionStatus === EChatConnectionStatus.PENDING ||
									isInitNotStarted
								}
								chatNode={chatRef.current}
							/>
						)}*/}
					</div>
				</div>
			</>
		);
	}
);
