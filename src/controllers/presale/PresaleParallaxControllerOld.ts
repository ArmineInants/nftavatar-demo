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
			this.resetParallax('parallax-dragon-1');
			this.resetParallax('parallax-dragon-2');
			this.resetParallax('parallax-dragon-3');
			return;
		}
		const dragon1 = document.getElementById('parallax-dragon-1');
		const dragon2 = document.getElementById('parallax-dragon-2');
		const dragon3 = document.getElementById('parallax-dragon-3');
		if (dragon1) {
			this.initDragon1OffsetTop = dragon1.getBoundingClientRect().top + window.scrollY;
		}
		if (dragon2) {
			this.initDragon2OffsetTop = dragon2.getBoundingClientRect().top + window.scrollY;
		}
		if (dragon3) {
			this.initDragon3OffsetTop = dragon3.getBoundingClientRect().top + window.scrollY;
		}
		this.renderParallax();
	};

	renderParallax = () => {
		if (!this.initDragon1OffsetTop) return;
		window.requestAnimationFrame(() => {
			if (this.parallaxEnabled) {
				this.setParallax(this.initDragon1OffsetTop, 'parallax-dragon-1', 0.7, 4, {
					rotateRatio: 0,
				});
				this.setParallax(this.initDragon2OffsetTop, 'parallax-dragon-2', 0.9, 8, {
					rotateRatio: 0,
					side: 'right',
				});
				this.setParallax(this.initDragon3OffsetTop, 'parallax-dragon-3', 0.7, 5, {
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
