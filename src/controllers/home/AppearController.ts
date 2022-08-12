import { makeAutoObservable } from 'mobx';
import { elementInViewport } from 'utils/viewport';
import styleHowItWorks from 'components/pages/main/MainPreSale/HowItWorks/HowItWorks.module.scss';
import styleGens from 'components/pages/main/MainPreSale/Gens/Gens.module.scss';
import styleSpecialness from 'components/pages/main/MainPreSale/Specialness/Specialness.module.scss';

export class HomeAppearController {
	animationEnabled = true;
	isBuyBlockInView = false;
	isFirstLoad = true;
	constructor() {
		makeAutoObservable(this);
	}

	init = (): void => {
		this.definePresentation();
		if (this.animationEnabled) {
			window.addEventListener('scroll', () => this.definePresentation());
		}
	};

	leave = (): void => {
		window.removeEventListener('scroll', this.definePresentation);
	};

	definePresentation = (): void => {
		if (!this.animationEnabled) {
			this.removeClass('how-it-works-section', styleHowItWorks);
			this.removeClass('how-it-works-1', styleHowItWorks);
			this.removeClass('how-it-works-2', styleHowItWorks);
			this.removeClass('how-it-works-3', styleHowItWorks);
			this.removeClass('gens-left', styleGens);
			this.removeClass('gens-right', styleGens);
			this.removeClass('gens-bottom', styleGens);
			this.removeClass('specialness-section', styleHowItWorks);
			return;
		}
		const sectionHowItWorks = document.getElementById('how-it-works-section');
		const sectionGenes = document.getElementById('genes');
		const specialness = document.getElementById('specialness-section');
		const buyBlock = document.getElementById('avatar-reservation');
		if (sectionHowItWorks && elementInViewport(sectionHowItWorks)) {
			this.setClass('how-it-works-section', styleHowItWorks);
			this.setClass('how-it-works-1', styleHowItWorks);
			this.setClass('how-it-works-2', styleHowItWorks);
			this.setClass('how-it-works-3', styleHowItWorks);
		} else if (sectionHowItWorks) {
			this.removeClass('how-it-works-section', styleHowItWorks);
			this.removeClass('how-it-works-1', styleHowItWorks);
			this.removeClass('how-it-works-2', styleHowItWorks);
			this.removeClass('how-it-works-3', styleHowItWorks);
		}
		if (sectionGenes && elementInViewport(sectionGenes)) {
			this.setClass('gens-left', styleGens);
			this.setClass('gens-right', styleGens);
			this.setClass('gens-bottom', styleGens);
		} else if (sectionGenes) {
			this.removeClass('gens-left', styleGens);
			this.removeClass('gens-right', styleGens);
			this.removeClass('gens-bottom', styleGens);
		}
		if (specialness && elementInViewport(specialness) && !!this.isFirstLoad) {
			this.setClass('specialness-section', styleSpecialness);
			this.isFirstLoad = false;
		}
		if (buyBlock && elementInViewport(buyBlock)) {
			this.isBuyBlockInView = true;
		} else {
			this.isBuyBlockInView = false;
		}
	};

	setClass = (nodeId: string, style: any) => {
		const node = document.getElementById(nodeId);
		if (node) {
			node.classList.add(style[`${nodeId}-appeared`]);
		}
	};

	removeClass = (nodeId: string, style: any) => {
		const node = document.getElementById(nodeId);
		if (node) {
			node.classList.remove(style[`${nodeId}-appeared`]);
		}
	};
}
