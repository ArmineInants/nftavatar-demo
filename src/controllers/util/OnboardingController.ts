import { makeAutoObservable } from 'mobx';
import React from 'react';

import { controller, RootController } from 'controllers/RootController';
import { EDragonType } from 'interfaces/Dragon';
import { EDragonStatus } from 'enum/DragonStatus';

interface ITour {
	element: string;
	fixed?: boolean; //true, если елемент статичен
	title: string;
	description: string;
	mobileTopView?: boolean;
	circleCorrections: {
		left: number;
		top: number;
		width: number;
		height: number;
		isRectangular: boolean;
	};
	contentWrapperCorrections: {
		left: number;
		top: number;
	};
	action?: any;
}

export class OnboardingController {
	root: RootController;
	isVisible = false;
	element: HTMLElement | null = null;
	fixed? = false;
	width = 0;
	height = 0;
	top = 0;
	left = 0;
	right = 0;
	bottom = 0;
	mobileTopView? = false;
	circleCorrections = {
		left: 0,
		top: 0,
		width: 0,
		height: 0,
		isRectangular: false,
	};
	contentWrapperCorrections = {
		left: 0,
		top: 0,
	};
	title = '';
	description = '';
	step = {
		number: 0,
		of: 0,
	};
	contentWrapper: React.CSSProperties = {
		left: 0,
		top: 0,
		bottom: 0,
		position: 'absolute',
		right: undefined,
		width: undefined,
		maxWidth: undefined,
	};
	triangle = {
		left: 0,
		top: 0,
		rotate: 'rotate(90deg)',
	};

	constructor(root: RootController) {
		this.root = root;

		makeAutoObservable(this);
	}

	getCoordinates = (el: HTMLElement, fixed?: boolean) => {
		let coordinates = el.getBoundingClientRect();
		const bodyCoordinates = document.body.getBoundingClientRect();

		if (coordinates.top < 0) coordinates = el.getBoundingClientRect();

		this.width = coordinates.width;
		this.height = coordinates.height;
		this.top = coordinates.top - bodyCoordinates.top;
		this.left = coordinates.left;
		this.right = coordinates.right;
		this.bottom = coordinates.bottom - bodyCoordinates.top;

		if (!fixed) {
			window.scrollTo({
				top: coordinates.top - bodyCoordinates.top - 150,
				behavior: 'auto',
			});
		}

		const wrapperStyles = this.contentWrapperStyle(bodyCoordinates);

		this.contentWrapper = {
			left: wrapperStyles.left,
			top: wrapperStyles.top,
			bottom: wrapperStyles.bottom,
			position: wrapperStyles.position as 'sticky',
			right: wrapperStyles.right,
			width: wrapperStyles.width,
			maxWidth: wrapperStyles.maxWidth,
		};

		this.triangle = {
			top: wrapperStyles.triangleTop,
			left: wrapperStyles.triangleLeft,
			rotate: wrapperStyles.triangleRotate,
		};
	};

