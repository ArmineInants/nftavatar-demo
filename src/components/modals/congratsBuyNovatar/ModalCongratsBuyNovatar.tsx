import React from 'react';
import { observer } from 'mobx-react-lite';
import cx from 'classnames';
import { controller } from 'controllers/RootController';
import { Modal } from 'components/common/modal/Modal';
import { Button } from 'components/common/buttons/Button/Button';
import style from 'components/modals/congratsBuyNovatar/ModalCongratsBuyNovatar.module.scss';
import { TransactionWrapper } from 'components/pages/main/MainPreSale/VerifiedAddress/components/TransactionWrapper/TransactionWrapper';
import { getEtherscanUrl } from 'utils/url';

export const ModalCongratsBuyNovatar: React.FC = observer(() => {
	const { isCongratsOpen, closeCongratsBuyNovatar, congratsTransactionHash } = controller.home;

	//TODO: incorrect implementation. the modal window should not check the status of other pages. there should be a clean redirect to the profile page, and the profile page itself should check and activate its state (possibly via react prehook)
	const onCheckProfile = () => {
		closeCongratsBuyNovatar();
		controller.currentUser.startAction();
	};

	return (
		<Modal
			header={{
				type: 'text',
				content: '',
			}}
			isSubmitEnabled={true}
			isOpened={isCongratsOpen}
			onCancel={closeCongratsBuyNovatar}
			showSubmitButton={false}
			showCancelButton={false}
			classNames={[style['modalBox']]}
			isDarkMode={true}
			isTransparentHeader={true}
			frameless
			maxWidth={'844px'}
		>
			<div className={style.congratsContent}>
				<div className={style.titleBlock}>
					<h4 className={cx('headline-semi-small-font', style.congratsContent__title)}>
						<span className={'accentText'}>CONGRATULATIONS</span>
					</h4>
					<p className={cx('body-medium-font', style.congratsContent__description)}>
						<span>
							You <span className={'accentText'}>successfully</span> bought your
							Novatar!
							<br />
							Soon you will be able to mint it with your{' '}
							<br className={'show-tablet'} />
							preferred gas charge.
						</span>
					</p>
				</div>

				<a
					href={getEtherscanUrl(congratsTransactionHash || '')}
					target={'_blank'}
					className={style.transactionHashWrapper}
					rel="noreferrer"
				>
					<span>Transaction Details</span>
					<TransactionWrapper hash={congratsTransactionHash || ''} />
				</a>

				<div className={style.actionWrapper}>
					<Button
						classNames={[style.congratsContent__button]}
						size="medium"
						onClick={onCheckProfile}
						height={64}
						width={203}
					>
						Check profile
					</Button>
				</div>
			</div>
		</Modal>
	);
});
