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
			this.resetParallax('novatar-presentation-Novatars');
			this.resetParallax('novatar-presentation-novatars');
			return;
		}
		const Novatars = document.getElementById('novatar-presentation-Novatars');
		const novatars = document.getElementById('novatar-presentation-novatars');
		if (Novatars) {
			this.initNovatar1OffsetTop = Novatars.getBoundingClientRect().top + window.scrollY;
		}
		if (novatars) {
			this.initNovatar2OffsetTop = novatars.getBoundingClientRect().top + window.scrollY;
		}
		this.renderParallax();
	};

	renderParallax = () => {
		if (!this.initNovatar1OffsetTop) return;
		window.requestAnimationFrame(() => {
			if (this.parallaxEnabled) {
				this.setParallax(
					this.initNovatar1OffsetTop,
					'novatar-presentation-Novatars',
					0.7,
					4,
					{
						rotateRatio: 0,
					}
				);
				this.setParallax(
					this.initNovatar2OffsetTop,
					'novatar-presentation-novatars',
					0.7,
					9,
					{
						rotateRatio: 0,
						side: 'right',
					}
				);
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
