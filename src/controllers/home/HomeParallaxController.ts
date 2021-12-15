import { makeAutoObservable } from 'mobx';

export class HomeParallaxController {
	paralaxEnabled = false;
	initText1OffsetTop = 0;
	initText2OffsetTop = 0;
	initText3OffsetTop = 0;
	initText4OffsetTop = 0;
	initText5OffsetTop = 0;
	initVideoOffsetTop = 0;
	windowTop = 0;

	constructor() {
		makeAutoObservable(this);
	}

	init = (): void => {
		if (this.initText1OffsetTop) {
			return;
		}
		this.defineParalax();
		if (this.paralaxEnabled) {
			const rerender = () => {
				const scrollTop = window.scrollY;
				if (scrollTop !== this.windowTop) {
					this.windowTop = scrollTop;
					this.renderParalax();
				}
				window.requestAnimationFrame(rerender);
			};
			rerender();
			document.addEventListener('resize', () => this.defineParalax());
		}
	};

	defineParalax = (): void => {
		this.paralaxEnabled = window.innerWidth >= 1900;
		if (!this.paralaxEnabled) return;
		const text1 = document.getElementById('parallax-home-1');
		const text2 = document.getElementById('parallax-home-2');
		const text3 = document.getElementById('parallax-home-3');
		const text4 = document.getElementById('parallax-home-4');
		const text5 = document.getElementById('parallax-home-5');
		const video = document.getElementById('parallax-home-video');
		if (text1) {
			this.initText1OffsetTop = text1.getBoundingClientRect().top + window.scrollY;
		}
		if (text2) {
			this.initText2OffsetTop = text2.getBoundingClientRect().top + window.scrollY;
		}
		if (text3) {
			this.initText3OffsetTop = text3.getBoundingClientRect().top + window.scrollY;
		}
		if (text4) {
			this.initText4OffsetTop = text4.getBoundingClientRect().top + window.scrollY;
		}
		if (text5) {
			this.initText5OffsetTop = text5.getBoundingClientRect().top + window.scrollY;
		}
		if (video) {
			this.initVideoOffsetTop = video.getBoundingClientRect().top + window.scrollY;
		}
		this.renderParalax();
	};

	renderParalax = () => {
		if (!this.initText1OffsetTop) return;
		window.requestAnimationFrame(() => {
			if (this.paralaxEnabled) {
				this.setParalax1();
				this.setParalax2();
				this.setParalax3();
				this.setParalax4();
				this.setParalax5();
				this.setParalax6();
			}
		});
	};

	setParalax1 = () => {
		const paralax = -(this.windowTop - this.initText1OffsetTop * 1.4);
		const supressRatio = 8;
		const offsetpx = paralax / supressRatio + 'px';
		const text1 = document.getElementById('parallax-home-1');
		if (text1) {
			text1.style.top = offsetpx;
		}
	};

	setParalax2 = () => {
		const paralax = -(this.windowTop - this.initText2OffsetTop * 1.3);
		const supressRatio = 8;
		const offsetpx = paralax / supressRatio + 'px';
		const text2 = document.getElementById('parallax-home-2');
		if (text2) {
			text2.style.top = offsetpx;
		}
	};

	setParalax3 = () => {
		const paralax = -(this.windowTop - this.initText3OffsetTop * 1.4);
		const supressRatio = 8;
		const offsetpx = paralax / supressRatio + 'px';
		const text3 = document.getElementById('parallax-home-3');
		if (text3) {
			text3.style.top = offsetpx;
		}
	};

	setParalax4 = () => {
		const paralax = -(this.windowTop - this.initText4OffsetTop * 1.2);
		const supressRatio = 8;
		const offsetpx = paralax / supressRatio + 'px';
		const text4 = document.getElementById('parallax-home-4');
		if (text4) {
			text4.style.top = offsetpx;
		}
	};

	setParalax5 = () => {
		const paralax = -(this.windowTop - this.initText5OffsetTop * 1.4);
		const supressRatio = 8;
		const offsetpx = paralax / supressRatio + 'px';
		const text5 = document.getElementById('parallax-home-5');
		if (text5) {
			text5.style.top = offsetpx;
		}
	};

	setParalax6 = () => {
		const paralax = -(this.windowTop - this.initVideoOffsetTop * 1.2);
		const supressRatio = 8;
		const offsetpx = paralax / supressRatio + 'px';
		const video = document.getElementById('parallax-home-video');
		if (video) {
			video.style.top = offsetpx;
		}
	};
}
