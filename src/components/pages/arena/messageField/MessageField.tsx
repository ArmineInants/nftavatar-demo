import React from 'react';
import { observer } from 'mobx-react-lite';
// import { controller } from 'controllers/RootController';
// import style from 'components/pages/arena/messageField/MessageField.module.scss';
// import { langService } from 'services/LangService';
// import { EChatConnectionStatus } from 'enum/chat';
// import cx from 'classnames';
// import { addPaddingForKeyboard, removePaddingForKeyboard } from 'utils/responsive';

export const MessageField: React.FC<{ isDisabled?: boolean; chatNode: HTMLDivElement | null }> =
	observer(({ isDisabled = false, chatNode }) => {
		return <></>;
		//const { chatConnectionStatus } = controller.chat;
		//const { textFieldValue, setTextFieldValue, sendMessage } = controller.chat.messageField;
		//const { isRegistered } = controller.currentUser;
		/*return (
			<div className={style.messageField}>
				<form
					onSubmit={(e) => {
						e.preventDefault();
						if (isDisabled) return;

						sendMessage();
					}}
				>
					<input
						className={cx(style.messageField__textField, 'body-small-font')}
						onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
							setTextFieldValue(e.target.value)
						}
						onFocus={() => addPaddingForKeyboard(chatNode)}
						onBlur={() => removePaddingForKeyboard(chatNode)}
						value={textFieldValue}
						placeholder={
							langService.getTranslationByPath('chat', 'messagePlaceholder') + '...'
						}
						disabled={
							!isRegistered() ||
							chatConnectionStatus !== EChatConnectionStatus.CONNECTED
						}
					/>
				</form>
			</div>
		);*/
	});
