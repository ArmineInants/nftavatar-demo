import React from 'react';
import style from 'components/common/buttons/SwitchButton/SwitchButton.module.scss';
import cx from 'classnames';

interface ISwitchButtonProps {
	onClick: () => void;
	buttonClassName?: string;
	switchType: string;
	switchCondition: string;
	icon?: React.ReactNode;
	title: string;
	counter?: number | string;
	counterClassName?: string;
	size?: 'small' | 'default';
}

export const SwitchButton: React.FC<ISwitchButtonProps> = (props) => {
	const {
		onClick,
		buttonClassName,
		switchType,
		switchCondition,
		icon,
		title,
		counter,
		counterClassName,
		size = 'default',
	} = props;

	return (
		<div className={cx(style.buttonContainer, buttonClassName)}>
			<button
				onClick={onClick}
				className={cx(
					{
						[style.shiftButton]: true,
						[style.selectedButton]: switchCondition === switchType,
					},
					style[size]
				)}
			>
				{icon && <span className={style.icon}>{icon}</span>}
				<h3 className={cx(style.title, 'primary-font-color')}>{title}</h3>
				{Boolean(counter) && counter !== '0' && (
					<div className={cx(style.counter, counterClassName)}>
						<h6 className="body-micro-font primary-font-color">{counter}</h6>
					</div>
				)}
			</button>
			{switchCondition === switchType && <div className={style.underline} />}
		</div>
	);
};
