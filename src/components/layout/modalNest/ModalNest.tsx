import React from 'react';
import 'react-toastify/dist/ReactToastify.css';
import { Toast } from 'components/common/Toast/Toast';
import { ModalUserRegistration } from 'components/modals/userRegistration/ModalUserRegistration';
import { ModalMetamaskInstructions } from 'components/modals/metamaskInstructions/ModalMetamaskInstructions';
import { ModalWithdrawalBalance } from 'components/modals/withdrawalBalance/ModalWithdrawalBalance';
import { ModalShare } from 'components/modals/share/ModalShare';
import { ModalDisableWallet } from 'components/modals/disableWallet/ModalDisableWallet';
import { ModalReportUser } from 'components/modals/reportUser/ModalReportUser';
// import { ModalDragonInventory } from 'components/modals/dragonInventory/ModalDragonInventory';
import { ModalUserAvatars } from 'components/modals/userAvatars/ModalUserAvatars';
import { ModalVideo } from 'components/modals/video/ModalVideo';
// import { ModalPutToArenaByPage } from 'components/modals/arenaConfirmations/ModalPutToArenaByPage';
// import { ModalPutToArenaByInventrory } from 'components/modals/arenaConfirmations/ModalPutToArenaByInventrory';
// import { ModalDragonReport } from 'components/modals/dragonReport/ModalDragonReport';
// import { ModalGiftDragon } from 'components/modals/giftDragon/ModalGiftDragon';
// import { ModalDragonsBattle } from 'components/modals/dragonsBattle/ModalDragonsBattle';
import { Backdrop } from 'components/common/Loader/Backdrop/Backdrop';
import { InstallOtherBrowser } from 'components/modals/installOtherBrowser/InstallOtherBrowser';
// import { ModalDragonProfile } from 'components/modals/dragonProfile/ModalDragonProfile';
// import { ModalActiveBattles } from 'components/modals/activeBattles/ModalActiveBattles';
// import { ModalBattleRequests } from 'components/modals/battleRequests/ModalBattleRequests';
// import { ModalGoToMarket } from 'components/modals/goToMarket/ModalGoToMarket';
// import { NoDragonsForArenaModal } from 'components/modals/noDragonsForArena/NoDragonsForArenaModal';
// import { Onboarding } from 'components/onboarding/Onboarding';
import { WalletSelectionModal } from 'components/modals/walletSelection/WalletSelectionModal';
// import { CookieConsent } from 'components/common/CookieConsent/CookieConsent';
import { ModalReserveEgg } from 'components/modals/reserveEgg/ModalReserveEgg';
import { ModalCongratsBuyEgg } from 'components/modals/congratsBuyEgg/ModalCongratsBuyEgg';
import { ModalUserSettings } from 'components/modals/userSettings/ModalUserSettings';
import { ModalGallery } from 'components/modals/gallery/ModalGallery';
import { ModalTwitter } from 'components/modals/twitter/ModalTwitter';
import { ModalCongratsWishlist } from 'components/modals/congratsWishlist/ModalCongratsWishlist';

export const ModalNest: React.FC = () => {
	return (
		<div>
			<ModalUserRegistration />
			<ModalMetamaskInstructions />
			<ModalWithdrawalBalance />
			<ModalDisableWallet />
			<ModalReportUser />
			{/* <ModalDragonInventory />
			<ModalDragonProfile /> */}
			<ModalUserAvatars />
			<ModalVideo />
			<ModalGallery />
			{/* <ModalDragonReport />
			<ModalPutToArenaByPage />
			<ModalPutToArenaByInventrory />
			<ModalGiftDragon />
			<ModalDragonsBattle />
			<ModalActiveBattles />
			<ModalBattleRequests />
			<ModalGoToMarket /> */}
			<ModalShare />
			<InstallOtherBrowser />
			{/* <NoDragonsForArenaModal /> */}
			<WalletSelectionModal />
			{/* <Onboarding /> */}
			<ModalReserveEgg />
			<ModalCongratsBuyEgg />
			<ModalUserSettings />
			<ModalTwitter />
			<ModalCongratsWishlist />

			{/* Toast container */}
			<Toast />

			<Backdrop />
			{/* <CookieConsent /> */}
		</div>
	);
};
