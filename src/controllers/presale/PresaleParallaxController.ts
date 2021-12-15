import { makeAutoObservable } from 'mobx';
import { browserType } from '../../utils/browser';
import { EBrowser } from '../../enum/browser';

export class PresaleParallaxController {
	parallaxEnabled = false;
	initDragon1OffsetTop = 0;
	initDragon2OffsetTop = 0;
	initDragon3OffsetTop = 0;
	windowTop = 0;

	constructor() {
		makeAutoObservable(this);
	}

	init = (): void => {
		if (browserType() === EBrowser.Safari) {
			return;
		}
		if (this.initDragon1OffsetTop) return;

		this.defineParallax();
		if (this.parallaxEnabled) {
			const rerender = () => {
				const scrollTop = window.scrollY;
				if (scrollTop !== this.windowTop) {
					this.windowTop = scrollTop;
					this.renderParallax();
				}
				window.requestAnimationFrame(rerender);
			};
			rerender();
			window.addEventListener('resize', () => this.defineParallax());
		}
	};

	defineParallax = (): void => {
		this.parallaxEnabled = window.innerWidth >= 1300;
		if (!this.parallaxEnabled) {
			this.resetParallax('egg-presentation-dragons');
			this.resetParallax('egg-presentation-eggs');
			return;
		}
		const dragons = document.getElementById('egg-presentation-dragons');
		const eggs = document.getElementById('egg-presentation-eggs');
		if (dragons) {
			this.initDragon1OffsetTop = dragons.getBoundingClientRect().top + window.scrollY;
		}
		if (eggs) {
			this.initDragon2OffsetTop = eggs.getBoundingClientRect().top + window.scrollY;
		}
		this.renderParallax();
	};

	renderParallax = () => {
		if (!this.initDragon1OffsetTop) return;
		window.requestAnimationFrame(() => {
			if (this.parallaxEnabled) {
				this.setParallax(this.initDragon1OffsetTop, 'egg-presentation-dragons', 0.7, 4, {
					rotateRatio: 0,
				});
				this.setParallax(this.initDragon2OffsetTop, 'egg-presentation-eggs', 0.7, 9, {
					rotateRatio: 0,
					side: 'right',
				});
			}
		});
	};

	setParallax = (
		initOffsetTop: number,
		nodeId: string,
		offset: number,
		supressRatio: number,
		rotate: {
			rotateRatio: number;
			side?: 'left' | 'right';
		} = {
			rotateRatio: 1,
			side: 'left',
		}
	) => {
		const parallax = -(this.windowTop - initOffsetTop * offset);
		const num = parallax / supressRatio;
		const offsetpx = num + 'px';
		const rotateDeg = num * rotate.rotateRatio;
		const node = document.getElementById(nodeId);
		if (node) {
			node.style.transform = `translateY(calc(30% + ${offsetpx})) rotate(${
				rotate.side === 'left' ? rotateDeg : -rotateDeg
			}deg)`;
		}
	};

	resetParallax = (nodeId: string) => {
		const node = document.getElementById(nodeId);
		if (node) {
			node.style.transform = `translateY(30%)`;
		}
	};
}
