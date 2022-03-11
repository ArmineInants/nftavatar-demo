import React, { createRef, useEffect, useRef, useState } from 'react';
import cx from 'classnames';
import style from 'components/common/modal/Modal.module.scss';
import { Button } from 'components/common/buttons/Button/Button';
import { WindowHandler } from 'components/utils/WindowHandler/WindowHandler';
import { EWindowEvent } from 'enum/windowEvents';
import { ExitIcon } from 'components/common/icons/ExitIcon';
import { langService } from 'services/LangService';
import { controller } from 'controllers/RootController';
import { isMobileWidth } from 'utils/responsive';
import { clearAllBodyScrollLocks, disableBodyScroll } from 'body-scroll-lock';
import { ERoute } from 'enum/route';

interface IModalProps {
	isOpened: boolean;
	onCancel: () => void;
	onSubmit?: () => void;
	submitLabel?: string;
	cancelLabel?: string;
	isSubmitEnabled?: boolean;
	description?: string | React.ReactElement;
	header: {
		type: 'text' | 'image' | 'custom';
		content: React.ReactElement | string;
		imageOffset?: string;
		mobileTitle?: string;
		classNames?: string;
	};
	maxWidth?: string;
	footer?: React.ReactElement | boolean;
	showSubmitButton?: boolean;
	showCancelButton?: boolean;
	showExitIcon?: boolean;
	classNames?: string[];
	contentClassNames?: string[];
	frameless?: boolean;
	isDarkMode?: boolean;
	isRemovedBottomPadding?: boolean;
	isRemovedMobalBoxPaddingOnMobile?: boolean;
	isLoadingSubmitButton?: boolean;
	isTransparentHeader?: boolean;
	content?: any;
}

export const Modal: React.FC<IModalProps> = ({
	header,
	isOpened,
	onCancel,
	onSubmit,
	children,
	submitLabel,
	cancelLabel,
	isSubmitEnabled,
	description,
	maxWidth = isMobileWidth() ? '360px' : '430px',
	footer,
	showSubmitButton = true,
	showCancelButton = false,
	showExitIcon = true,
	frameless = false,
	isDarkMode,
	isRemovedBottomPadding = false,
	isRemovedMobalBoxPaddingOnMobile = false,
	isLoadingSubmitButton = false,
	classNames = [],
	contentClassNames = [],
	isTransparentHeader = false,
}) => {
	const {
		addOnCancelMethod,
		removeOnCancelMethod,
		closeLastModal,
		openedModals,
		addOpenedModal,
		removeOpenedModal,
	} = controller.modal;
	const modalWrapperRef = useRef(null);
	const modalContentRef = createRef<HTMLDivElement>();
	const [currentPage, setCurrentPage] = useState<ERoute | string>(
		controller.router.currentPage
	);

	useEffect(() => {
		if (isOpened) {
			addOnCancelMethod(onCancel);
		}

		return () => {
			removeOnCancelMethod(onCancel);
		};
	}, [isOpened]);


	useEffect(() => {
		modalContentRef.current?.scrollTo({ top: 0 });
	}, []);

	useEffect(() => {
		const body = document.body;

		if (isOpened) {
			addOpenedModal(header.content);
		}

		if (openedModals.includes(header.content)) {
			body.classList.add('modal-open');
			disableBodyScroll(modalContentRef.current as any);
		} else if (openedModals.length < 1) {
			body.classList.remove('modal-open');
			clearAllBodyScrollLocks();
		}

		return () => {
			removeOpenedModal(header.content);
		};
	}, [isOpened, openedModals]);

	const closeWithClickAway = (e: any) => {
		if (modalWrapperRef.current && e.target.contains(modalWrapperRef.current)) {
			onCancel();
		}
	};

	useEffect(() => {
		if (isOpened) {
			setCurrentPage(controller.router.currentPage);
		}

		return () => {
			setCurrentPage('');
		};
	}, [isOpened]);

	useEffect(() => {
		if (currentPage !== controller.router.currentPage) {
			closeLastModal();
		}
	}, [controller.router.currentPage]);

	if (!isOpened) return null;

	return (
		<>
			<WindowHandler event={EWindowEvent.mousedown} callback={closeWithClickAway} />
			<div
				ref={modalWrapperRef}
				className={cx(
					style.modalWrapper,
					isOpened && style['modalWrapper--active'],
					frameless && style['modalWrapper--frameless']
				)}
			>
				<div
					style={{ maxWidth: maxWidth }}
					className={cx(
						style.modalBox,
						header.type === 'image' && style['modalBox--center'],
						frameless && style['modalBox--frameless'],
						isRemovedBottomPadding && style['modalBox--removedBottomPadding'],
						isRemovedMobalBoxPaddingOnMobile &&
							style['modalBox--removedPaddingOnMobile'],
						classNames.join(' ')
					)}
				>
					{showExitIcon && (
						<div
							onClick={onCancel}
							className={cx(
								style.modalHeaderExit,
								frameless && style['modalHeaderExit--frameless'],
								!!isDarkMode && style['modalHeaderExit--darkModeFrame']
							)}
						>
							<ExitIcon
								className={cx(
									style['modalHeaderExitIcon'],
									frameless && style['modalHeaderExitIcon--frameless']
								)}
							/>
						</div>
					)}
					{!frameless && (
						<>
							{header.type !== 'custom' && (
								<div
									className={cx(
										style.modalHeader,
										!!isDarkMode && style.darkHeader,
										!!isTransparentHeader && style.transparentHeader
									)}
								>
									{header.type === 'text' && (
										<div
											className={cx(style.modalHeaderText, header.classNames)}
										>
											{header.content}
										</div>
									)}
									{header.mobileTitle && header.type === 'image' && (
										<div className={cx(style.modalHeaderMobileText)}>
											{header.mobileTitle}
										</div>
									)}
									{header.type === 'image' && header.content !== '' && (
										<div
											className={style.modalHeaderImage}
											style={{ top: header.imageOffset || '0' }}
										>
											<img src={String(header.content)} alt="Novatars" />
										</div>
									)}
								</div>
							)}
							{header.type === 'custom' && header.content}
						</>
					)}
					{description && (
						<p className={cx('desk-body-16', style.description)}>{description}</p>
					)}
					<div
						className={cx(
							style.modalContent,
							frameless && style['modalContent--frameless'],
							header.type === 'custom' && style['modalContent--removeMarginOnMobile'],
							contentClassNames
						)}
						ref={modalContentRef}
					>
						{header.type === 'image' && header.content !== '' && (
							<img
								className={style.headerImageInContent}
								src={String(header.content)}
								alt="Novatars"
							/>
						)}
						{children}
					</div>
					{((onSubmit && showSubmitButton) || showCancelButton) && (
						<div className={style.modalButtons}>
							{showCancelButton && (
								<div className={style.modalButtonsCancel}>
									<Button
										onClick={onCancel}
										buttonType="default"
										elevation={false}
										size="medium"
										fullWidth
									>
										{cancelLabel ||
											langService.getTranslationByPath('common', 'cancel')}
									</Button>
								</div>
							)}
							{onSubmit && showSubmitButton && (
								<Button
									buttonType="void"
									size="medium"
									disabled={!isSubmitEnabled || isLoadingSubmitButton}
									onClick={onSubmit}
									isLoading={isLoadingSubmitButton}
									fullWidth
								>
									{submitLabel ||
										langService.getTranslationByPath('common', 'continue')}
								</Button>
							)}
						</div>
					)}
					{footer && <div className={style.modalFooter}>{footer}</div>}
				</div>
			</div>
		</>
	);
};
