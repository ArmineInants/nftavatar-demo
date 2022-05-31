import { makeAutoObservable } from 'mobx';
import { elementInViewport, elementCenterInViewport } from 'utils/viewport';
// import styleGens from 'components/pages/main/MainPreSale/Gens/Gens.module.scss';
import styleLayout from 'components/pages/main/MainNovacity/layout/NovacityLayoutAnimations.module.scss';
import styleBlock1 from 'components/pages/main/MainNovacity/NovacityMainBlock/NovacityMainBlock.module.scss';
import styleGraffitiWall from 'components/pages/main/MainNovacity/FixedFooter/GraffitiWall/GraffitiWall.module.scss';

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

		const block1Left = document.getElementById('novacity-block1-left');
		const block1Right = document.getElementById('novacity-block1-right');

		const graffityBtn = document.getElementById('graffityBtn');

		if (graffityBtn && !elementInViewport(graffityBtn, { top: -80 })) {
			this.setClass('short-graffiti-wall', styleGraffitiWall, ['appeared']);
		} else {
			this.removeClass('short-graffiti-wall', styleGraffitiWall, ['appeared']);
		}

		if (novacityBlock1 && elementCenterInViewport(novacityBlock1)) {
			this.setClass('novacity-block1-section', styleBlock1, ['appeared']);
			if (!!this.isFirstLoad) {
				this.setClass('novacity-block1-section', styleBlock1, ['appeared-first']);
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
			this.setClass('novacity-block2-left', styleLayout, ['appeared']);
			this.setClass('novacity-block2-right', styleLayout, ['appeared']);
			this.setClass('novacity-block2-section', styleBlock1, ['appeared']);
		} else if (novacityBlock2) {
			this.removeClass('novacity-block2-left', styleLayout, ['appeared']);
			this.removeClass('novacity-block2-right', styleLayout, ['appeared']);
			this.removeClass('novacity-block2-section', styleBlock1, ['appeared']);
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
