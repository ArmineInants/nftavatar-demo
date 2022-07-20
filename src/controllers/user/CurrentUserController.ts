import { makeAutoObservable } from 'mobx'

import { apiController, requestRefresh } from 'controllers/ApiController'
import { web3Controller } from 'controllers/Web3Controller'
import { RootController } from 'controllers/RootController'
import { UserSettingsController } from 'controllers/user/settings/UserSettingsController'

import { MESSAGE_TO_SIGN } from 'constants/constants'

import { getEntityUrl } from 'utils/url'

import { EEntityType } from 'enum/entity'
import { ERoute } from 'enum/route'

import { langService } from 'services/LangService'
import { selectedProviderStorage } from 'web3/SelectedProviderStorage'
import { getRefreshToken, IAuthTokens, setAuthTokens } from 'utils/axiosjwt'
import { AvatarModel } from 'models/avatar.model'
import range from 'lodash/range'

let i = 2
const tkn = []

export class CurrentUserController {
	protected root: RootController

	protected _mintedAvatars: AvatarModel[] = []

	protected _reservedAvatars: AvatarModel[] = []

	/** Calculate number of reserved ava's */
	private get _reservedCnt(): number {
		return this.userState.reserved - this.userState.claimed - this.userState.bought
	}

	public walletId: string | null = null

	public isRegistrationComplete = false

	public isAuthorized = false

	public isBlocked = false

	public nickname: string | null = null

	public userState: {
		bought: number
		claimed: number
		reserved: number
		tokens: number[]
	} = {
		bought: 0,
		claimed: 0,
		reserved: 0,
		tokens: [],
	}

	public avatarId: number | null = null

	public unreadTransactions = 0

	public balance: {
		currentEth: number | null
		totalEarned: number | null
		withdrawGasFee: number | null
	} = {
		currentEth: null,
		totalEarned: null,
		withdrawGasFee: null,
	}

	public get mintedAvatars(): AvatarModel[] {
		return this._mintedAvatars
	}

	public get reservedAvatars(): AvatarModel[] {
		return this._reservedAvatars
	}

	public get avatars(): AvatarModel[] {
		return this.mintedAvatars.concat(this.reservedAvatars)
	}

	public get hasMintedAva(): boolean {
		return !!this.userState.tokens.length
	}

	constructor(root: RootController) {
		this.root = root
		makeAutoObservable(this)
	}

	/**
	 * Update Avatar Instances with default scope (zero ID) to User Avatar Instances.
	 * If new one minted has detected, the first item with zero id will be replaced else pushed at
	 * the end of _avatarInstances
	 * @param ids
	 * @private
	 */
	private _updateMintedAvaList(ids: number[]): void {
		for(const id of ids) {
			let target: AvatarModel
			const ava = this.mintedAvatars.find(ava => ava.id === id)
			const firstReserved = this.reservedAvatars.find(ava => ava.id === 0)

			if (!!ava) {
				target = ava
			} else if (firstReserved) {
				firstReserved.updateState({ id })
				target = firstReserved
			} else {
				target = AvatarModel.create({ ...AvatarModel.defState, id })
				this._mintedAvatars.push(target)
			}

			target.update().then()
		}
	}

	/**
	 * @private
	 * Appends Avatar Instances with preset (ID) scope to User Avatar Instances
	 */
	private _updateReservedAvaList(): void {
		this._reservedAvatars = []
		const inst = AvatarModel.create({ ...AvatarModel.defState, id: 0 })
		range(this._reservedCnt).map(() => this._reservedAvatars.push(inst))
	}

	/**
	 * @public
	 * Provides group updates info for each avatar
	 */
	public async forceUpdateAvaInfo(tokens = this.userState.tokens): Promise<void> {
		if(!this.hasMintedAva) return

		const res = await apiController.getAvatarsInfo(tokens)

		res.forEach((data, ind) => {
			const ava = this.avatars.find(ava => ava.id === data.id)
			!!ava && ava.updateState(data)
		})
	}

	initWallet = () => {
		this.walletId = web3Controller.getCurrentWalletId()
	}

	init = async (withoutReset?: boolean): Promise<void> => {
		!withoutReset && this.reset()
		if (apiController.isUserLogged()) {
			await this.load()
		}
	}

	isRegistered = (): boolean => {
		return this.isRegistrationComplete && this.isAuthorized
	}

