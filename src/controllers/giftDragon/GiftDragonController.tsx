import { makeAutoObservable } from 'mobx';
import { debounce } from 'lodash';
import { EAsyncState } from 'enum/async';
import { web3Controller } from 'controllers/Web3Controller';
import { apiController } from 'controllers/ApiController';
import { RootController } from 'controllers/RootController';
import { langService } from 'services/LangService';
import { getReplacedUrlById } from 'utils/url';
import { ERoute } from 'enum/route';
import { handleWeb3Error } from 'utils/handleWeb3Error';

export class GiftDragonController {
	root: RootController;

	walletId = '';

	walletIdError = '';

	username = '';

	isOpenedGiftModal = false;

	giftDragonState: EAsyncState = EAsyncState.IDLE;

	constructor(root: RootController) {
		this.root = root;

		makeAutoObservable(this);
	}

	giftDragon = async (): Promise<void> => {
		if (!this.root.dragonPage) {
			return;
		}

		const { dragonId } = this.root.dragonPage;

		const dragon = this.root.getDragonFromStore(dragonId);

		if (!dragon) {
			return;
		}

		const walletId = this.walletId.toLowerCase().trim();

		const currentDragonUrl = getReplacedUrlById(ERoute.Dragon, dragonId);

		try {
			this.giftDragonState = EAsyncState.PENDING;
			dragon.isLockedByTransaction = true;
			await web3Controller.giftDragon(dragonId, walletId);
			this.giftDragonState = EAsyncState.SUCCESS;
			this.closeGiftModal();

			// if (this.root.router.currentPage === currentDragonUrl) {
			// 	this.root.router.changePage(
			// 		getReplacedUrlById(ERoute.User, this.root.currentUser.walletId || '')
			// 	);
			// }
		} catch (e: any) {
			if (e.code === 4001 || e.code === -32000) {
				this.giftDragonState = EAsyncState.IDLE;
				dragon.isLockedByTransaction = false;
				handleWeb3Error(e);
				return;
			}
			this.giftDragonState = EAsyncState.ERROR;
			this.walletIdError = langService.getTranslationByPath(
				'giftDragon',
				'invalidAddressError'
			);

			if (this.root.router.currentPage === currentDragonUrl) {
				dragon.isLockedByTransaction = false;
			}
		}
	};

	getUsernameByWalletId = debounce(async (): Promise<void> => {
		this.giftDragonState = EAsyncState.IDLE;

		if (!this.walletId) {
			this.username = '';
			return;
		}

		try {
			const data = await apiController.getUserInfoByWalletId(
				this.walletId.toUpperCase().trim()
			);
			this.username = data.data.nickname;
		} catch (e) {
			this.username = '';
		}
	}, 300);

	onChangeWalletId = async (value: string): Promise<void> => {
		const walletId = value.slice(0, 42);

		if (/^(0|0x[a-f0-9]{0,40})$/i.test(walletId) || walletId === '') {
			this.walletId = walletId;
		}

		this.walletIdError = '';
		this.username = '';

		if (
			this.root.currentUser.walletId?.toUpperCase().trim() ===
			this.walletId?.toUpperCase().trim()
		) {
			this.walletIdError = langService.getTranslationByPath(
				'giftDragon',
				'giftYourselfError'
			);
		}

		if (this.walletId.length === 42) {
			await this.getUsernameByWalletId();
		}
	};

	openGiftModal = (): void => {
		if (this.root.currentUser.isBlocked) {
			this.root.toast.makeToast(
				langService.getTranslationByPath('user', 'yourAccountBlocked'),
				'error'
			);
			return;
		}

		this.isOpenedGiftModal = true;
	};

	closeGiftModal = (): void => {
		this.isOpenedGiftModal = false;
		this.resetForm();
	};

	resetForm = (): void => {
		this.walletId = '';
		this.username = '';
		this.walletIdError = '';
		this.giftDragonState = EAsyncState.IDLE;
	};
}