	private contentWrapperStyle = (bodyCoordinates: DOMRect) => {
		if (window.innerHeight - this.bottom + (this.top - 150) > 400) {
			// Если снизу достаточно места, отображаем снизу

			if (bodyCoordinates.width - this.left <= 380) {
				// Если елемент узкий и находится слишком справа на странице, что нет места для подсказки,
				// то она будет начинаться с правой стороны элемента и расширяться налево

				return {
					left: this.right - 370,
					top: this.bottom,
					bottom: undefined,
					triangleLeft: 370 - 40,
					triangleTop: -10,
					triangleRotate: 'rotate(90deg)',
				};
			}

			if (bodyCoordinates.width - this.left > 380) {
				// Если справа есть достаточно места, то подсказка будет отображаться
				// с левой стороны подсказки и расширяться вправо

				return {
					left: this.left,
					top: this.bottom,
					bottom: undefined,
					triangleLeft: 40,
					triangleTop: -10,
					triangleRotate: 'rotate(90deg)',
				};
			}
		}

		if (window.innerHeight - this.bottom + (this.top - 150) <= 400) {
			// Если снизу нет места для подсказки (примерно 400px)

			if (
				bodyCoordinates.width - this.right > 380 &&
				window.innerHeight - this.bottom + (this.top - 150) > 400 - this.height
			) {
				//Если недостачно места слева, отображаем справа

				return {
					left: this.left + this.width,
					top: this.top,
					bottom: undefined,
					triangleLeft: -7,
					triangleTop: 20,
					triangleRotate: 'rotate(0deg)',
				};
			} else if (
				this.left >= 380 &&
				window.innerHeight - this.bottom + (this.top - 150) > 400 - this.height
			) {
				// Если достаточно места слева, отображаем слева

				return {
					left: this.left - 380,
					top: this.top,
					bottom: undefined,
					triangleLeft: 370,
					triangleTop: 20,
					triangleRotate: 'rotate(180deg)',
				};
			}

			if (this.top - (this.top - 150) > 500) {
				// Если достаточно места сверху

				if (bodyCoordinates.width - this.left <= 380) {
					// Если елемент узкий и находится слишком справа на странице, что нет места для подсказки,
					// то она будет начинаться с правой стороны элемента и расширяться налево

					return {
						left: this.right - 370,
						top: this.top - 250,
						triangleLeft: 370 - 40,
						triangleTop: 0,
						triangleRotate: 'rotate(270deg)',
					};
				}

				if (bodyCoordinates.width - this.left > 380) {
					// Если справа есть достаточно места, то подсказка будет отображаться
					// с левой стороны подсказки и расширяться вправо

					return {
						left: this.left,
						top: this.top - 250,
						triangleLeft: 40,
						triangleTop: 0,
						triangleRotate: 'rotate(270deg)',
					};
				}
			}
		}

		// В любом другом случае подсказка отображается как на мобильном
		return {
			left: 0,
			top: undefined,
			bottom: 0,
			position: 'fixed',
			right: 0,
			width: '100%',
			maxWidth: 'unset',
			triangleLeft: 40,
			triangleTop: -10,
			triangleRotate: 'rotate(90deg)',
		};
	};

	private nextTipPromiseResolve = (value: unknown) => {
		return;
	};

	private nextTip = () => {
		return new Promise((resolve) => {
			const playButtonClick = function () {
				resolve('resolved');
			};

			this.nextTipPromiseResolve = resolve;

			const nextTipButton = document.getElementById('nextTipButton');

			nextTipButton && nextTipButton.addEventListener('click', playButtonClick);
		});
	};

	startTour = async (tour: ITour[]): Promise<void> => {
		this.isVisible = true;
		this.step.of = tour.length;

		for (let i = 0; i < tour.length; i++) {
			if (!this.isVisible) return;

			this.step.number = i + 1;

			this.title = tour[i].title;
			this.description = tour[i].description;

			this.mobileTopView = tour[i].mobileTopView;
			this.circleCorrections = tour[i].circleCorrections;
			this.contentWrapperCorrections = tour[i].contentWrapperCorrections;

			tour[i].action && tour[i].action();

			window.scrollTo({
				top: 0,
			});

			document.ontouchmove = (e) => e.preventDefault();

			this.element = document.getElementById(tour[i].element);
			this.fixed = tour[i].fixed;

			if (!this.element) {
				this.endTour();
				return;
			}

			this.getCoordinates(this.element, this.fixed);

			const getCoordinatesFunction = () => {
				this.element = document.getElementById(tour[i].element);
				if (this.width === 0 || this.height === 0 || !this.element) {
					this.endTour();
					return;
				}
				this.getCoordinates(this.element, this.fixed);
			};
			document.onload = getCoordinatesFunction;

			window.addEventListener('scroll', getCoordinatesFunction, false);

			window.addEventListener('resize', getCoordinatesFunction, false);

			await this.nextTip();

			window.removeEventListener('scroll', getCoordinatesFunction, false);

			window.removeEventListener('resize', getCoordinatesFunction, false);
		}

		this.endTour();
	};

