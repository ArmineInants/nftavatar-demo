import React from 'react';
import { Link } from 'react-router-dom';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import style from 'components/layout/footer/Footer.module.scss';
import { ERoute } from 'enum/route';
import cx from 'classnames';
// import Logo from 'static/icons/Header/Logo.png';
import { Socials } from 'components/common/Socials/Socials';
import { CURRENT_YEAR, PROJECT_NAME } from 'constants/constants';
import { langService } from 'services/LangService';
import { avatarPaperPath } from 'constants/static';
import { controller } from 'controllers/RootController';
import { isCoinbaseBrowser } from 'utils/browser';
import { viewportScrollTo } from 'utils/viewport';

export const Footer: React.FC = () => {
	return (
		<footer className={cx(style.footerWrapper, style.footerWrapperDark)}>
			<ConstrainedBox>
				<div className={style.footer}>
					<div className={style.logoAndCopyright}>
						<Link
							to={ERoute.Main}
							onClick={() => window.scrollTo({ top: 0 })}
							className={cx(
								style.logoAndCopyright__logoWrapper,
								'hover-transformation'
							)}
						>
							{/* <img
								className={style.logoAndCopyright__logo}
								src={Logo}
								alt="novatar logo"
								width={40}
								height={40}
							/> */}
							<h3
								className={cx(
									'sky-font-color',
									'footer-headline-font',
									style.logoAndCopyright__logoTitle
								)}
							>
								{PROJECT_NAME}
							</h3>
						</Link>
					</div>
					<div className={style.usefulLinks}>
						<ul className={style.usefulLinks__list}>
							{/*
							//TODO: LEGEND COMMENTED
							<li className={style.usefulLinks__list__item}>
								<a
									href={legendPath}
									target="_blank"
									rel="noreferrer"
									className="bodyl-font-18 sky-font-color"
								>
									{langService.getTranslationByPath('common', 'legend')}
								</a>
							</li>*/}
							<li className={style.usefulLinks__list__item}>
								<Link className="footer-font-18 sky-font-color"  to={ERoute.Main} onClick={() => viewportScrollTo('how-it-works')}>
									{langService.getTranslationByPath('pages', 'about', 'title')}
								</Link>
							</li>
							<li className={style.usefulLinks__list__item}>
								<Link className="footer-font-18 sky-font-color" to={ERoute.Main} onClick={() => viewportScrollTo('roadmap')}>
									Roadmap
								</Link>
							</li>
						</ul>
						<ul className={style.usefulLinks__list}>
							{/*							<li className={style.usefulLinks__list__item}>
								<a
									className="bodyl-font-18 sky-font-color"
									target="_blank"
									rel="noreferrer"
									href={smartContractsPath}
								>
									{langService.getTranslationByPath('common', 'smartContracts')}
								</a>
							</li>*/}
							<li className={style.usefulLinks__list__item}>
								<a
									className="footer-font-18 sky-font-color"
									target="_blank"
									rel="noreferrer"
									href={avatarPaperPath}
								>
									Novatar Pater
								</a>
							</li>
							{/* <li className={style.usefulLinks__list__item}>
								<Link
									className="bodyl-font-18 sky-font-color"
									to={ERoute.LatestUpdates}
								>
									{langService.getTranslationByPath(
										'pages',
										'latestUpdates',
										'title'
									)}
								</Link>
							</li> */}
						</ul>
					</div>
					<div className={style.contactUs}>
						{/* <div className={style.contactUs__socials}>
							<span className={cx('ghost-white-font-color', 'bodyl-font-18')}>
								{langService.getTranslationByPath('common', 'contactUs')}
							</span>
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
								className={cx(
									'body-semi-large-font',
									'nipple-font-color',
									style.contactUs__email
								)}
							>
								{langService.getTranslationByPath('variable', 'contactUsEmail')}
							</a>
						</div> */}
						<div className={style.contactUs__socials}>
							{/* <span className={cx('ghost-white-font-color', 'bodyl-font-18')}>
								{langService.getTranslationByPath('common', 'askQuestion')}
							</span> */}
							<a
								href={
									!isCoinbaseBrowser()
										? `mailto:support@novatar.com`
										: undefined
								}
								onClick={controller.share.copyContactUsMail}
								className={cx(
									'body-semi-large-font',
									'nipple-font-color',
									style.contactUs__email
								)}
							>
								support@novatar.com
							</a>
						</div>
						<div className={style.contactUsSocials}>
							<Socials listClass={style.contactUs__socialLinks} />
						</div>
					</div>
				</div>
				<div className={style.footerBottom}>
					<div className={cx('footer-font-12', 'moon-font-color')}>
						{`© ${CURRENT_YEAR} Novatar. All rights reserved.`}
					</div>
					<div className={style.footerBottom__infoLinks}>
						<Link
							className={cx(
								'footer-font-12',
								style.footerBottom__infoLinks__link,
							)}
							to={''}
							// to={ERoute.TermsOfUse}
						>
							{langService.getTranslationByPath('pages', 'terms', 'title')}
						</Link>
						<Link
							className={cx(
								'footer-font-12',
								style.footerBottom__infoLinks__link,
							)}
							// to={ERoute.PrivacyPolicy}
							to={''}
						>
							{langService.getTranslationByPath('pages', 'privacy', 'title')}
						</Link>
					</div>
				</div>
			</ConstrainedBox>
		</footer>
	);
};
