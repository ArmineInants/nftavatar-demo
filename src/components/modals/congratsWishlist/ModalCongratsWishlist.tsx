import React from 'react';
import { observer } from 'mobx-react-lite';
import { Modal } from 'components/common/modal/Modal';
import { controller } from 'controllers/RootController';
import style from 'components/modals/congratsWishlist/ModalCongratsWishlist.module.scss';
import { Button } from 'components/common/buttons/Button/Button';
import { langService } from 'services/LangService';
import avatar from 'components/modals/congratsWishlist/components/congratsWishlist.png';

export const ModalCongratsWishlist: React.FC = observer(() => {
	const { isOpenedCongratsWishlistModal, closeCongratsWishlistModal } = controller.wallet;
	return (
		<Modal
			header={{
				type: 'text',
				content: '',
			}}
			isOpened={isOpenedCongratsWishlistModal}
			onCancel={closeCongratsWishlistModal}
			isSubmitEnabled={true}
			submitLabel={langService.getTranslationByPath('common', 'submit')}
			maxWidth={'464px'}
			showSubmitButton={false}
			showCancelButton={false}
			isRemovedBottomPadding
			showExitIcon={false}
		>
			<div className={style.content}>
				<div className={style.imgWrapper}>
					<img src={avatar} alt={''} />
				</div>
				<h3>Congratulations!</h3>
				<p>You will be contacted 15 minutes before the start of sales!</p>
				<div className={style.disableWallet__buttons}>
					<Button onClick={closeCongratsWishlistModal} size="medium" fontSize="small">
						Done
					</Button>
				</div>
			</div>
		</Modal>
	);
});
