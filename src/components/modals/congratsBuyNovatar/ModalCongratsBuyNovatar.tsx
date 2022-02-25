import React from 'react';
import { observer } from 'mobx-react-lite';
import cx from 'classnames';
import { controller } from 'controllers/RootController';
import { Modal } from 'components/common/modal/Modal';
import { Button } from 'components/common/buttons/Button/Button';
import style from 'components/modals/congratsBuyNovatar/ModalCongratsBuyNovatar.module.scss';
import { TransactionWrapper } from 'components/pages/main/MainPreSale/VerifiedAddress/components/TransactionWrapper/TransactionWrapper';
import { getEtherscanUrl, getReplacedUrlById } from 'utils/url';
import { ERoute } from 'enum/route';

export const ModalCongratsBuyNovatar: React.FC = observer(() => {
	const { isCongratsOpen, closeCongratsBuyNovatar, congratsTransactionHash } = controller.home;
	const { walletId } = controller.currentUser;

	return (
		<Modal
			header={{
				type: 'image',
				content: '',
				classNames: style.darkHeader,
			}}
			isSubmitEnabled={true}
			isOpened={isCongratsOpen}
			onCancel={closeCongratsBuyNovatar}
			showSubmitButton={false}
			showCancelButton={false}
			classNames={[style.darkModal]}
			contentClassNames={[style.darkModalContent]}
			isDarkMode={true}
			isTransparentHeader={true}
		>
			<div className={style.congratsContent}>
				<h4 className={cx('headline-semi-small-font', style.congratsContent__title)}>
					<span>CONGRATULATIONS</span>
				</h4>
				<p className={cx('body-medium-font', style.congratsContent__description)}>
					<span>
						You successfully bought your Novatar! Soon you will be able to mint it with
						your preferred gas charge.
					</span>
				</p>

				<a
					href={getEtherscanUrl(congratsTransactionHash || '')}
					target={'_blank'}
					className={style.transactionHashWrapper}
					rel="noreferrer"
				>
					<span>Transaction Details</span>
					<TransactionWrapper
						hash={
							congratsTransactionHash ||
							'0x699793d4a75806ab69f4737ec518c5616c96ef4dceb2262fa9738eccb3a076bd'
						}
					/>
				</a>

				<div className={style.actionWrapper}>
					<Button
						classNames={[style.congratsContent__button]}
						size="medium"
						fullWidth
						onClick={closeCongratsBuyNovatar}
						to={getReplacedUrlById(ERoute.User, walletId === null ? '' : walletId)}
						// to={getReplacedUrlById(ERoute.Main, walletId === null ? '' : walletId)}
					>
						Check profile
					</Button>
				</div>
			</div>
		</Modal>
	);
});
