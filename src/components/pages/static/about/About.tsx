import React from 'react';
import cx from 'classnames';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { StaticLayout } from 'components/pages/static/StaticLayout/StaticLayout';
import { Socials } from 'components/common/Socials/Socials';
import { HeartIconPink } from 'components/common/icons/HeartIcon';
import { ERoute } from 'enum/route';
import styles from 'components/pages/static/about/About.module.scss';
import { langService } from 'services/LangService';
import { isCoinbaseBrowser } from 'utils/browser';
import { controller } from 'controllers/RootController';

export const About: React.FC = () => {
	return (
		<ConstrainedBox>
			<StaticLayout
				title={langService.getTranslationByPath('pages', 'about', 'title')}
				wrapperClass={styles['about']}
				breadcrumbs={[
					{
						text: langService.getTranslationByPath('pages', 'main', 'title'),
						link: ERoute.Main,
					},
					{
						text: langService.getTranslationByPath('pages', 'about', 'title'),
					},
				]}
			>
				<div className={styles['about__info']}>
					<h2
						className={cx(
							styles['about__info-title'],
							'headline-semi-small-font',
							'accent-font-color'
						)}
					>
						{langService.getTranslationByPath('about', 'header')}
					</h2>
					<p
						className={cx(
							styles['about__info-paragraph'],
							'body-medium-font',
							'ravine-font-color'
						)}
					>
						{langService.getTranslationByPath('about', 'text', '1')}
					</p>
					<p
						className={cx(
							styles['about__info-paragraph'],
							'body-medium-font',
							'ravine-font-color'
						)}
					>
						{langService.getTranslationByPath('about', 'text', '2')}
					</p>
					<p
						className={cx(
							styles['about__info-paragraph'],
							'body-medium-font',
							'ravine-font-color'
						)}
					>
						{langService.getTranslationByPath('about', 'text', '3')}
					</p>
					<div className={styles['about__info-love']}>
						<HeartIconPink className={styles['about__info-love__icon']} />
						<h6
							className={cx(
								styles['about__info-love__caption'],
								'body-medium-font',
								'ravine-font-color'
							)}
						>
							{langService.getTranslationByPath('about', 'postscript')}
						</h6>
					</div>
				</div>
				<div className={styles['about__contact']}>
					<h5 className="ravine-font-color body-small-font">
						{langService.getTranslationByPath('common', 'contactUs')}
					</h5>
					<a
						href={
							!isCoinbaseBrowser()
								? `mailto:${langService.getTranslationByPath(
										'variable',
										'contactUsEmail'
								  )}`
								: undefined
						}
						onClick={controller.share.copyContactUsMail}
						className={cx(styles['about__contact-email'], 'body-semi-large-font')}
					>
						{langService.getTranslationByPath('variable', 'contactUsEmail')}
					</a>
					<h5 className="ravine-font-color body-small-font">
						{langService.getTranslationByPath('about', 'weAreInSocial')}
					</h5>
					<Socials listClass={styles['about__contact-socials']} />
				</div>
			</StaticLayout>
		</ConstrainedBox>
	);
};
