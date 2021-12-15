import { makeAutoObservable } from 'mobx';
import { elementInViewport } from 'utils/viewport';
import style from 'components/pages/main/MainPreSale/EggPresentation/EggPresentation.module.scss';
// import { browserType } from '../../utils/browser';
// import { EBrowser } from '../../enum/browser';

export class PresalePresentationController {
	animationEnabled = true;
	constructor() {
		makeAutoObservable(this);
	}

	init = (): void => {
		// if (browserType() === EBrowser.Safari) {
		// 	return;
		// }
		this.definePresentation();
		if (this.animationEnabled) {
			window.addEventListener('scroll', () => this.definePresentation());
		}
	};

	definePresentation = (): void => {
		if (!this.animationEnabled) {
			this.removeClass('egg-presentation-eggs');
			this.removeClass('egg-presentation-dragons');
			return;
		}
		const presentationBlock = document.getElementById('egg-presentation');
		if (presentationBlock && elementInViewport(presentationBlock)) {
			this.setClass('egg-presentation-eggs');
			this.setClass('egg-presentation-dragons');
		} else {
			this.removeClass('egg-presentation-eggs');
			this.removeClass('egg-presentation-dragons');
		}
	};

	setClass = (nodeId: string) => {
		const node = document.getElementById(nodeId);
		if (node) {
			node.classList.add(style.appeared);
		}
	};

	removeClass = (nodeId: string) => {
		const node = document.getElementById(nodeId);
		if (node) {
			node.classList.remove(style.appeared);
		}
	};
}
