import React, { useRef } from 'react';
import cx from 'classnames';
import { observer } from 'mobx-react-lite';

import { controller } from 'controllers/RootController';
import { Modal } from 'components/common/modal/Modal';
import { TextField } from 'components/common/inputs/TextField/TextField';
import { Button } from 'components/common/buttons/Button/Button';
import { Loader } from 'components/common/Loader/Loader';
import styles from 'components/modals/giftDragon/ModalGiftDragon.module.scss';
import blackDragonImg from 'static/images/BlackDragon.png';
import { EAsyncState } from 'enum/async';
import { EWrapperStatus } from 'enum/wrapperStatus';
import { langService } from 'services/LangService';
import { addPaddingForKeyboard, removePaddingForKeyboard } from 'utils/responsive';

export const ModalGiftDragon: React.FC = observer(() => {
	const modalContentNode = useRef<HTMLDivElement>(null);
	const {
		walletId,
		username,
		giftDragonState,
		isOpenedGiftModal,
		closeGiftModal,
		giftDragon,
		onChangeWalletId,
		walletIdError,
	} = controller.giftDragon;

	const handleSubmit = (e: React.FormEvent): void => {
		e.preventDefault();
		giftDragon();
	};

	return (
		<Modal
			maxWidth="464px"
			header={{
				type: 'image',
				content: blackDragonImg,
				mobileTitle: langService.getTranslationByPath('giftDragon', 'title'),
			}}
			isOpened={isOpenedGiftModal}
			onCancel={closeGiftModal}
			showSubmitButton={false}
			showCancelButton={false}
		>
			<div ref={modalContentNode} className={styles['gift']}>
				<h4
					className={cx(
						styles['gift__title'],
						'accent-font-color',
						'headline-semi-small-font'
					)}
				>
					{langService.getTranslationByPath('giftDragon', 'title')}
				</h4>
				<p className={cx(styles['gift__desc'], 'primary-font-color', 'body-small-font')}>
					{langService.getTranslationByPath('giftDragon', 'walletAddress')}
				</p>
				<form onSubmit={handleSubmit}>
					<div className={styles['gift__input']}>
						<TextField
							value={walletId || ''}
							onChange={(e) => onChangeWalletId(e.target.value)}
							onFocus={() => addPaddingForKeyboard(modalContentNode.current)}
							onBlur={() => removePaddingForKeyboard(modalContentNode.current)}
							placeholder="e.g.: 0x7018ca88..."
							status={
								walletIdError !== '' ? EWrapperStatus.Error : EWrapperStatus.Default
							}
							disabled={giftDragonState === EAsyncState.PENDING}
							fullWidth
						/>
						{walletIdError && (
							<span className={cx(styles['gift__input-helptext'], 'body-micro-font')}>
								{walletIdError}
							</span>
						)}
					</div>
					<Button
						type="submit"
						buttonType="void"
						size="large"
						fontSize="large"
						classNames={[styles['gift__submit']]}
						disabled={
							walletId.length === 0 ||
							giftDragonState === EAsyncState.PENDING ||
							giftDragonState === EAsyncState.ERROR ||
							walletIdError !== ''
						}
						icon={
							giftDragonState !== EAsyncState.PENDING
								? true
								: {
										component: <Loader size={30} />,
										gap: 14,
										side: 'right',
										isDefaultSize: true,
								  }
						}
						fullWidth
					>
						{langService.getTranslationText(
							(path) => path('giftDragon', 'message'),
							(t) => t(username && walletId.length > 0 ? `to ${username}` : '')
						)}
					</Button>
					<Button
						type="button"
						onClick={closeGiftModal}
						elevation={false}
						size="medium"
						fullWidth
					>
						{langService.getTranslationByPath('common', 'cancel')}
					</Button>
				</form>
			</div>
		</Modal>
	);
});