	sign = async (): Promise<void> => {
		if (!this.walletId) return

		const nonce: any = await apiController.getNonce(this.walletId)

		const sign = await web3Controller.signMessage(`${MESSAGE_TO_SIGN} (${nonce})`)

		await apiController.signUser(this.walletId, sign)
		await this.root.home.publicSaleController.refresh()
		if (web3Controller.selectedWeb3Provider === null) {
			throw new Error('provider is not selected')
		}
		selectedProviderStorage.setProvider(web3Controller.selectedWeb3Provider)
		this.root.analytics.sendEvent('login', {
			loginMethod: web3Controller.selectedWeb3Provider,
		})
		this.isAuthorized = true
	}

	reset = (): void => {
		this.isAuthorized = false
		this.isRegistrationComplete = false
		this.nickname = null
		this.walletId = null
		this.userState = {
			bought: 0,
			claimed: 0,
			reserved: 4,
			tokens: [],
		}
	}

	logout = async (goToMain = true): Promise<void> => {
		this.root.isGlobalLoading = true
		selectedProviderStorage.removeProvider()
		await web3Controller.resetControllerAndProvider()

		this.root.modal.closeAllModals()

		await apiController.logoutUser()
		await this.init()

		this.root.isGlobalLoading = false

		this.reset()
		this.root.registration.resetForm()
		this.root.settings.resetForm()

		//Чтобы подписка метамаска в приложении не открывалась после логаута
		this.root.storage.setItem('userLogout', 'true')

		goToMain && this.root.router.changePage(ERoute.Main)
	}

	checkIsUserRegistered = async (): Promise<boolean> => {
		if (!this.walletId) return false
		const isUserRegistered = await apiController.isUserRegistered(this.walletId)
		this.isAuthorized = true
		return isUserRegistered
	}

	refreshTokens = async (): Promise<void> => {
		const refreshToken = getRefreshToken()
		if (!refreshToken) return
		const tokens: IAuthTokens = (await requestRefresh(refreshToken)) as IAuthTokens
		setAuthTokens(tokens)
	}

	refreshUserData = async (): Promise<void> => {
		const user = await apiController.getUserSelf()

		if (!user) {
			await this.logout()
			return
		}

		const { walletAddress, nickname, avatarId, state } = user
		this.nickname = nickname
		this.avatarId = avatarId
		this.walletId = walletAddress

		// todo remove after test
		i++

		//@ts-ignore
		range(i).forEach(e=>tkn.push(e + 1))
		console.log(i, tkn)
		console.log({ ...state, tokens: tkn, claimed: i, reserved: 5 })
		this.userState = { ...state, tokens: tkn, claimed: i, reserved: 5 }


		this._updateMintedAvaList(this.userState.tokens)
		this._updateReservedAvaList()
	}

	load = async (): Promise<boolean> => {
		this.isAuthorized = true
		try {
			await this.refreshTokens()
			await this.refreshUserData()

			await Promise.all([this.root.getCosts(), this.root.withdrawal.getUserBalance()])
			const email = await apiController.getUserNewsletterEmail()

			this.isRegistrationComplete = true
			this.root.subscription.isUserSubscribed = !!email

			this.root.settings = new UserSettingsController(this.root)

			return true
		} catch (e) {
			await this.logout()
			return false
		}
	}

	startAction = async (preventRedirect?: boolean): Promise<boolean> => {
		this.walletId = web3Controller.getCurrentWalletId()

		if (!this.walletId) return false

		const isUserRegistered = await this.checkIsUserRegistered()

		if (!isUserRegistered) {
			this.root.registration.openRegistration()
			return false
		}

		await this.sign()
		await this.init()

		if (!preventRedirect && !this.root.preventRedirect) {
			this.root.router.changePage(getEntityUrl(EEntityType.USER, this.walletId))
		}

		return true
	}

	informIfBlocked = (): boolean => {
		if (this.isBlocked) {
			this.root.toast.makeToast(
				langService.getTranslationByPath('user', 'yourAccountBlocked'),
				'error'
			)
		}

		return this.isBlocked
	}

	checkAndTriggerAuth = async (errorMessage: string): Promise<boolean> => {
		if (!this.isRegistered() || !this.walletId) {
			this.root.toast.makeToast(errorMessage, 'error')

			await this.root.gameStartHandler()

			return false
		}

		return true
	}
}
