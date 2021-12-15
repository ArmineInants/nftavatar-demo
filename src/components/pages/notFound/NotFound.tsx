import React from 'react';
import cx from 'classnames';
import { langService } from 'services/LangService';
import { Button } from 'components/common/buttons/Button/Button';
import { ERoute } from 'enum/route';
import styles from 'components/pages/notFound/NotFound.module.scss';
import Logo404 from 'static/images/Page404.svg';

export const NotFound: React.FC = () => {
	return (
		<div className={styles.pageNotFound}>
			<div className={styles.content}>
				<img className={styles.logo} src={Logo404} alt="404" />

				<h1 className={cx(styles.title, 'headline-semi-small-font', 'primary-font-color')}>
					{langService.getTranslationByPath('notFoundPage', 'title')}
				</h1>
				<p className={cx(styles.message, 'body-medium-font', 'moon-font-color')}>
					{langService.getTranslationByPath('notFoundPage', 'message')}
				</p>

				<Button
					to={ERoute.Main}
					classNames={[styles.goToMainPageBtn]}
					buttonType="void"
					size="medium"
					icon
					fullWidth
				>
					{langService.getTranslationByPath('notFoundPage', 'goToMainPageBtnLabel')}
				</Button>
			</div>
		</div>
	);
};
