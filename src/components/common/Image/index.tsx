import React, { useState, useRef } from 'react';
import cx from 'classnames';

import shimmer from 'static/images/shimmer.svg';

import styles from './Image.module.scss';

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

const getSrcSet = (image?: string, image2x?: string) => `${image} 1x${image2x ? `, ${image2x} 2x` : ''}`;

const Image: React.FC<IImageProps> = ({
	classNamePicture,
	className,
	style,
	alt,
	withPlaceholder,

	mobile,
	mobile2x,
	mobileWebp,
	mobileWebp2x,

	tablet,
	tablet2x,
	tabletWebp,
	tabletWebp2x,

	desktop,
	desktop2x,
	desktopWebp,
	desktopWebp2x,
}) => {
	const shimmerRef = useRef<HTMLPictureElement>(null);
	const pictureRef = useRef<HTMLPictureElement>(null);
	const [isLoadedImage, setIsLoadedImage] = useState(false);

	const handleLoadImage = () => {
		if (!withPlaceholder) {
			return;
		}

		setIsLoadedImage(true);
	};

	return (
		<>
			{
				withPlaceholder && !isLoadedImage && (
					<picture className={classNamePicture} ref={shimmerRef}>
						<img
							alt={alt}
							src={shimmer}
							className={className}
							style={style}
						/>
					</picture>
				)
			}
			<picture className={cx(classNamePicture, {
				[styles.image]: withPlaceholder && !isLoadedImage,
			})} onLoad={handleLoadImage} ref={pictureRef}>
				{
					mobileWebp && (
						<source
							type="image/webp"
							srcSet={getSrcSet(mobileWebp, mobileWebp2x)}
							media="(max-width: 767px)"
						/>
					)
				}
				{
					mobile && (
						<source
							srcSet={getSrcSet(mobile, mobile2x)}
							media="(max-width: 767px)"
						/>
					)
				}

				{
					tabletWebp && (
						<source
							type="image/webp"
							srcSet={getSrcSet(tabletWebp, tabletWebp2x)}
							media="(max-width: 1279px)"
						/>
					)
				}
				{
					tablet && (
						<source
							srcSet={getSrcSet(tablet, tablet2x)}
							media="(max-width: 1279px)"
						/>
					)
				}

				{
					desktopWebp && (
						<source
							type="image/webp"
							srcSet={getSrcSet(desktopWebp, desktopWebp2x)}
						/>
					)
				}

				<img
					srcSet={getSrcSet(desktop, desktop2x)}
					alt={alt}
					className={className}
					loading="lazy"
					style={style}
				/>
			</picture>
		</>
	);
}

export default Image;
