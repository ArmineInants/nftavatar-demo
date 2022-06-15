import { makeAutoObservable } from 'mobx';
import { elementCenterInViewport, elementInViewportNew } from 'utils/viewport';
import styleGens from 'components/pages/main/MainPreSale/Gens/Gens.module.scss';
import styleLayout from 'components/pages/main/MainNovacity/layout/NovacityLayoutAnimations.module.scss';
import styleBlock1 from 'components/pages/main/MainNovacity/NovacityMainBlock/NovacityMainBlock.module.scss';
import styleBlock2 from 'components/pages/main/MainNovacity/NovacityAboutBlock/NovacityAboutBlock.module.scss';
import styleBlock5 from 'components/pages/main/MainPreSale/AvatarReservation/AvatarReservation.module.scss';
import styleBlock6 from 'components/pages/main/MainNovacity/RoadmapNovacity/RoadmapNovacity.module.scss';
import styleGraffitiWall from 'components/pages/main/MainNovacity/FixedFooter/GraffitiWall/GraffitiWall.module.scss';
import styleSalesStatus from 'components/pages/main/MainNovacity/FixedFooter/SalesStatus/SalesStatus.module.scss';
import { isMobileWidth } from 'utils/responsive';
import { throttle } from 'lodash';
import Scrollbar, { ScrollbarPlugin } from 'smooth-scrollbar';
import { Scrollbar as IScrollbar, Data2d } from 'smooth-scrollbar/src/interfaces/index';

const backgroundBlocks: any = {
	block1Left: {ids: ['novacity-block1-left', 'graffityBtn'], pairBlockId: 'novacity-block1-right'},
	block1Right: {ids: ['novacity-block1-right'], pairBlockId: 'novacity-block1-left'},
	block2Left: {ids: ['novacity-block2-left'], pairBlockId: 'novacity-block2-right'},
	block2Right: {ids: ['novacity-block2-right'], pairBlockId: 'novacity-block2-left'},
	block3: {ids: ['novacity-block3', 'novacity-block3-section', 'cat'], pairBlockId: 'novacity-block3-section', checkFunction: elementInViewportNew},
};

interface sectionProps {
	id: string;
	style?: any;
	useFirst?: boolean;
	useOnce?: boolean;
	lotties?: {elementId?: string; name: 'playLottie1' | 'playLottie2' | 'playLottie3' | 'playLottie4' | 'playLottie5' | 'playLottie6'; timeout: number}[];
};

const elementsInLayout = ['flyingHouse', 'airship', 'train'];
const sections : sectionProps[] = [
	{
		id: 'novacity-block1-section',
		style: styleBlock1,
		useFirst: true,
		lotties: [
			{
				name: 'playLottie1',
				timeout: 2000,
			},
		]
	},
	{
		id: 'novacity-block2-section',
		style: styleBlock2,
		lotties: [
			{
				elementId: 'novacity-block2-row1',
				name: 'playLottie2',
				timeout: 1000,
			},
			{
				elementId: 'novacity-block2-row2',
				name: 'playLottie3',
				timeout: 2000,
			},
		]
	},
	{
		id: 'novacity-block3-section',
		lotties: [
			{
				name: 'playLottie4',
				timeout: 1000,
			},
		]
	},
	{
		id: 'genes',
		style: styleGens,
		useOnce: true,
		lotties: [
			{
				name: 'playLottie5',
				timeout: 2000,
			},
		]
	},
	{
		id: 'avatar-reservation',
		style: styleBlock5,
		lotties: [
			{
				name: 'playLottie6',
				timeout: 2000,
			},
		],
	},
	{
		id: 'roadmap-novacity',
		style: styleBlock6,
	},
];

class LockDirectionPlugin extends ScrollbarPlugin {
	static pluginName = 'verticalOnly'
	static defaultOptions = {}

	transformDelta({x, y}: Data2d, _evt: Event): Data2d {
		const ax = Math.abs(x)
		const ay = Math.abs(y)
		return ay > ax ? {x: 0, y} : {x, y: 0}
	}
}

Scrollbar.use(LockDirectionPlugin);

export class NovacityAppearController {
	isFirstLoad = true;
	playLottie1 = false;
	playLottie2 = false;
	playLottie3 = false;
	playLottie4 = false;
	playLottie5 = false;
	playLottie6 = false;
	scrollbar: IScrollbar | undefined;

	constructor() {
		makeAutoObservable(this);
	}

