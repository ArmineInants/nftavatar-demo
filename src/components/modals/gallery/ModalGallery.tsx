import React, { useRef, useState } from 'react';
import { observer } from 'mobx-react-lite';
import { controller } from 'controllers/RootController';
import { Modal } from 'components/common/modal/Modal';
import style from 'components/modals/gallery/ModalGallery.module.scss';
import cx from'classnames';
import { map, range } from 'lodash';
import { ReactComponent as ArrowIcon } from 'static/icons/ArrowRight.svg';
import { ReactComponent as Box } from 'static/images/AvatarBox.svg';

// const pointsCount = 5;
;
export const ModalGallery: React.FC = observer(() => {
	const { isOpenedGalleryModal, closeGalleryModal, currentImage, imagesList, setCurrentImage } = controller.home.gallery;
	// const imageRef = useRef(null);
	const imageRef = useRef<HTMLDivElement>(null);
	const [modalWidth, setModalWidth] = useState<number>(936);

	const slide = (side: 'left' | 'right') => {
		const bar = document.getElementById('scrollable-bar');
		if (side === 'left' && currentImage !== 1) {
			setCurrentImage(currentImage - 1);
			if (bar && currentImage < Object.keys(imagesList).length - 2) {
				bar.scrollTo({left: bar.scrollLeft - 32, behavior: 'smooth'});
			}
		} else if ( side === 'right' && currentImage !== Object.keys(imagesList).length) {
			setCurrentImage(currentImage + 1);
			if (bar && currentImage > 3) {
				bar.scrollTo({left: bar.scrollLeft + 32, behavior: 'smooth'});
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
		setModalWidth(e.target.offsetWidth)
	}

	return (
		<Modal
			maxWidth={`${modalWidth}px`}
			header={{
				type: 'custom',
				content: <></>,
			}}
			onCancel={() => {
				closeGalleryModal();
			}}
			isOpened={isOpenedGalleryModal}
			showCancelButton={false}
			classNames={[style['modalBox']]}
			frameless
		>
			<div className={style['image']} ref={imageRef} id={'image-gallery'}>
				<img src={(imagesList as any)[currentImage] as string} alt="novatar" onLoad={setWidth} />
				<Box className={style.avatarBox} />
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
					<div className={style.progressBarVisible} id={'scrollable-bar'}>
						<div className={style.progressBar} style={{width: `${32 * Object.keys(imagesList).length}px`}}>
							{map(range(Object.keys(imagesList).length), (i) => {
								return (
									<div
										key={i}
										className={cx(
											style.progressPoint,
											(currentImage === i + 1) && style.activeProgressPoint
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
