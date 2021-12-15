import React from 'react';
import RCTooltip from 'rc-tooltip';
import 'rc-tooltip/assets/bootstrap.css';
import { Tooltip } from 'components/common/Tooltip/Tooltip';
import 'components/common/TooltipWrapper/TooltipWrapper.scss';

interface TooltipWrapperProps {
	isOpened: boolean;
	label?: string;
	text?: string;
}

export const TooltipWrapper: React.FC<TooltipWrapperProps> = ({
	children,
	label,
	text,
	isOpened,
}) => {
	return (
		<RCTooltip
			placement="top"
			visible={isOpened}
			destroyTooltipOnHide={{ keepParent: false }}
			overlayStyle={{
				opacity: 'unset',
			}}
			overlayInnerStyle={{
				backgroundColor: 'unset',
				boxShadow: 'unset',
				color: 'unset',
			}}
			align={{
				offset: [0, 8],
			}}
			overlay={<Tooltip label={label} text={text} hideArrowOnMobile />}
		>
			<div>{children}</div>
		</RCTooltip>
	);
};
