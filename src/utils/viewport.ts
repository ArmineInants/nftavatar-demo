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
	const el = document.getElementById(elementId);
	if (!el) return;
	const bodyCoordinates = document.body.getBoundingClientRect();
	const coordinates = el.getBoundingClientRect();

	window.scrollTo({
		top: coordinates.top - bodyCoordinates.top - 150,
		behavior: 'smooth',
	});
};
