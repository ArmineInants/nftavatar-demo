import React, { useEffect, useRef, useState } from 'react';
import cx from 'classnames';

import { AngleBottomIcon } from 'components/common/icons/AngleBottomIcon';
import { TextField, TextFieldProps } from 'components/common/inputs/TextField/TextField';

import 'components/common/inputs/ComboBox/ComboBox.scss';

interface ComboBoxProps extends TextFieldProps {
	children: React.ReactNode[] | any;
	onChangeCallback?: (state: number | string | null) => void;
	defaultValue?: number | string;
	angleIcon?: boolean;
	fitContent?: boolean;
}

export const ComboBox: React.FC<ComboBoxProps> = ({
	children,
	onChangeCallback,
	defaultValue = null,
	angleIcon = true,
	fitContent = false,
	className,
	...props
}) => {
	// valueState определяет текущей value (value текущего выбрнного элемента).
	// Может быть null в случае если defaultValue не соответствует ни одному value элементов списка,
	// либо defaultValue не указан вообще.
	const [valueState, setValueState] = useState<number | string | null>(() => {
		if (defaultValue) {
			const node = children.find(
				(node: React.ReactElement) => node.props.value === defaultValue
			);
			return node ? node.props.value : null;
		}
		return null;
	});

	// fieldState определяет что отрисовано внутри текстового поля выпадающего списка.
	// Если не был найден элемент списка value которого === valueState, то в инпут отрисуется пустая строка.

	// Соответственно если valueState === null, то в fieldState будет пустая строка.
	const [fieldState, setFieldState] = useState<number | string>(() => {
		if (valueState === null) return '';
		const node = children.find((node: React.ReactElement) => node.props.value === valueState);

		return node.props.children instanceof Object ? valueState : node.props.children;
	});

	const firstUpdate = useRef<boolean>(false);
	const combobox = useRef<HTMLInputElement>(null);
	const field = useRef<HTMLInputElement>(null);
	const list = useRef<HTMLInputElement>(null);

	useEffect(() => {
		const handleClick = () => {
			if (combobox && combobox.current) {
				combobox.current.classList.toggle('combobox--active');
			}
		};

		const handleClickOutside = (e: MouseEvent) => {
			if (combobox && combobox.current && !combobox.current.contains(e.target as Node)) {
				combobox.current.classList.remove('combobox--active');
			}
		};
		if (field && field.current && list && list.current) {
			field.current.addEventListener('click', handleClick);
			list.current.addEventListener('click', handleClick);
		}
		document.addEventListener('click', handleClickOutside);

		return () => {
			if (field && field.current && list && list.current) {
				field.current.removeEventListener('click', handleClick);
				list.current.removeEventListener('click', handleClick);
			}
			document.removeEventListener('click', handleClickOutside);
		};
	}, []);

	useEffect(() => {
		if (firstUpdate.current) {
			if (onChangeCallback) onChangeCallback(valueState);
		} else firstUpdate.current = true;
	}, [valueState, onChangeCallback]);

	useEffect(() => {
		if (props.value)
			setValueState(
				children.find(
					(node: React.ReactElement) =>
						node.props.value === props.value || node.props.children === props.value
				).props.value
			);
	}, [props.value]);

	return (
		<div ref={combobox} className="combobox">
			<div ref={field} className="combobox__field-wrapper">
				<TextField
					type="text"
					className={cx(
						'combobox__field',
						fitContent && 'combobox__field--max-content',
						className
					)}
					value={String(fieldState)}
					readOnly
					fullWidth
					cursorPointer
					{...props}
				/>
				{angleIcon && <AngleBottomIcon className="combobox__icon" />}
			</div>

			<div ref={list} className="combobox__list-wrapper">
				<div className="combobox__list">
					{children.map((node: React.ReactElement, index: number) => (
						<div
							key={index}
							onClick={() => {
								setValueState(node.props.value);

								// Если children компонента Item будет НЕ строкой (<Item value={4}><p>Four</p></Item>),
								// то отрисовываться в тектовое поле будет значение valueState (то есть value={4}).
								setFieldState(
									node.props.children instanceof Object
										? node.props.value
										: node.props.children
								);
							}}
							className={cx(
								'combobox__list__item',

								// Если передан проп isActive в Item, то он будет определять какой (или какие) элемент списка выделить как "активный"
								// Иначе активным будет тот, чье value === valueState
								node.props.isActive === undefined
									? String(node.props.value) === String(valueState) &&
											'combobox__list__item--active'
									: node.props.isActive && 'combobox__list__item--active'
							)}
						>
							{node}
						</div>
					))}
				</div>
			</div>
		</div>
	);
};
