import React, { useEffect, useRef, useState } from 'react';

import styles from './PageScroller.module.scss';
import { createScrollStopListener } from 'utils/scrollStop';
import { scrollTo } from 'utils/scrollTo';
import cx from 'classnames';

interface PageScrollerProps {
	className?: string;
	scrollHeight?: number;
	children: any;
}

export const PageScroller: React.FC<PageScrollerProps> = ({className, scrollHeight = window.visualViewport.height, children}) => {
	const [scrollTop, setScrollTop] = useState(0);

	useEffect(() => {
		const destroyListener = createScrollStopListener(
			window,
			() => {
				setScrollTop(window.scrollY);
			},
			0
		);
		return () => destroyListener(); // when App component is unmounted
	}, []);

	
	const usePreviousValue = (value: any) => {
		const ref = useRef();
		useEffect(() => {
		 	ref.current = value;
		});
		return ref.current;
	}
	const blockToBeActive = Math.ceil(scrollTop / scrollHeight);
	
	const previousScrollTop = usePreviousValue(scrollTop) || 0;
	if (scrollTop % scrollHeight !== 0) {
		if (previousScrollTop < scrollTop && blockToBeActive < children.length) {
			scrollTo(scrollHeight * blockToBeActive, 1000);
			setScrollTop(scrollHeight * blockToBeActive);
		} else if (previousScrollTop > scrollTop && blockToBeActive > 0) {
			scrollTo(scrollHeight * (blockToBeActive - 1), 1000);
			setScrollTop(scrollHeight * (blockToBeActive - 1));
		}
	}

	return (
		<div className={cx(styles.main, className)}>
			{children.map((child: any) => (
				<div style={{minHeight: `${scrollHeight}px`}}>{child}</div>
			))}
		</div>
	);
};
