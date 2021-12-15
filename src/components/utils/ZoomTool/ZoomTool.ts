import { isMobileOrTablet } from 'utils/responsive';

export const magnify = (imgID: string, zoom: number) => {
	const img = document.getElementById(imgID) as HTMLImageElement;

	if (!img) {
		throw new Error('Image is not found');
	}

	const glass = document.createElement('div');

	glass.setAttribute('class', 'imgMagnifierGlass');

	img.parentElement?.insertBefore(glass, img);

	glass.style.backgroundImage = "url('" + img.src + "')";
	glass.style.backgroundRepeat = 'no-repeat';
	glass.style.backgroundSize = img.offsetWidth * zoom + 'px ' + img.offsetHeight * zoom + 'px';

	const bw = 3;
	const w = glass.offsetWidth / 2;
	const h = glass.offsetHeight / 2;

	const moveMagnifier = (e: any) => {
		e.preventDefault();

		const pos = getCursorPos(e);

		if (!pos) {
			return;
		}

		let x = pos.x;
		let y = pos.y;

		/* Prevent the magnifier glass from being positioned outside the image: */
		if (x > img.width - w / zoom) {
			x = img.width - w / zoom;
		}

		if (x < w / zoom) {
			x = w / zoom;
		}

		if (y > img.height - h / zoom) {
			y = img.height - h / zoom;
		}

		if (y < h / zoom) {
			y = h / zoom;
		}

		if (isMobileOrTablet()) {
			glass.style.left = x - w - 50 + 'px';
			glass.style.top = y - h - 50 + 'px';
		} else {
			glass.style.left = x - w + 'px';
			glass.style.top = y - h + 'px';
		}

		glass.style.backgroundPosition =
			'-' + (x * zoom - w + bw) + 'px -' + (y * zoom - h + bw) + 'px';
	};

	const getCursorPos = (e: any) => {
		let x = 0,
			y = 0;

		const imagePosition = img.getBoundingClientRect();

		x = (e.pageX || e.touches.item(0).pageX) - imagePosition.left;
		y = (e.pageY || e.touches.item(0).pageY) - imagePosition.top;

		x = x - window.pageXOffset;
		y = y - window.pageYOffset;

		return { x: x, y: y };
	};

	if (isMobileOrTablet()) {
		glass.addEventListener('touchmove', moveMagnifier);
	} else {
		glass.addEventListener('mousemove', moveMagnifier);
		img.addEventListener('mousemove', moveMagnifier);
	}
};
