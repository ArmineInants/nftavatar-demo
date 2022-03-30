import React from 'react';

interface IImageProps {
	mobile: string;
	mobile2x: string;
	mobileWebp: string;
	mobileWebp2x: string;

	tablet: string;
	tablet2x: string;
	tabletWebp: string;
	tabletWebp2x: string;

	desktop: string;
	desktop2x: string;
	desktopWebp: string,
	desktopWebp2x: string,

	className?: string;
	alt: string;
}

const Image: React.FC<IImageProps> = ({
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
  className,
	alt,
}) => (
	<picture>
		<source
			type="image/webp"
			srcSet={`${mobileWebp} 1x, ${mobileWebp2x} 2x`}
			media="(max-width: 767px)"
		/>
		<source
			srcSet={`${mobile} 1x, ${mobile2x} 2x`}
			media="(max-width: 767px)"
		/>

		<source
			type="image/webp"
			srcSet={`${tabletWebp} 1x, ${tabletWebp2x} 2x`}
			media="(max-width: 1279px)"
		/>
		<source
			srcSet={`${tablet} 1x, ${tablet2x} 2x`}
			media="(max-width: 1279px)"
		/>

		<source
			type="image/webp"
			srcSet={`${desktopWebp} 1x, ${desktopWebp2x} 2x`}
		/>
		<img
			srcSet={`${desktop} 1x, ${desktop2x} 2x`}
			alt={alt}
			className={className}
			loading="lazy"
		/>
	</picture>
);

export default Image;
