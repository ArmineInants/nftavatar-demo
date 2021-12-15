import React from 'react';
import { observer } from 'mobx-react-lite';
import cx from 'classnames';
import { controller } from 'controllers/RootController';
import { Modal } from 'components/common/modal/Modal';
import { Avatar } from 'components/common/Avatar/Avatar';
import { getAvatarIconImageUrl } from 'utils/url';
import styles from 'components/modals/userAvatars/ModalUserAvatars.module.scss';
import CheckIcon from 'static/icons/Profile/CheckIcon.svg';
import { langService } from 'services/LangService';

export const ModalUserAvatars: React.FC = observer(() => {
	const {
		selectedAvatar,
		isOpenedAvatarsModal,
		chooseAvatar,
		closeAvatarsModal,
		setSelectedAvatar,
	} = controller.avatars;
	const { draftAvatarId } = controller.settings.form;

	return (
		<Modal
			maxWidth="max-content"
			header={{
				type: 'text',
				content: langService.getTranslationByPath('profile', 'settings', 'changeAvatar'),
			}}
			isOpened={isOpenedAvatarsModal}
			onSubmit={chooseAvatar}
			onCancel={closeAvatarsModal}
			submitLabel="Select"
			isSubmitEnabled
			showCancelButton
		>
			<ul className={styles['avatars__list']}>
				{[
					...new Array(30).fill(undefined).map((_, index) => (
						<li
							key={index}
							className={styles['avatars__item-wrapper']}
							onClick={() => setSelectedAvatar(index)}
							role="button"
							tabIndex={0}
						>
							<Avatar
								className={
									index ===
									(selectedAvatar !== undefined ? selectedAvatar : draftAvatarId)
										? styles['avatars__item--active']
										: styles['avatars__item']
								}
								src={getAvatarIconImageUrl(index)}
							/>
							<div
								className={cx(
									styles['avatars__check'],
									index ===
										(selectedAvatar !== undefined
											? selectedAvatar
											: draftAvatarId) && styles['active-check']
								)}
							>
								<img src={CheckIcon} alt="Check" />
							</div>
						</li>
					)),
				]}
			</ul>
		</Modal>
	);
});
