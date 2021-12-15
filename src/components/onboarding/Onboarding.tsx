import React, { useEffect } from 'react';
import cx from 'classnames';

import style from 'components/onboarding/Onboarding.module.scss';
import { controller } from 'controllers/RootController';
import { observer } from 'mobx-react-lite';
import { Button } from 'components/common/buttons/Button/Button';
import { useWindowDimensions } from 'hooks/useWindowDimensions';
import { ExitIcon } from 'components/common/icons/ExitIcon';
import { ReactComponent as CircleCrossIcon } from 'static/icons/CircleCrossIcon.svg';
import { bodyOverflowYDefault } from 'constants/CSS';
import { ERoute } from 'enum/route';

export const Onboarding: React.FC = observer(() => {
	const {
		isVisible,
		width,
		height,
		top,
		left,
		circleCorrections,
		contentWrapperCorrections,
		title,
		description,
		step,
		triangle,
		contentWrapper,
		endTour,
		getCoordinates,
		element,
		fixed,
		mobileTopView,
	} = controller.onboarding;

	const windowDimensions = useWindowDimensions();

	const circleStyle = () => {
		const biggerDimension = width > height ? width + 20 : height + 20;

		return {
			width:
				(circleCorrections.isRectangular ? width : biggerDimension) +
				circleCorrections.width,
			height:
				(circleCorrections.isRectangular ? height : biggerDimension) +
				circleCorrections.height,
			top: top + circleCorrections.top,
			left: left + circleCorrections.left,
			borderRadius: circleCorrections.isRectangular ? 24 : 100,
		};
	};

	useEffect(() => {
		const body = document.getElementsByTagName('body')[0];
		if (isVisible) {
			if (controller.router.currentPage === ERoute.Main) {
				body.style.overflowY = 'hidden';
				body.style.position = 'fixed';
				body.style.width = '100%';
			} else {
				body.style.overflowY = 'hidden';
			}
		} else {
			body.style.overflowY = bodyOverflowYDefault;
			body.style.position = '';
			body.style.width = '';
		}
	}, [isVisible]);

	useEffect(() => {
		element && getCoordinates(element, fixed);
	}, []);

	return (
		<>
			<div className={cx({ [style.blockerWall]: true, [style.hidden]: !isVisible })} />
			<div
				className={cx({ [style.onboardWrapper]: true, [style.hidden]: !isVisible })}
				style={{
					height: Math.max(
						document.body.scrollHeight,
						document.documentElement.scrollHeight,
						document.body.offsetHeight,
						document.documentElement.offsetHeight,
						document.body.clientHeight,
						document.documentElement.clientHeight
					),
				}}
				onClick={(e) => {
					e.stopPropagation();
					e.preventDefault();
				}}
			>
				<div className={style.circle} id={'onboardingCircle'} style={circleStyle()} />
				<div
					style={
						windowDimensions.width > 768
							? {
									top:
										typeof contentWrapper.top === 'number'
											? contentWrapper.top + contentWrapperCorrections.top
											: contentWrapper.top,
									left:
										typeof contentWrapper.left === 'number'
											? contentWrapper.left + contentWrapperCorrections.left
											: contentWrapper.left,
									bottom: contentWrapper.bottom,
									position: contentWrapper.position,
									right: contentWrapper.right,
									width: contentWrapper.width,
									maxWidth: contentWrapper.maxWidth,
							  }
							: {}
					}
					className={cx(
						style.contentWrapper,
						mobileTopView
							? style.contentWrapper__topMobile
							: style.contentWrapper__bottomMobile
					)}
					id={'onboardingContentWrapper'}
				>
					<div
						className={style.triangle}
						style={{
							left: triangle.left,
							top: triangle.top,
							transform: triangle.rotate,
						}}
					/>
					{step.of !== 1 && (
						<div className={cx('body-medium-font', style.headerWrapper)}>
							Step {step.number} of {step.of}
							<div className={style.exitIcon} onClick={endTour}>
								<ExitIcon />
							</div>
						</div>
					)}
					<div className={cx('headline-semi-micro-font')}>{title}</div>
					<div className={cx('body-medium-font')}>{description}</div>
					<div className={style.buttonsWrapper}>
						<div
							className={cx('button-micro-font', style.skipAllWrapper)}
							onClick={endTour}
						>
							<CircleCrossIcon />
							<span>Skip all</span>
						</div>

						<div className={style.nextTipButtonWrapper}>
							<Button id={'nextTipButton'} fullWidth>
								{step.number !== step.of ? 'Next' : 'Got it'}
							</Button>
						</div>
					</div>
				</div>
			</div>
		</>
	);
});
