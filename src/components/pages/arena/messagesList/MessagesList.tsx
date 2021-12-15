import React from 'react';
import { observer } from 'mobx-react-lite';

// import style from 'components/pages/arena/messagesList/MessagesList.module.scss';
//
// import { Loader } from 'components/common/Loader/Loader';
// import { CloudIcon } from 'components/common/icons/chat/CloudIcon';
//
// import { Message } from 'components/pages/arena/message/Message';
// import { ArenaNoResults } from 'components/pages/arena/ArenaNoResults/ArenaNoResults';
//
// import { controller } from 'controllers/RootController';
// import { MessageController } from 'controllers/chat/MessageController';
//
// import { langService } from 'services/LangService';
//
// import { EChatConnectionStatus } from 'enum/chat';

export const MessagesList: React.FC<{ isLoading: boolean; isVisibleList: boolean }> = observer(
	({ isLoading, isVisibleList }) => {
		return null;
		/*const listNode = useRef<HTMLDivElement>(null);
		const {
			messages,
			resetNewMessagesCount,
			newMessagesCount,
			setScrollBottomOffset,
			scrollBottomOffset,
			chatConnectionStatus,
			setIsVisibleScrollButton,
		} = controller.chat;
		const { isRegistered } = controller.currentUser;

		useEffect(() => {
			if (!listNode.current) return;

			setScrollBottomOffset(
				listNode.current.scrollHeight - Math.abs(listNode.current.scrollTop)
			);

			listNode.current.scrollTo({
				top: -(listNode.current.scrollHeight - scrollBottomOffset),
				behavior: 'auto',
			});

			const scrollHandler = (e: any) => {
				const scrollHeight = e.target.scrollHeight;
				const scrollTop = e.target.scrollTop;
				if (scrollTop === 0) {
					resetNewMessagesCount();
					setIsVisibleScrollButton(false);
				} else {
					setIsVisibleScrollButton(true);
				}

				setScrollBottomOffset(scrollHeight - Math.abs(scrollTop));
			};
			listNode.current.addEventListener('scroll', scrollHandler);

			return () => {
				listNode.current?.removeEventListener('scroll', scrollHandler);
			};
		}, []);

		useEffect(() => {
			if (listNode.current) {
				setScrollBottomOffset(
					listNode.current.scrollHeight - Math.abs(listNode.current.scrollTop)
				);
			}
			if (listNode.current && listNode.current.scrollTop === 0 && isVisibleList)
				resetNewMessagesCount();
		}, [newMessagesCount]);

		useEffect(() => {
			if (listNode.current && listNode.current.scrollTop === 0 && isVisibleList)
				resetNewMessagesCount();
		}, [isVisibleList]);

		// const scrollToBottom = () => {
		// 	listNode.current?.scrollTo({
		// 		top: 0,
		// 		behavior: 'smooth',
		// 	});
		// };

		return (
			<div ref={listNode} className={style.messagesList}>
				{isLoading ? (
					<Loader />
				) : (
					<>
						{chatConnectionStatus === EChatConnectionStatus.ERROR ? (
							<ArenaNoResults
								icon={<CloudIcon width={48} height={48} color="#c0c0c0" />}
								title={langService.getTranslationByPath('errors', 'commonError')}
								subtitle={langService.getTranslationByPath('chat', 'reloadPage')}
							/>
						) : messages.length > 0 ? (
							messages.map((message: MessageController) => (
								<Message message={message} key={message.id} />
							))
						) : (
							<ArenaNoResults
								icon={<CloudIcon width={48} height={48} color="#c0c0c0" />}
								title={langService.getTranslationByPath('chat', 'noMessages')}
								subtitle={
									isRegistered()
										? langService.getTranslationByPath('chat', 'writeMessage')
										: langService.getTranslationByPath(
												'chat',
												'authForWriteMessage'
										  )
								}
							/>
						)}
					</>
				)}
			</div>
			// <div
			// 	className={cx(
			// 		style.messagesList__upButton,
			// 		isVisibleScrollButton && style['messagesList__upButton--active']
			// 	)}
			// 	onClick={scrollToBottom}
			// />
		);*/
	}
);
