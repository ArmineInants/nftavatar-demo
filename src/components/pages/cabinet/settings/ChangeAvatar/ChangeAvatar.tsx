import React from 'react';
import { observer } from 'mobx-react-lite';

import { getAvatarIconImageUrl } from 'utils/url';
import { controller } from 'controllers/RootController';
import { Avatar } from 'components/common/Avatar/Avatar';
import styles from 'components/pages/cabinet/settings/ChangeAvatar/ChangeAvatar.module.scss';

export const ChangeAvatar: React.FC = observer(() => {
	const { openAvatarsModal } = controller.avatars;
	const { draftAvatarId } = controller.settings.form;

	return (
		<div className={styles.changeAvatar}>
			<Avatar
				className={styles.changeAvatarImage}
				wrapperClass={styles.changeAvatarImageWrapper}
				src={getAvatarIconImageUrl(draftAvatarId)}
				onClick={openAvatarsModal}
				elevation
			/>
		</div>
	);
});
