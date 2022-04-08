import { useEffect, useState } from 'react';

const useImagesLoad = (images: string | string[]): boolean => {
	const [isLoaded, setIsLoaded] = useState(false);

	useEffect(() => {
		if (typeof images === 'string') {
			const bgImg = new Image();
			bgImg.onload = () => setIsLoaded(true);
			bgImg.src = images;
		} else {
			let count = 1;
			images.forEach((src) => {
				const bgImg = new Image();
				bgImg.onload = () => {
					if (count >= images.length) {
						setIsLoaded(true);
					}
					count += 1;
				};
				bgImg.src = src;
			});
		}
	}, []);

	return isLoaded;
};

export default useImagesLoad;
