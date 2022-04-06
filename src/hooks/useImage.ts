import { RefObject, useEffect, useRef } from 'react';
// import shimmer from 'static/images/shimmer.svg';

const useImage = <T extends HTMLElement>(src: string): RefObject<T> => {
	const backgroundImage = useRef<T>(null);

	useEffect(() => {
		const bgImg = new Image();

		if (backgroundImage.current) {
			backgroundImage.current.style.backgroundImage = 'url(' + src + ')';
			// backgroundImage.current.style.backgroundImage = 'url(' + shimmer + ')';
		}

		// bgImg.onload = () => {
		// 	if (backgroundImage.current) {
		// 		backgroundImage.current.style.backgroundImage = 'url(' + bgImg.src + ')';
		// 	}
		// };

		bgImg.src = src;
	}, []);

	return backgroundImage;
};

export default useImage;
