import { makeAutoObservable } from 'mobx';
import { browserType } from '../../utils/browser';
import { EBrowser } from '../../enum/browser';

export class PresaleParallaxController {
	parallaxEnabled = false;
	initNovatar1OffsetTop = 0;
	initNovatar2OffsetTop = 0;
	initNovatar3OffsetTop = 0;
	windowTop = 0;

	constructor() {
		makeAutoObservable(this);
	}

	init = (): void => {
		if (browserType() === EBrowser.Safari) {
			return;
		}
		if (this.initNovatar1OffsetTop) return;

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
			this.resetParallax('parallax-novatar-1');
			this.resetParallax('parallax-novatar-2');
			this.resetParallax('parallax-Novatar-3');
			return;
		}
		const Novatar1 = document.getElementById('parallax-Novatar-1');
		const Novatar2 = document.getElementById('parallax-Novatar-2');
		const Novatar3 = document.getElementById('parallax-Novatar-3');
		if (Novatar1) {
			this.initNovatar1OffsetTop = Novatar1.getBoundingClientRect().top + window.scrollY;
		}
		if (Novatar2) {
			this.initNovatar2OffsetTop = Novatar2.getBoundingClientRect().top + window.scrollY;
		}
		if (Novatar3) {
			this.initNovatar3OffsetTop = Novatar3.getBoundingClientRect().top + window.scrollY;
		}
		this.renderParallax();
	};

	renderParallax = () => {
		if (!this.initNovatar1OffsetTop) return;
		window.requestAnimationFrame(() => {
			if (this.parallaxEnabled) {
				this.setParallax(this.initNovatar1OffsetTop, 'parallax-Novatar-1', 0.7, 4, {
					rotateRatio: 0,
				});
				this.setParallax(this.initNovatar2OffsetTop, 'parallax-Novatar-2', 0.9, 8, {
					rotateRatio: 0,
					side: 'right',
				});
				this.setParallax(this.initNovatar3OffsetTop, 'parallax-Novatar-3', 0.7, 5, {
					rotateRatio: 0,
					side: 'left',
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
			node.style.transform = `translate(-50%, calc(-50% + ${offsetpx})) rotate(${
				rotate.side === 'left' ? rotateDeg : -rotateDeg
			}deg)`;
		}
	};

	resetParallax = (nodeId: string) => {
		const node = document.getElementById(nodeId);
		if (node) {
			node.style.transform = `translate(-50%, -50%)`;
		}
	};
}
