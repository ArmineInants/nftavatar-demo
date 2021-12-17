import React from 'react';
import { observer } from 'mobx-react-lite';
import cx from 'classnames';
import { controller } from 'controllers/RootController';
import { Modal } from 'components/common/modal/Modal';
import { Button } from 'components/common/buttons/Button/Button';
import Eggs from 'static/images/reserveEggs.png';
import style from 'components/modals/congratsBuyEgg/ModalCongratsBuyEgg.module.scss';
import { TransactionWrapper } from 'components/pages/main/MainPreSale/VerifiedAddress/components/TransactionWrapper/TransactionWrapper';
import { getEtherscanUrl, getReplacedUrlById } from 'utils/url';
import { ERoute } from 'enum/route';

export const ModalCongratsBuyEgg: React.FC = observer(() => {
	const { isCongratsOpen, closeCongratsBuyEgg, congratsTransactionHash } = controller.home;
	const { walletId } = controller.currentUser;

	return (
		<Modal
			header={{
				type: 'image',
				content: Eggs,
				classNames: style.darkHeader,
			}}
			isSubmitEnabled={true}
			isOpened={isCongratsOpen}
			onCancel={closeCongratsBuyEgg}
			showSubmitButton={false}
			showCancelButton={false}
			classNames={[style.darkModal]}
			contentClassNames={[style.darkModalContent]}
			isDarkMode={true}
			isTransparentHeader={true}
		>
			<div className={style.congratsContent}>
				<h4
					className={cx(
						// 'accent-font-color',
						'headline-semi-small-font',
						style.congratsContent__title
					)}
				>
					<span>Congrats Dragon rider!</span>
				</h4>
				<p
					className={cx(
						'moon-font-color',
						'body-medium-font',
						style.congratsContent__description
					)}
				>
					<span>
						You have successfully reserved the Dragon Egg! Now you can check your
						reservation in your profile.
					</span>
				</p>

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
						buttonType="void"
						size="medium"
						fullWidth
						icon
						onClick={closeCongratsBuyEgg}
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
