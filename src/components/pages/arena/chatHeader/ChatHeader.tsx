import React from 'react';
import cx from 'classnames';
import style from 'components/pages/arena/chatHeader/ChatHeader.module.scss';
import { CloudIcon } from 'components/common/icons/chat/CloudIcon';
//import { controller } from 'controllers/RootController';
import { observer } from 'mobx-react-lite';
import { ExitIcon } from 'components/common/icons/ExitIcon';

export const ChatHeader: React.FC<{
	onClick?: () => void;
	onCrossIconClick: () => void;
	isShowedCrossIconOnMobile: boolean;
}> = observer(({ onClick, isShowedCrossIconOnMobile, onCrossIconClick }) => {
	//const { getCountOfMessages } = controller.chat;

	return (
		<div
			onClick={onClick}
			className={cx(style.chat__header, onClick && style['chat__header--clickable'])}
		>
			<div className={style.chat__header__leftSide}>
				<CloudIcon />
				<h6 className={style.chat__header__title}>Chat</h6>
				{/*{!!getCountOfMessages && (
					<div className={style.chat__header__newMessagesCount}>{getCountOfMessages}</div>
				)}*/}
			</div>
			{isShowedCrossIconOnMobile && (
				<div onClick={onCrossIconClick} className={style.chat__header__crossIcon}>
					<ExitIcon />
				</div>
			)}
		</div>
	);
});
