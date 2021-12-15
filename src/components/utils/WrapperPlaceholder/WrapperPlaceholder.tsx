import { WindowHandler } from 'components/utils/WindowHandler/WindowHandler';
import { EWindowEvent } from 'enum/windowEvents';
import React, { CSSProperties, useEffect, useState } from 'react';

interface WrapperPlaceholderProps {
	defaultValues: {
		minWidth: number | string;
		minHeight: number | string;
	};
	breakpoints?: { breakpoint: number; minHeight: number | string; minWidth: number | string }[];
}

export const WrapperPlaceholder: React.FC<WrapperPlaceholderProps> = ({
	children,
	defaultValues,
	breakpoints,
}) => {
	const [styles, setStyles] = useState<CSSProperties>({
		minWidth: defaultValues.minWidth,
		minHeight: defaultValues.minHeight,
	});

	useEffect(() => {
		recalculateSizes();
	}, []);

	const recalculateSizes = (): void => {
		if (!breakpoints) return;
		breakpoints.sort(
			(breakpointA, breakpointB) => breakpointA.breakpoint - breakpointB.breakpoint
		);

		for (let i = 0; i < breakpoints.length; i++) {
			if (window.innerWidth <= breakpoints[i].breakpoint) {
				setStyles({
					minWidth: breakpoints[i].minWidth,
					minHeight: breakpoints[i].minHeight,
				});
				break;
			}
		}
	};

	return (
		<>
			{breakpoints && breakpoints.length > 0 && (
				<WindowHandler event={EWindowEvent.resize} callback={() => recalculateSizes()} />
			)}
			<div style={styles}>{children}</div>
		</>
	);
};
