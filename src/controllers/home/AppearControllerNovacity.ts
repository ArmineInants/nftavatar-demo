import { makeAutoObservable } from 'mobx';
import { elementInViewport, elementCenterInViewport } from 'utils/viewport';
// import styleGens from 'components/pages/main/MainPreSale/Gens/Gens.module.scss';
import styleLayout from 'components/pages/main/MainNovacity/layout/NovacityLayoutAnimations.module.scss';
import styleBlock1 from 'components/pages/main/MainNovacity/NovacityMainBlock/NovacityMainBlock.module.scss';
import styleBlock2 from 'components/pages/main/MainNovacity/NovacityAboutBlock/NovacityAboutBlock.module.scss';

export class NovacityAppearController {
	isFirstLoad = true;
	constructor() {
		makeAutoObservable(this);
	}

	init = (): void => {
		this.definePresentation();
		window.addEventListener('scroll', () => this.definePresentation());
	};

	definePresentation = (): void => {
		const novacityBlock1 = document.getElementById('novacity-block1-section');
		const novacityBlock2 = document.getElementById('novacity-block2-section');
		const novacityBlock2Row1 = document.getElementById('novacity-block2-row1');
		const novacityBlock2Row2 = document.getElementById('novacity-block2-row2');

		const block1Left = document.getElementById('novacity-block1-left');
		const block1Right = document.getElementById('novacity-block1-right');

		if (novacityBlock1 && elementCenterInViewport(novacityBlock1)) {
			this.setClass('novacity-block1-section', styleBlock1, ['appeared']);
			if (!!this.isFirstLoad) {
				this.setClass('lottie1', styleLayout, ['appeared-first']);
			}
		} else if (novacityBlock1) {
			this.removeClass('novacity-block1-section', styleBlock1, ['appeared']);
		}

		if (block1Left && elementCenterInViewport(block1Left)) {
			this.setClass('novacity-block1-left', styleLayout, ['appeared']);
			this.setClass('graffityBtn', styleLayout, ['appeared']);
			this.removeClass('novacity-block1-left', styleLayout, ['disappeared']);
			this.removeClass('graffityBtn', styleLayout, ['disappeared']);
		} else if (block1Left) {
			this.removeClass('novacity-block1-left', styleLayout, ['appeared', 'appeared-first']);
			this.removeClass('graffityBtn', styleLayout, ['appeared', 'appeared-first']);
			this.setClass('novacity-block1-left', styleLayout, ['disappeared']);
			this.setClass('graffityBtn', styleLayout, ['disappeared']);
		}

		if (block1Right && elementCenterInViewport(block1Right)) {
			this.setClass('novacity-block1-right', styleLayout, ['appeared']);
			this.removeClass('novacity-block1-right', styleLayout, ['disappeared']);
		} else if (block1Right) {
			this.removeClass('novacity-block1-right', styleLayout, ['appeared', 'appeared-first']);
			this.setClass('novacity-block1-right', styleLayout, ['disappeared']);
		}

		if (novacityBlock2 && elementInViewport(novacityBlock2)) {
			this.setClass('novacity-block2-section', styleBlock2, ['appeared']);
		} else if (novacityBlock2) {
			this.removeClass('novacity-block2-section', styleBlock2, ['appeared']);
		}

		if (novacityBlock2Row1 && elementInViewport(novacityBlock2Row1) && !!this.isFirstLoad) {
			this.setClass('lottie2', styleLayout, ['appeared-first']);

		}
		if (novacityBlock2Row2 && elementInViewport(novacityBlock2Row2) && !!this.isFirstLoad) {
			this.setClass('lottie3', styleLayout, ['appeared-first']);
		}
	};

	setClass = (nodeId: string, style: any, suffixes: string[]) => {
		const node = document.getElementById(nodeId);
		if (node) {
			for (const suffix of suffixes) {
				console.log(style, `${nodeId}-${suffix}`)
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
