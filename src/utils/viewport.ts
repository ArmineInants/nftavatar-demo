import { isMobileWidth } from "./responsive";
import { scrollTo } from "./scrollTo";

export const elementInViewport = (el: any) => {
	let top = el.offsetTop;
	let left = el.offsetLeft;
	const width = el.offsetWidth;
	const height = el.offsetHeight;

	while (el.offsetParent) {
		el = el.offsetParent;
		top += el.offsetTop;
		left += el.offsetLeft;
	}

	return (
		top < window.pageYOffset + window.innerHeight &&
		left < window.pageXOffset + window.innerWidth &&
		top + height > window.pageYOffset &&
		left + width > window.pageXOffset
	);
};

export const viewportScrollTo = (elementId: string) => {
	setTimeout(() => {
		const el = document.getElementById(elementId);
		if (!el) return;
		const padding = isMobileWidth() ? 80 : 95;

		scrollTo(window.scrollY + el.getBoundingClientRect().y - padding,
		500);
	}, 0);
};
