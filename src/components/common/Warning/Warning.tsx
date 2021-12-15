import React from 'react';
import cx from 'classnames';
import style from 'components/common/Warning/Warning.module.scss';

import { ReactComponent as WarningIcon } from 'static/icons/WarningIcon.svg';
import { langService } from 'services/LangService';

export const Warning: React.FC = ({ children }) => {
	return (
		<div className={style.warning}>
			<div className={style.warning__content}>
				<div className={style.warning__content__icon}>
					<WarningIcon width="20px" height="20px" fill="#FFB800" />
				</div>
				<div className={style.warning__content__text}>
					<div className={cx(style.warning__title, 'sky-font-color')}>
						{langService.getTranslationByPath('common', 'warning')}!
					</div>
					<div className={style.warning__message}>{children}</div>
				</div>
			</div>
		</div>
	);
};
