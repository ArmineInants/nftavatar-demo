import React, { useState } from 'react';
import blockedUserAvatar from 'static/images/blocked-user-avatar.png';

interface IImageProps {
	classNamePicture?: string;
	className?: string;
	alt: string;
	style?: any;
	withPlaceholder?: boolean;

	mobile?: string;
	mobile2x?: string;
	mobileWebp?: string;
	mobileWebp2x?: string;

	tablet?: string;
	tablet2x?: string;
	tabletWebp?: string;
	tabletWebp2x?: string;

	desktop?: string;
	desktop2x?: string;
	desktopWebp?: string,
	desktopWebp2x?: string,
}

type TImages = Omit<IImageProps, 'classNamePicture' | 'className' | 'alt' | 'style' | 'withPlaceholder'>

const getSrcSet = (image?: string, image2x?: string) => `${image} 1x${image2x ? `, ${image2x} 2x` : ''}`;

const Image: React.FC<IImageProps> = ({
	classNamePicture,
	className,
	style,
	alt,
	withPlaceholder,
	...originalImages
}) => {
	const [images, setImages] = useState<TImages>(() => {
		const initialImages: TImages = { ...originalImages };

		if (withPlaceholder) {
			Object.keys(initialImages).forEach((key) => {
				initialImages[key as keyof TImages] = blockedUserAvatar;
			});
		}

		return initialImages;
	});

	const handleLoadImage = () => {
		if (!withPlaceholder) {
			return;
		}

		setImages({ ...originalImages });
	};

	return (
		<picture className={classNamePicture} onLoad={handleLoadImage}>
			{
				originalImages.mobileWebp && (
					<source
						type="image/webp"
						srcSet={getSrcSet(images.mobileWebp, images.mobileWebp2x)}
						media="(max-width: 767px)"
					/>
				)
			}
			{
				originalImages.mobile && (
					<source
						srcSet={getSrcSet(images.mobile, images.mobile2x)}
						media="(max-width: 767px)"
					/>
				)
			}

			{
				originalImages.tabletWebp && (
					<source
						type="image/webp"
						srcSet={getSrcSet(images.tabletWebp, images.tabletWebp2x)}
						media="(max-width: 1279px)"
					/>
				)
			}
			{
				originalImages.tablet && (
					<source
						srcSet={getSrcSet(images.tablet, images.tablet2x)}
						media="(max-width: 1279px)"
					/>
				)
			}

			{
				originalImages.desktopWebp && (
					<source
						type="image/webp"
						srcSet={getSrcSet(images.desktopWebp, images.desktopWebp2x)}
					/>
				)
			}

			<img
				srcSet={getSrcSet(images.desktop, images.desktop2x)}
				alt={alt}
				className={className}
				loading="lazy"
				style={style}
			/>
		</picture>
	);
}

export default Image;
