import React from 'react';
import 'react-toastify/dist/ReactToastify.css';
import { Toast } from 'components/common/Toast/Toast';
import { ModalUserRegistration } from 'components/modals/userRegistration/ModalUserRegistration';
import { ModalMetamaskInstructions } from 'components/modals/metamaskInstructions/ModalMetamaskInstructions';
import { ModalWithdrawalBalance } from 'components/modals/withdrawalBalance/ModalWithdrawalBalance';
import { ModalShare } from 'components/modals/share/ModalShare';
import { ModalDisableWallet } from 'components/modals/disableWallet/ModalDisableWallet';
import { ModalReportUser } from 'components/modals/reportUser/ModalReportUser';
import { ModalUserAvatars } from 'components/modals/userAvatars/ModalUserAvatars';
import { ModalVideo } from 'components/modals/video/ModalVideo';
import { Backdrop } from 'components/common/Loader/Backdrop/Backdrop';
import { InstallOtherBrowser } from 'components/modals/installOtherBrowser/InstallOtherBrowser';
import { WalletSelectionModal } from 'components/modals/walletSelection/WalletSelectionModal';
import { ModalReserveNovatar } from 'components/modals/reserveNovatar/ModalReserveNovatar';
import { ModalCongratsBuyNovatar } from 'components/modals/congratsBuyNovatar/ModalCongratsBuyNovatar';
import { ModalUserSettings } from 'components/modals/userSettings/ModalUserSettings';
import { ModalGallery } from 'components/modals/gallery/ModalGallery';
import { ModalTwitter } from 'components/modals/twitter/ModalTwitter';
import { ModalCongratsWishlist } from 'components/modals/congratsWishlist/ModalCongratsWishlist';
import { ModalMetamaskLocked } from 'components/modals/metamaskLocked/ModalMetamaskLocked';
import { ModalAndroidWalletAppWarning } from 'components/modals/androidWalletAppWarning/ModalAndroidWalletAppWarning';
import { ModalSubscriptionSuccessful } from 'components/modals/subscriptionSuccessful/ModalSubscriptionSuccessful';
import DownloadMathWallet from 'components/modals/DownloadMathWallet';
import { ModalTemplate } from 'components/modals/template/ModalTemplate';
import AddGraffiti from 'components/modals/AddGraffiti';

export const ModalNest: React.FC = () => {
	return (
		<div>
			<ModalUserRegistration />
			<ModalMetamaskInstructions />
			<ModalWithdrawalBalance />
			<ModalDisableWallet />
			<ModalReportUser />
			<ModalUserAvatars />
			<ModalVideo />
			<ModalGallery />
			<ModalShare />
			<InstallOtherBrowser />
			<WalletSelectionModal />
			<ModalReserveNovatar />
			<ModalCongratsBuyNovatar />
			<ModalUserSettings />
			<ModalTwitter />
			<AddGraffiti />
			<ModalCongratsWishlist />
			<ModalMetamaskLocked />
			<DownloadMathWallet />
			<ModalAndroidWalletAppWarning />
			<ModalSubscriptionSuccessful />
			<ModalTemplate />
			<Toast />
			<Backdrop />
		</div>
	);
};
