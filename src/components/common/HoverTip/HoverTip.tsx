import React, { createRef, useLayoutEffect, useState } from 'react';

import style from 'components/common/HoverTip/HoverTip.module.scss';
import { TipIcon } from 'components/common/icons/TipICon';
import cx from 'classnames';

interface IHoverTipProps {
	title: string;
	text: string;
}

export const HoverTip: React.FC<IHoverTipProps> = ({ title, text }) => {
	const myRef = createRef<HTMLDivElement>();
	const mediaMatch = window.matchMedia('(min-width: 768px)');
	const [matches, setMatches] = useState(mediaMatch.matches);
	const [tooltipPositioning, setTooltipPositioning] = useState({
		left: 0,
	});
	const [trianglePositioning, setTrianglePositioning] = useState({
		left: 0,
	});

	useLayoutEffect(() => {
		setTooltipPositioning({
			left: !matches && myRef.current ? -myRef.current.offsetLeft + 16 : 29,
		});

		setTrianglePositioning({
			left: !matches && myRef.current ? myRef.current.offsetLeft - 13 : -8,
		});

		const handler = (e: any) => setMatches(e.matches);
		mediaMatch.addListener(handler);
		return () => mediaMatch.removeListener(handler);
	}, [matches]);

	return (
		<div className={style.hoverTipWrapper} ref={myRef}>
			<div className={style.tipIconWrapper}>
				<TipIcon className={style.tipIcon} />
			</div>
			<div className={style.tipWrapper} style={tooltipPositioning}>
				<div className={style.tipWrapperTriangle} style={trianglePositioning} />
				<div className={cx('body-medium-font', style.tipTitle)}>{title}</div>
				<div className={cx('body-small-font', style.tipText)}>{text}</div>
			</div>
		</div>
	);
};
