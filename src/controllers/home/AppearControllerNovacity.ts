import { makeAutoObservable } from 'mobx';
import { elementCenterInViewport, elementInViewport, viewportScrollTo } from 'utils/viewport';
import styleGens from 'components/pages/main/MainPreSale/Gens/Gens.module.scss';
import styleLayout from 'components/pages/main/MainNovacity/layout/NovacityLayoutAnimations.module.scss';
import styleBlock1 from 'components/pages/main/MainNovacity/NovacityMainBlock/NovacityMainBlock.module.scss';
import styleBlock2 from 'components/pages/main/MainNovacity/NovacityAboutBlock/NovacityAboutBlock.module.scss';
import styleBlock5 from 'components/pages/main/MainPreSale/AvatarReservation/AvatarReservation.module.scss';
import styleBlock6 from 'components/pages/main/MainNovacity/RoadmapNovacity/RoadmapNovacity.module.scss';
import styleGraffitiWall from 'components/pages/main/MainNovacity/FixedFooter/GraffitiWall/GraffitiWall.module.scss';
import styleSalesStatus from 'components/pages/main/MainNovacity/FixedFooter/SalesStatus/SalesStatus.module.scss';
import { isMobileWidth } from 'utils/responsive';
import throttle from 'lodash/throttle';

const backgroundBlocks: any = {
	block1Left: {ids: ['novacity-block1-left', 'graffityBtn'], pairBlockId: 'novacity-block1-right'},
	block1Right: {ids: ['novacity-block1-right'], pairBlockId: 'novacity-block1-left'},
	block2Left: {ids: ['novacity-block2-left'], pairBlockId: 'novacity-block2-right'},
	block2Right: {ids: ['novacity-block2-right'], pairBlockId: 'novacity-block2-left'},
	block3: {ids: ['novacity-block3', 'novacity-block3-section', 'cat'], pairBlockId: 'novacity-block3-section', checkFunction: elementInViewport },
};

interface sectionProps {
	id: string;
	style?: any;
	useFirst?: boolean;
	useOnce?: boolean;
};

const elementsInLayout = ['flyingHouse', 'airship', 'train'];
const sections : sectionProps[] = [
	{
		id: 'novacity-block1-section',
		style: styleBlock1,
		useFirst: true,
	},
	{
		id: 'novacity-block2-section',
		style: styleBlock2,
	},
	{
		id: 'novacity-block3-section',
	},
	{
		id: 'genes',
		style: styleGens,
		useOnce: true,
	},
	{
		id: 'avatar-reservation',
		style: styleBlock5,
	},
	{
		id: 'roadmap-novacity',
		style: styleBlock6,
	},
];

export class NovacityAppearController {
	isFirstLoad = true;

	constructor() {
		makeAutoObservable(this);
	}

	init = (): void => {
		this.isFirstLoad = true;
		setTimeout(() => this.definePresentation(), 50);
		window.addEventListener('scroll', this.definePresentation);
	};

	leave = (): void => {
		window.removeEventListener('scroll', this.definePresentation);
	};


	definePresentation = throttle((): void => {
		const graffityBtn = document.getElementById('graffityBtn');
		const footer = document.getElementById('footer');
		const avatarReservation = document.getElementById('avatar-reservation');

		const targetBounding = graffityBtn?.getBoundingClientRect() || { top: 0 }
		if (graffityBtn && !elementInViewport(graffityBtn, { top: -80 })
				&& !elementInViewport(footer)
				&& targetBounding.top < 0) {
			this.setClass('short-graffiti-wall', styleGraffitiWall, ['appeared']);
		} else {
			this.removeClass('short-graffiti-wall', styleGraffitiWall, ['appeared']);
		}

		if (!elementInViewport(avatarReservation) && !elementInViewport(footer)) {
			this.setClass('sales-status', styleSalesStatus, ['appeared']);
		} else {
			this.removeClass('sales-status', styleSalesStatus, ['appeared']);
		}

		for (const blockId in backgroundBlocks) {
			const block = backgroundBlocks[blockId].ids;
			const element = document.getElementById(block[0]);
			const pairElement = document.getElementById(backgroundBlocks[blockId].pairBlockId);
			const viewportCheckFunction = backgroundBlocks[blockId].checkFunction || elementCenterInViewport;
			if ((isMobileWidth() && element && elementInViewport(element)) || (!isMobileWidth() && element && pairElement && (viewportCheckFunction(element) || viewportCheckFunction(pairElement)))) {
				for (const id of block) {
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
			if (element && elementInViewport(element)) {
				this.setClass(id, styleLayout, ['appeared']);
			} else if (element) {
				this.removeClass(id, styleLayout, ['appeared']);
			}
		}

		for (const section of sections) {
			const element = document.getElementById(section.id);
			if (element && section.style) {
				if (elementInViewport(element, { top: -80 })) {
					this.setClass(section.id, section.style, [`appeared${section.useFirst && this.isFirstLoad ? '-first' : ''}`]);
					if (section.useFirst && this.isFirstLoad) {
						this.isFirstLoad = false;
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

	setSalesStatusAppeared = () => {
		this.setClass('sales-status', styleSalesStatus, ['appeared'])
	}

	scrollIntoView = (elementId: string) => {
		viewportScrollTo(elementId);
	};
}