	init = (): void => {
		this.isFirstLoad = true;
		this.definePresentation();
		setTimeout(() => {
			const main = document.getElementById('mainNovacity');
			if (main) {
				this.setClass('footer', styleLayout, ['appeared']);
				this.setClass('cityBG', styleLayout, ['appeared']);
				this.scrollbar = Scrollbar.init(main, { damping: 0.13 });
				this.definePresentation();
				this.scrollbar.addListener(this.definePresentation);
			}
		}, 50);
	};

	leave = (): void => {
		if (this.scrollbar) {
			this.scrollbar.removeListener(this.definePresentation);
			this.scrollbar.destroy();
		}
	};


	definePresentation = throttle((): void => {
		if (!this.scrollbar) {
			return;
		}

		const graffityBtn = document.getElementById('graffityBtn');
		const footer = document.getElementById('footer');
		const avatarReservation = document.getElementById('avatar-reservation');

		const targetBounding = graffityBtn?.getBoundingClientRect() || { top: 0 }
		if (graffityBtn && !elementInViewportNew(this.scrollbar, graffityBtn, { top: -80 })
				&& !elementInViewportNew(this.scrollbar, footer)
				&& targetBounding.top < 0) {
			this.setClass('short-graffiti-wall', styleGraffitiWall, ['appeared']);
		} else {
			this.removeClass('short-graffiti-wall', styleGraffitiWall, ['appeared']);
		}

		if (!elementInViewportNew(this.scrollbar, avatarReservation) && !elementInViewportNew(this.scrollbar, footer)) {
			this.setClass('sales-status', styleSalesStatus, ['appeared']);
		} else {
			this.removeClass('sales-status', styleSalesStatus, ['appeared']);
		}

		for (const blockId in backgroundBlocks) {
			const block = backgroundBlocks[blockId].ids;
			const element = document.getElementById(block[0]);
			const pairElement = document.getElementById(backgroundBlocks[blockId].pairBlockId);
			const viewportCheckFunction = backgroundBlocks[blockId].checkFunction || elementCenterInViewport;
			if ((isMobileWidth() && element && elementInViewportNew(this.scrollbar, element)) || (!isMobileWidth() && element && pairElement && (viewportCheckFunction(this.scrollbar, element) || viewportCheckFunction(this.scrollbar, pairElement)))) {
				for (const id of block) {
					if (id === 'novacity-block2-left') {
					}
					this.setClass(id, styleLayout, ['appeared']);
					this.removeClass(id, styleLayout, ['disappeared']);
				}
			} else if (element) {
				for (const id of block) {
					this.removeClass(id, styleLayout, ['appeared']);
					this.setClass(id, styleLayout, ['disappeared']);
				}
			}
		}

		for (const id of elementsInLayout) {
			const element = document.getElementById(id);
			if (element && elementInViewportNew(this.scrollbar, element)) {
				this.setClass(id, styleLayout, ['appeared']);
			} else if (element) {
				this.removeClass(id, styleLayout, ['appeared']);
			}
		}

		for (const section of sections) {
			const element = document.getElementById(section.id);
			if (element && section.style) {
				if (elementInViewportNew(this.scrollbar, element, { top: -80 })) {
					this.setClass(section.id, section.style, [`appeared${section.useFirst && this.isFirstLoad ? '-first' : ''}`]);
					if (section.useFirst && this.isFirstLoad) {
						this.isFirstLoad = false;
					}
				} else if(!section.useOnce) {
					this.removeClass(section.id, section.style, ['appeared', 'appeared-first']);
				}
			}
			if (section.lotties && section.lotties.length) {
				for (const lottie of section.lotties) {
					const elementForLottieVisibility = document.getElementById(lottie.elementId || section.id);
					if (elementForLottieVisibility && elementInViewportNew(this.scrollbar, elementForLottieVisibility)) {
						setTimeout(() => this[lottie.name] = true, lottie.timeout);
					}
				}
			}
		}
	}, 200);

	setClass = (nodeId: string, style: any, suffixes: string[]) => {
		const node = document.getElementById(nodeId);
		if (node) {
			for (const suffix of suffixes) {
				setTimeout(() => node.classList.add(style[`${nodeId}-${suffix}`]), 0);
			}
		}
	};

	removeClass = (nodeId: string, style: any, suffixes: string[]) => {
		const node = document.getElementById(nodeId);
		if (node) {
			for (const suffix of suffixes) {
				setTimeout(() => node.classList.remove(style[`${nodeId}-${suffix}`]), 0);
			}
		}
	};

	scrollIntoView = (elementId: string) => {
		setTimeout(() => {
			if (this.scrollbar) {
				const el = document.getElementById(elementId);
				if (!el) return;

				const headerHeight = 80;
				this.scrollbar.scrollIntoView(el, { offsetTop: headerHeight });

			}
		}, 100);
	};
}