	endTour = (): void => {
		this.isVisible = false;
		this.element = null;
		document.ontouchmove = (e) => true;

		this.nextTipPromiseResolve('resolved');
	};

	startButtonOnboarding = async (): Promise<void> => {
		const userHadMainOnboarding = controller.storage.getItem('main-onboarding');

		if (!this.root.currentUser.isRegistered() && !userHadMainOnboarding && !this.isVisible) {
			controller.storage.setItem('main-onboarding', 'check');
			await this.startTour([
				{
					element: 'header_start_button',
					fixed: true,
					title: 'Beginning',
					description:
						'Press the "Start" button to authorize and join the community of dragon owners',
					circleCorrections: {
						top: -34,
						left: -5,
						height: 0,
						width: 0,
						isRectangular: false,
					},
					contentWrapperCorrections: {
						left: -15,
						top: 30,
					},
				},
			]);
		}
	};

	marketplaceFiltersOnboarding = async (): Promise<void> => {
		const userHadMarketplaceFiltersOnboarding = controller.storage.getItem(
			'marketplace-filters-onboarding'
		);
		if (!userHadMarketplaceFiltersOnboarding && !this.isVisible) {
			controller.storage.setItem('marketplace-filters-onboarding', 'check');
			await this.startTour([
				{
					element: 'dragon_smart_list_filter_container',
					fixed: false,
					title: 'Marketplace  navigations',
					description: 'Use the filters to find exactly the dragon you want',
					circleCorrections: {
						top: -10,
						left: -5,
						height: 20,
						width: 10,
						isRectangular: true,
					},
					contentWrapperCorrections: {
						left: 0,
						top: 15,
					},
				},
			]);
		}
	};

	breedDragonsOnboarding = async (): Promise<void> => {
		const userHadBreedOnboarding = controller.storage.getItem('breed-onboarding');

		if (!userHadBreedOnboarding && !this.isVisible) {
			controller.storage.setItem('breed-onboarding', 'check');
			await this.startTour([
				{
					element: 'dragon_pair_wrapper',
					fixed: false,
					title: 'Breeding process',
					description:
						"You can breed your dragons with each other or with other players' dragons. Select two dragons to start and a new dragon will be born!",
					circleCorrections: {
						top: 0,
						left: 0,
						height: 0,
						width: 0,
						isRectangular: true,
					},
					contentWrapperCorrections: {
						left: 0,
						top: 0,
					},
				},
			]);
		}
	};

	userBalanceOnboarding = async (): Promise<void> => {
		const userHadProfileOnboarding = controller.storage.getItem('profile-onboarding');

		if (
			!userHadProfileOnboarding &&
			!this.isVisible &&
			this.root.userProfile.isProfileWalletEqualCurrentUserWallet
		) {
			controller.storage.setItem('profile-onboarding', 'check');
			await this.startTour([
				{
					element: 'user_profile_balance',
					fixed: false,
					title: 'Profit',
					description:
						'Your dragon’s earnings are displayed here. For cashing out click on “Withdrew money”.',
					circleCorrections: {
						top: 0,
						left: 0,
						height: 0,
						width: 0,
						isRectangular: true,
					},
					contentWrapperCorrections: {
						left: 0,
						top: -10,
					},
				},
			]);
		}
	};

	dragonEarningsOnboarding = async (): Promise<void> => {
		const userHadDragonEarningsOnboarding = controller.storage.getItem(
			'dragon-earnings-onboarding'
		);

		if (!this.root.dragonPage) {
			return;
		}

		const { dragonId } = this.root.dragonPage;

		const dragon = await this.root.getDragon(dragonId);

		if (!dragon) {
			return;
		}

		if (
			!userHadDragonEarningsOnboarding &&
			[EDragonType.Legendary].includes(dragon?.type) &&
			!this.isVisible
		) {
			controller.storage.setItem('dragon-earnings-onboarding', 'check');
			await this.startTour([
				{
					element: 'dragon_card_total_earned',
					fixed: false,
					title: 'Dragon earnings',
					description: 'Dragons are moneymakers! Your earning are displayed here.',
					circleCorrections: {
						top: -25,
						left: -10,
						height: 50,
						width: 0,
						isRectangular: true,
					},
					contentWrapperCorrections: {
						left: 0,
						top: 15,
					},
				},
			]);
		}
	};

