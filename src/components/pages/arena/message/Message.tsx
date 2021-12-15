import React from 'react';
import style from 'components/pages/arena/message/Message.module.scss';
import { MessageController } from 'controllers/chat/MessageController';

export const Message: React.FC<{ message: MessageController }> = ({ message }) => {
	return (
		<div className={style.message}>
			{message.author.avatar && (
				<img className={style.message__avatar} src={message.author.avatar} />
			)}
			<div className={style.message__content}>
				<span className={style.message__nickname}>{message.author.nickname}: </span>
				<span className={style.message__text}>{message.text}</span>
			</div>
		</div>
	);
};
