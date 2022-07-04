import React from 'react';
import { observer } from 'mobx-react-lite';

import { Modal } from 'components/common/modal/Modal';
import { Button } from 'components/common/buttons/Button/Button';
import { controller } from 'controllers/RootController';
import { isMobileWidth } from 'utils/responsive';
import { ReactComponent as Discord } from 'static/icons/Socials/box/discord.svg';
import { DISCORD_LINK } from 'constants/socials';

import style from './AddGraffiti.module.scss';

const AddGraffiti: React.FC = observer(() => {
	const {
		isAddGraffiti,
		closeAddGraffiti,
	} = controller.registration;
	const buttonWidth = isMobileWidth() ? 328 : 311;

	return (
		<Modal
			header={{
				type: 'text',
				content: 'LEAVE YOUR MARK HERE!',
			}}
			isOpened={isAddGraffiti}
			onCancel={closeAddGraffiti}
			contentClassNames={[style.modalContent]}
			description="Submit your graffiti idea on our Discord and we'll post it with your nickname."
			isNew
			maxWidth="391px"
		>
			<Button
				buttonType="default"
				heightToWidth="xthin"
				height={48}
				width={buttonWidth}
				classNames={[style.button]}
				to={DISCORD_LINK}
				icon={{
					component: (
						<Discord className={style.icon} />
					),
					side: 'left',
					gap: 8,
				}}
			>
				go to our discord
			</Button>
		</Modal>
	);
});

export default AddGraffiti;
