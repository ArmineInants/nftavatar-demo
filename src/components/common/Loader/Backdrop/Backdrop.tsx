import React, { useEffect, useRef, useState } from 'react';
import cx from 'classnames';
import { Loader } from 'components/common/Loader/Loader';
import style from 'components/common/Loader/Backdrop/Backdrop.module.scss';
import { observer } from 'mobx-react-lite';
import { controller } from 'controllers/RootController';
import { Button } from 'components/common/buttons/Button/Button';
import { langService } from 'services/LangService';
import { isMobileWidth } from 'utils/responsive';

export const Backdrop: React.FC = observer(() => {
	const { isGlobalLoading } = controller;
	const [message, setMessage] = useState<string>('');
	const messageShowTimeoutRef = useRef<any>(null);

	useEffect(() => {
		if (isGlobalLoading) {
			messageShowTimeoutRef.current = setTimeout(() => {
				setMessage(langService.getTranslationByPath('errors', 'reloadTooLongError'));
			}, 3 * 60 * 1000);
		} else {
			clearTimeout(messageShowTimeoutRef.current);
		}
	}, [isGlobalLoading]);

	return (
		<div className={cx(style.backdrop, isGlobalLoading && style['backdrop--opened'])}>
			<div className={style.backdrop__loaderWrapper}>
				<Loader size={40} color={'white'} />
			</div>
			{message.length > 0 && (
				<div className={style.backdrop__messageWrapper}>
					<span
						className={cx('body-small-font', style.backdrop__messageWrapper__message)}
					>
						{message}
					</span>
					<Button
						classNames={[style.backdrop__messageWrapper__button]}
						onClick={() => window.location.reload()}
						buttonType="transparent"
						size="small"
						width={isMobileWidth() ? 71 : 144}
					>
						{langService.getTranslationByPath('common', 'reload')}
					</Button>
				</div>
			)}
		</div>
	);
});