	dragonProfileActionsOnboarding = async (): Promise<void> => {
		const userHadDragonPageActionsOnboarding = controller.storage.getItem(
			'dragon-page-actions-onboarding'
		);

		if (!this.root.dragonPage) {
			return;
		}

		const { dragonId } = this.root.dragonPage;

		const dragon = await this.root.getDragon(dragonId);

		if (!dragon) {
			return;
		}

		if (
			!userHadDragonPageActionsOnboarding &&
			dragon.isUsersDragon() &&
			!this.isVisible &&
			dragon.status === EDragonStatus.None
		) {
			controller.storage.setItem('dragon-page-actions-onboarding', 'check');
			await this.startTour([
				{
					element: 'dragon_page_sell_button',
					fixed: false,
					title: 'Selling',
					description:
						'You can sell your dragon to other players. Press "Sell" button in case you\'d like to do it',
					circleCorrections: {
						top: -11,
						left: -10,
						height: 20,
						width: 20,
						isRectangular: true,
					},
					contentWrapperCorrections: {
						left: 0,
						top: 15,
					},
				},
				{
					element: 'dragon_page_breed_button',
					fixed: false,
					title: 'Breeding',
					description:
						'You can let other players to breed their dragons with yours for a fee. Press "Breed" button in case you\'d like to do it',
					circleCorrections: {
						top: -11,
						left: -5,
						height: 20,
						width: 10,
						isRectangular: true,
					},
					contentWrapperCorrections: {
						left: 0,
						top: 15,
					},
				},
				{
					element: 'dragon_page_go_to_arena',
					fixed: false,
					title: 'Go to arena',
					description:
						'You can place your dragons into arena and fight another players. Press "Go to arena" to do it',
					circleCorrections: {
						top: 0,
						left: -5,
						height: 0,
						width: 10,
						isRectangular: true,
					},
					contentWrapperCorrections: {
						left: 0,
						top: 15,
					},
				},
				{
					element: 'dragon_page_find_a_pair_button',
					fixed: false,
					title: 'Find a pair for your dragon',
					description:
						'If your dragon is not placed into arena or market, you can find a pair for him. Press "More" and select "Find a pair" to start',
					circleCorrections: {
						top: -11,
						left: -5,
						height: 20,
						width: 10,
						isRectangular: true,
					},
					contentWrapperCorrections: {
						left: 0,
						top: 15,
					},
				},
			]);
		}
	};

	sellDragonAuctionOnboarding = async (): Promise<void> => {
		const userHadAuctionOnboarding = controller.storage.getItem('auction-onboarding');

		if (!userHadAuctionOnboarding && !this.isVisible) {
			controller.storage.setItem('auction-onboarding', 'check');
			await this.startTour([
				{
					element: 'sell_dragon_sell_inputs_container',
					fixed: false,
					title: 'Auction',
					description:
						'To start the auction, you are setting three values. The price will change from "Start price" to "End price" during the "Duration" time. After the duration expires, the auction WILL NOT end authomatically, but the price will not change anymore. The auction ends when the dragon is removed from auction by you (it costs gas) or when another player agrees and buys/breeds the dragon',
					circleCorrections: {
						top: -10,
						left: -5,
						height: 20,
						width: 10,
						isRectangular: true,
					},
					contentWrapperCorrections: {
						left: 0,
						top: -10,
					},
				},
			]);
		}
	};

