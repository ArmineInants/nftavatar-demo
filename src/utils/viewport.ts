import { isMobileWidth } from "./responsive";
import { animateScroll } from "./animateScroll";

export const elementInViewport = (el: any, offset = { top: 0 }) => {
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
		top + offset.top < window.pageYOffset + window.innerHeight &&
		left < window.pageXOffset + window.innerWidth &&
		top + height + offset.top > window.pageYOffset &&
		left + width > window.pageXOffset
	);
};

export const elementCenterInViewport = (el: any) => {
	const top = el.offsetTop;
	const height = el.offsetHeight;

	return (
		top + height / 6 < window.pageYOffset + window.innerHeight &&
		top + height / 3 > window.pageYOffset
	);
};

export const viewportScrollTo = (elementId: string) => {
	const el = document.getElementById(elementId);
	if (!el) return;
	const padding = isMobileWidth() ? 80 : 95;
	// the position of the scroll bar before the user clicks the button
	const initialPosition = window.scrollY;

	animateScroll({
		targetPosition: window.scrollY + el.getBoundingClientRect().y - padding,
		initialPosition,
		duration: 500,
	});
};
