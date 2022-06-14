import { isMobileWidth } from "./responsive";
import * as I from "smooth-scrollbar/src/interfaces/index";
// import { animateScroll } from "./animateScroll";

export const elementInViewport = (el: any, offset = { top: 0 }) => {
	if (!el) { return; }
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

export const elementInViewportNew = (scrollbar: I.Scrollbar, elem: any, offset = { top: 0 }) => {
	if (!elem) { return;}
	const { bounding } = scrollbar;
	const targetBounding = elem.getBoundingClientRect();

	// check overlapping
	const top = Math.max(bounding.top, targetBounding.top);
	const left = Math.max(bounding.left, targetBounding.left);
	const right = Math.min(bounding.right, targetBounding.right);
	const bottom = Math.min(bounding.bottom, targetBounding.bottom);

	return top < (bottom + offset.top) && left < right;
};

export const elementCenterInViewport = (scrollbar: I.Scrollbar, el: any) => {
	if (!el) { return; }
	const { bounding, offset } = scrollbar;
	const targetBounding = el.getBoundingClientRect();
	const top = Math.max(bounding.top, targetBounding.top);
	const height = targetBounding.height;

	return (
		top + height / 6 < offset.y + window.innerHeight &&
		top + height / 3 >  offset.y
	);
};

export const viewportScrollTo = (elementId: string) => {
	setTimeout(() => {
		const el = document.getElementById(elementId);
		if (!el) return;
		const padding = isMobileWidth() ? 80 : 95;
		window.scrollTo({top: window.scrollY + el.getBoundingClientRect().y - padding})

	}, 100)
};
