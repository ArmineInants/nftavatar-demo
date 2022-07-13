import { makeAutoObservable } from 'mobx';
import { browserType } from '../../utils/browser';
import { EBrowser } from '../../enum/browser';
import throttle from 'lodash/throttle';

export class PresaleLandingParallaxController {
	parallaxEnabled = false;
	initAvatarsOffsetTop = 0;
	windowTop = 0;

	constructor() {
		makeAutoObservable(this);
	}

	init = (): void => {
		if (browserType() === EBrowser.Safari || window.innerWidth < 1300) {
			return;
		}
		// if (this.initAvatarsOffsetTop) return;

		this.defineParallax();
		if (this.parallaxEnabled) {
			const rerender = throttle(() => {
				const scrollTop = window.scrollY;
				if (scrollTop !== this.windowTop) {
					this.windowTop = scrollTop;
					this.renderParallax();
				}
				window.requestAnimationFrame(rerender);
			}, 50);
			rerender();
			window.addEventListener('resize', () => this.defineParallax());
		}
	};

	defineParallax = (): void => {
		this.parallaxEnabled = window.innerWidth >= 1300;
		if (!this.parallaxEnabled) {
			this.resetParallax('inBlue-avatars');
			return;
		}
		const avatars = document.getElementById('inBlue-avatars');
		if (avatars) {
			this.initAvatarsOffsetTop = avatars.getBoundingClientRect().top + window.scrollY;
		}
		this.renderParallax();
	};

	renderParallax = () => {
		if (!this.initAvatarsOffsetTop) return;
		window.requestAnimationFrame(() => {
			if (this.parallaxEnabled) {
				this.setParallax(this.initAvatarsOffsetTop, 'inBlue-avatars', 0.7, 4, {
					rotateRatio: 0,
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
			node.style.transform = `translateY(calc(0% + ${offsetpx})) rotate(${
				rotate.side === 'left' ? rotateDeg : -rotateDeg
			}deg)`;
		}
	};

	resetParallax = (nodeId: string) => {
		const node = document.getElementById(nodeId);
		if (node) {
			node.style.transform = `translateY(0%)`;
		}
	};
}
