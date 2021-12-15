import React, { useRef, useState } from 'react';
import { observer } from 'mobx-react-lite';
import { controller } from 'controllers/RootController';
import { Modal } from 'components/common/modal/Modal';
import { Button } from 'components/common/buttons/Button/Button';
import cx from 'classnames';
import style from 'components/modals/share/ModalShare.module.scss';
import { ESocial, ShareButton } from 'components/common/buttons/ShareButton/ShareButton';

import BlackDragon from 'static/images/BlackDragon.png';
import { LinkIcon } from 'components/common/icons/LinkIcon';
import { GreenCheckIcon } from 'components/common/icons/GreenCheckIcon';
import { EEntityType } from 'enum/entity';
import { langService } from 'services/LangService';

export const ModalShare: React.FC = observer(() => {
	const inputRef = useRef<HTMLInputElement>(null);
	const [isCopied, setIsCopied] = useState<boolean>(false);
	const shareController = controller.share;
	const entity = shareController.entity;

	const url = window.location.toString();

	const copyUrl = async () => {
		const isCopied = await shareController.onCopy();
		if (isCopied) {
			setIsCopied(true);
		} else {
			if (!inputRef.current) return;
			inputRef.current.select();
			document.execCommand('copy');
			setIsCopied(true);
		}
	};

	return (
		<Modal
			header={{
				type: 'image',
				content: shareController.entity?.type === EEntityType.DRAGON ? BlackDragon : '',
			}}
			isOpened={!!entity}
			onCancel={() => {
				setIsCopied(false);
				controller.share.closeShare();
			}}
			maxWidth={'560px'}
			isRemovedMobalBoxPaddingOnMobile
		>
			<div
				className={cx(
					style.modalContent,
					shareController.entity?.type === EEntityType.DRAGON &&
						style['modalContent--bigMargin']
				)}
			>
				<h4
					className={cx(
						'accent-font-color',
						'headline-semi-small-font',
						style.modalContentTitle
					)}
				>
					{langService.getTranslationByPath('share', 'text')}
				</h4>
				<div className={style.shareWrapper}>
					<ShareButton url={url} type={ESocial.TWITTER} />
					<ShareButton url={url} type={ESocial.FACEBOOK} />
					<ShareButton url={url} type={ESocial.REDDIT} />
					<ShareButton url={url} type={ESocial.WHATSAPP} />
					<ShareButton url={url} type={ESocial.TELEGRAM} />
				</div>
				<div className={style.footnote}>
					<div className={style.footnote__line} />
					<span className="moon-font-color body-small-font">
						{langService.getTranslationByPath('share', 'orCopy')}
					</span>
					<div className={style.footnote__line} />
				</div>
				<div className={style.copyField}>
					<input
						ref={inputRef}
						className={cx(
							style.copyField__input,
							'body-medium-font',
							'primary-font-color'
						)}
						type="text"
						defaultValue={entity ? shareController.getUrl() : ''}
						readOnly
					/>
					<Button
						classNames={[style.copyField__button]}
						onClick={copyUrl}
						size="small"
						fontSize="small"
						icon={{
							component: isCopied ? <GreenCheckIcon /> : <LinkIcon />,
							side: 'left',
							gap: 6,
						}}
					>
						{isCopied
							? langService.getTranslationByPath('notifications', 'copied')
							: langService.getTranslationByPath('common', 'copyLink')}
					</Button>
				</div>
			</div>
		</Modal>
	);
});
