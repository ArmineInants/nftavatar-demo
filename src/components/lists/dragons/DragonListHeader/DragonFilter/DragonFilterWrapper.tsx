import React, { useEffect, useRef } from 'react';
import { observer } from 'mobx-react-lite';
import style from 'components/lists/dragons/DragonListHeader/DragonFilter/DragonFilter.module.scss';
import { Dropdown } from 'components/common/Dropdown/Dropdown';
import { Button, ButtonProps } from 'components/common/buttons/Button/Button';
import cx from 'classnames';
import { CrossIconInline } from 'components/common/icons/CrossIconInline';
import { langService } from 'services/LangService';

interface IDragonFilterWrapperProps {
	label: string;
	onFilterSave: () => void;
	onFilterReset: () => void;
	isOpened: boolean;
	onChangeOpenState: (newOpenState: boolean) => void;
	onOpenCloseCallback?: (isOpened: boolean) => void;
	isFilled: boolean;
	isDisabledButtons?: boolean;
	isBottomGradient?: boolean;
	onScroll?: () => void;
	dropSide?: 'left' | 'right';
}

const CrossIcon: React.FC<{ onClick: () => void }> = ({ onClick }) => {
	const onClickHandler = (e: React.MouseEvent) => {
		e.stopPropagation();
		onClick();
	};
	return (
		<div className={style.crossIcon} onClick={onClickHandler}>
			<CrossIconInline />
		</div>
	);
};

export const DragonFilterWrapper: React.FC<IDragonFilterWrapperProps> = observer(
	({
		onFilterSave,
		onFilterReset,
		label,
		children,
		isOpened,
		onChangeOpenState,
		onOpenCloseCallback,
		isFilled,
		isDisabledButtons,
		isBottomGradient,
		onScroll,
		dropSide = 'right',
	}) => {
		const dragonFilterContentRef = useRef<HTMLDivElement>(null);
		const icon = !isFilled
			? undefined
			: ({
					component: <CrossIcon onClick={onFilterReset} />,
					gap: 6,
					side: 'right',
			  } as ButtonProps['icon']);

		useEffect(() => {
			isOpened &&
				dragonFilterContentRef.current?.scrollTo({
					top: 0,
				});
		}, [isOpened]);

		return (
			<div className={style.dragonFilterWrapper}>
				<Dropdown
					textFieldValue={label}
					isOpened={isOpened}
					onChangeOpenState={onChangeOpenState}
					onOpenCloseCallback={onOpenCloseCallback}
					icon={icon}
					dropSide={dropSide}
					buttonClassNames={cx({
						[style.filterFilled]: isFilled,
						[style.dropdownButton]: true,
					})}
					className={style.dropdown}
				>
					<div className={style.dragonFilterInner}>
						<div
							ref={dragonFilterContentRef}
							onScroll={onScroll}
							className={style.dragonFilterContent}
						>
							{children}
						</div>
						<div className={style.dragonFilterControls}>
							{isBottomGradient && <div className={style.bottomGradient} />}
							<Button
								fullWidth={true}
								elevation={false}
								onClick={onFilterReset}
								disabled={isDisabledButtons}
							>
								{langService.getTranslationByPath('common', 'reset')}
							</Button>
							<Button
								fullWidth={true}
								buttonType={'void'}
								onClick={onFilterSave}
								disabled={isDisabledButtons}
							>
								{langService.getTranslationByPath('common', 'save')}
							</Button>
						</div>
					</div>
				</Dropdown>
			</div>
		);
	}
);
