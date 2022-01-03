import React from 'react';
import { observer } from 'mobx-react-lite';
import { controller } from 'controllers/RootController';
import { Modal } from 'components/common/modal/Modal';
import style from 'components/modals/gallery/ModalGallery.module.scss';
import cx from'classnames';
import { map, range } from 'lodash';
import { ReactComponent as ArrowIcon } from 'static/icons/ArrowRight.svg';

const pointsCount = 5;
;
export const ModalGallery: React.FC = observer(() => {
	const { isOpenedGalleryModal, closeGalleryModal, currentImage, imagesList, setCurrentImage } = controller.home.gallery;
	// const videoRef = useRef(null);
	const slide = (side: 'left' | 'right') => {
		if (side === 'left' && currentImage !== 1) {
			setCurrentImage(currentImage - 1);
		} else if ( side === 'right' && currentImage !== Object.keys(imagesList).length) {
			setCurrentImage(currentImage + 1);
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

	return (
		<Modal
			maxWidth="960px"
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
			<div className={style['image']}>
				<img src={(imagesList as any)[currentImage] as string} alt="novatar" />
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
					<div className={style.progressBar}>
						{map(range(pointsCount), (i) => {
							return (
								<div
									key={i}
									className={cx(
										style.progressPoint,
										(currentImage === i + 1 || (i === pointsCount - 1 && currentImage > i + 1)) && style.activeProgressPoint
									)}
								/>
							);
						})}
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