	putForSiringAuctionOnboarding = async (): Promise<void> => {
		const userHadAuctionOnboarding = controller.storage.getItem('auction-onboarding');

		if (!userHadAuctionOnboarding && !this.isVisible) {
			controller.storage.setItem('auction-onboarding', 'check');
			await this.startTour([
				{
					element: 'put_for_siring_sell_inputs_container',
					fixed: false,
					title: 'Auction',
					description:
						'To start the auction, you are setting three values. The price will change from "Start price" to "End price" during the "Duration" time. After the duration expires, the auction WILL NOT end authomatically, but the price will not change anymore. The auction ends when the dragon is removed from auction by you (it costs gas) or when another player agrees and buys/breeds the dragon',
					circleCorrections: {
						top: -10,
						left: -5,
						height: 20,
						width: 10,
						isRectangular: true,
					},
					contentWrapperCorrections: {
						left: 0,
						top: 15,
					},
				},
			]);
		}
	};

	arenaOnboarding = async (): Promise<void> => {
		const userHadArenaOnboarding = controller.storage.getItem('arena-onboarding');

		if (!userHadArenaOnboarding && !this.isVisible) {
			controller.storage.setItem('arena-onboarding', 'check');
			await this.startTour([
				{
					element: 'arena_user_dragons_wrapper',
					fixed: false,
					title: 'Your dragons',
					description:
						'Dragons put to Arena are displayed here. You can choose the dragons to fight with. The winner takes away the defeated dragon.',
					circleCorrections: {
						top: -10,
						left: -5,
						height: 20,
						width: 10,
						isRectangular: true,
					},
					contentWrapperCorrections: {
						left: 0,
						top: -25,
					},
				},
				{
					element: 'arena_ready_to_fight_dragons_wrapper',
					fixed: false,
					title: "Other players' fighters",
					description: "Other players' dragons available to fight are displayed here.",
					circleCorrections: {
						top: -10,
						left: -5,
						height: 20,
						width: 10,
						isRectangular: true,
					},
					contentWrapperCorrections: {
						left: 0,
						top: 0,
					},
				},
				{
					element: 'arena_active_battles_container',
					fixed: false,
					title: 'Watch fights',
					description: 'To watch dragons’ battles, click on “View start” and enjoy.',
					circleCorrections: {
						top: -10,
						left: -5,
						height: 20,
						width: 10,
						isRectangular: true,
					},
					contentWrapperCorrections: {
						left: 0,
						top: -25,
					},
				},
			]);
		}
	};

	guidesOnboarding = async (): Promise<void> => {
		const userHadGuidesOnboarding = controller.storage.getItem('guides-onboarding');
		const bodyWidth = document.body.getBoundingClientRect().width;

		if (bodyWidth <= 768) {
			if (
				this.root.currentUser.isRegistered() &&
				!userHadGuidesOnboarding &&
				!this.isVisible
			) {
				controller.storage.setItem('guides-onboarding', 'check');
				this.root.layout.setIsOpenedMenu(true);
				await this.startTour([
					{
						element: 'header-guides-button',
						fixed: true,
						title: 'Guides',
						description:
							'Find everything concerning CryptoDragons world and how to play basics.',
						mobileTopView: true,
						circleCorrections: {
							top: -45,
							left: -40,
							height: 30,
							width: 30,
							isRectangular: false,
						},
						contentWrapperCorrections: {
							left: -20,
							top: 0,
						},
					},
				]);
				this.root.layout.setIsOpenedMenu(false);
			}
		} else {
			if (
				this.root.currentUser.isRegistered() &&
				!userHadGuidesOnboarding &&
				!this.isVisible
			) {
				controller.storage.setItem('guides-onboarding', 'check');
				await this.startTour([
					{
						element: 'header-guides-button',
						fixed: true,
						title: 'Guides',
						description:
							'Find everything concerning CryptoDragons world and how to play basics.',
						circleCorrections: {
							top: -15,
							left: -10,
							height: 0,
							width: 0,
							isRectangular: false,
						},
						contentWrapperCorrections: {
							left: -15,
							top: 0,
						},
					},
				]);
			}
		}
	};
}
