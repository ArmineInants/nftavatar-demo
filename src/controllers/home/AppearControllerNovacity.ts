import { makeAutoObservable } from 'mobx';
import { elementInViewport, elementCenterInViewport } from 'utils/viewport';
// import styleGens from 'components/pages/main/MainPreSale/Gens/Gens.module.scss';
import styleLayout from 'components/pages/main/MainNovacity/layout/NovacityLayoutAnimations.module.scss';
import styleBlock1 from 'components/pages/main/MainNovacity/NovacityMainBlock/NovacityMainBlock.module.scss';
import styleBlock2 from 'components/pages/main/MainNovacity/NovacityAboutBlock/NovacityAboutBlock.module.scss';
import styleGraffitiWall from 'components/pages/main/MainNovacity/FixedFooter/GraffitiWall/GraffitiWall.module.scss';

const backgroundBlocks = {
	block1Left: ['novacity-block1-left', 'graffityBtn'],
	block1Right: ['novacity-block1-right'],
	block2Left: ['novacity-block2-left'],
	block2Right: ['novacity-block2-right'],
};

interface sectionProps {
	id: string;
	style: any;
	lotties?: {elementId?: string; name: 'playLottie1' | 'playLottie2' | 'playLottie3' | 'playLottie4' | 'playLottie5' | 'playLottie6'; timeout: number}[];
};

const elementsInLayout = ['flyingHouse', 'airship', 'train'];
const sections : sectionProps[] = [
	{
		id: 'novacity-block1-section',
		style: styleBlock1,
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
]

export class NovacityAppearController {
	isFirstLoad = true;
	playLottie1 = false;
	playLottie2 = false;
	playLottie3 = false;
	playLottie4 = false;
	playLottie5 = false;
	playLottie6 = false;
	constructor() {
		makeAutoObservable(this);
	}

	init = (): void => {
		this.definePresentation();
		window.addEventListener('scroll', this.definePresentation);
	};

	leave = (): void => {
		window.removeEventListener('scroll', this.definePresentation);
	};


	definePresentation = (): void => {

		const graffityBtn = document.getElementById('graffityBtn');

		if (graffityBtn && !elementInViewport(graffityBtn, { top: -80 })) {
			this.setClass('short-graffiti-wall', styleGraffitiWall, ['appeared']);
		} else {
			this.removeClass('short-graffiti-wall', styleGraffitiWall, ['appeared']);
		}

		for (const block of Object.values(backgroundBlocks)) {
			const element = document.getElementById(block[0]);
			if (element && elementCenterInViewport(element)) {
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
			if (element && elementInViewport(element)) {
				this.setClass(section.id, section.style, ['appeared']);
			} else if (element) {
				this.removeClass(section.id, section.style, ['appeared']);
			}
			if (section.lotties && section.lotties.length) {
				for (const lottie of section.lotties) {
					const elementForLottieVisibility = document.getElementById(lottie.elementId || section.id);
					if (elementForLottieVisibility && elementInViewport(elementForLottieVisibility)) {
						setTimeout(() => this[lottie.name] = true, 1000);
					}
				}
			}
		}
	};

	setClass = (nodeId: string, style: any, suffixes: string[]) => {
		const node = document.getElementById(nodeId);
		if (node) {
			for (const suffix of suffixes) {
				node.classList.add(style[`${nodeId}-${suffix}`]);
			}
		}
	};

	removeClass = (nodeId: string, style: any, suffixes: string[]) => {
		const node = document.getElementById(nodeId);
		if (node) {
			for (const suffix of suffixes) {
				node.classList.remove(style[`${nodeId}-${suffix}`]);
			}
		}
	};
}
