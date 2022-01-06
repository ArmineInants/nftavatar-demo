import React, { useRef, useState } from 'react';
import { observer } from 'mobx-react-lite';
import { controller } from 'controllers/RootController';
import { Modal } from 'components/common/modal/Modal';
import style from 'components/modals/gallery/ModalGallery.module.scss';
import cx from 'classnames';
import { map, range } from 'lodash';
import { ReactComponent as ArrowIcon } from 'static/icons/ArrowRight.svg';
// import { ReactComponent as Box } from 'static/images/AvatarBox.svg';

// const pointsCount = 5;
export const ModalGallery: React.FC = observer(() => {
	const { isOpenedGalleryModal, closeGalleryModal, currentImage, imagesList, setCurrentImage } =
		controller.home.gallery;
	// const imageRef = useRef(null);
	const imageRef = useRef<HTMLDivElement>(null);
	const [modalWidth, setModalWidth] = useState<number>(936);

	const bar = document.getElementById('scrollable-bar');
	if (currentImage > 4 && bar) {
		const translate: number = Number(bar.style.transform.substring(11).slice(0, -3)) || 0;
		if (!translate) {
			if (currentImage < Object.keys(imagesList).length) {
				bar.style.transform = `translateX(${-32 * (currentImage - 4)}px)`;
			} else {
				bar.style.transform = `translateX(${-32 * (currentImage - 5)}px)`;
			}
		}
	}

	const slide = (side: 'left' | 'right') => {
		const bar = document.getElementById('scrollable-bar');
		if (side === 'left' && currentImage !== 1) {
			setCurrentImage(currentImage - 1);
			if (bar && currentImage < Object.keys(imagesList).length - 2 && currentImage > 2) {
				// bar.scrollTo({ left: bar.scrollLeft - 32, behavior: 'smooth' });
				const translate: number =
					Number(bar.style.transform.substring(11).slice(0, -3)) || 0;
				if ((currentImage * 32 + translate) / 32 <= 2) {
					bar.style.transform = `translateX(${32 + translate}px)`;
				}
			}
		} else if (side === 'right' && currentImage !== Object.keys(imagesList).length) {
			setCurrentImage(currentImage + 1);
			if (bar && currentImage > 3 && currentImage < Object.keys(imagesList).length - 1) {
				// bar.scrollTo({ left: bar.scrollLeft + 32, behavior: 'smooth' });
				const translate: number =
					Number(bar.style.transform.substring(11).slice(0, -3)) || 0;
				if ((currentImage * 32 + translate) / 32 > 3) {
					bar.style.transform = `translateX(${-32 + translate}px)`;
				}
			}
		}
		// if (!(sliderElement?.current && slideContentWidth?.current)) return;
		// const currentScroll = sliderElement.current.scrollLeft;
		// const scrollWidth = slideContentWidth?.current * (100 / 5 / 100) - 24;
		// const newScroll =
		// 	side === 'right' ? currentScroll + scrollWidth : currentScroll - scrollWidth;
		// sliderElement.current.scrollTo({
		// 	top: 0,
		// 	left: newScroll,
		// 	behavior: 'smooth',
		// });
	};

	const setWidth = (e: any) => {
		setModalWidth(e.target.offsetWidth);
	};

	return (
		<Modal
			maxWidth={`${modalWidth}px`}
			header={{
				type: 'custom',
				content: <></>,
			}}
			onCancel={() => {
				const bar = document.getElementById('scrollable-bar');
				if (bar) {
					const translate: number =
						Number(bar.style.transform.substring(11).slice(0, -3)) || 0;
					bar.style.transform = `translateX(${-translate}px)`;
				}
				closeGalleryModal();
			}}
			isOpened={isOpenedGalleryModal}
			showCancelButton={false}
			classNames={[style['modalBox']]}
			frameless
		>
			<div className={style['image']} ref={imageRef} id={'image-gallery'}>
				<img
					src={(imagesList as any)[currentImage] as string}
					alt="novatar"
					onLoad={setWidth}
				/>
				{/* <Box className={style.avatarBox} /> */}
			</div>
			<div className={style.navigationWrapper}>
				<div
					className={cx(
						style.navigationButton,
						style.navLeft,
						currentImage > 1 && style.navActive
					)}
					onClick={() => slide('left')}
				>
					<ArrowIcon />
				</div>
				<div className={style.progressBarVisible} id={'scrollable-wrap'}>
					<div
						className={style.progressBar}
						style={{ width: `${32 * Object.keys(imagesList).length}px` }}
						id={'scrollable-bar'}
					>
						{map(range(Object.keys(imagesList).length), (i) => {
							return (
								<div
									key={i}
									className={cx(
										style.progressPoint,
										currentImage === i + 1 && style.activeProgressPoint
									)}
								/>
							);
						})}
					</div>
				</div>
				<div
					className={cx(
						style.navigationButton,
						style.navRight,
						currentImage < Object.keys(imagesList).length && style.navActive
					)}
					onClick={() => slide('right')}
				>
					<ArrowIcon />
				</div>
			</div>
		</Modal>
	);
});
