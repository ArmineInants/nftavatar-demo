import React from 'react';
import { useHistory } from 'react-router-dom';
import { observer } from 'mobx-react-lite';
import cx from 'classnames';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import style from 'components/layout/footer/Footer.module.scss';
import { ERoute } from 'enum/route';
import { Socials } from 'components/common/Socials/Socials';
import { Logo } from 'components/common/Logo/Logo';
import NewBadge from 'components/common/NewBadge';
import { Link } from 'components/common/Link/Link';
import { CURRENT_YEAR } from 'constants/constants';
import { langService } from 'services/LangService';
import { avatarPaperPath } from 'constants/static';
import { controller } from 'controllers/RootController';
import { isCoinbaseBrowser } from 'utils/browser';

interface FooterProps {
	transparent?: boolean;
	id?: string;
}

const isTripleClick = (() => {
	let cnt = 0

	return () => {
		cnt++
		if(cnt > 0)
			setTimeout(() => cnt = 0, 500)

		if(cnt >=3) {
			cnt = 0
			return true
		}

		return false
	}
})()
/***********************************************/

export const Footer: React.FC<FooterProps> = observer(({ transparent }) => {
	const { scrollIntoView } = controller.home.appearingNovacity;
	const history = useHistory()

	const onClick = () => {
		if (isTripleClick()) history.push(ERoute.DebugInfo)
	}
	return (
		<footer
			className={cx(style.footerWrapper, style.footerWrapperDark, transparent && style.transparent)}
			id="footer"
		>
			<ConstrainedBox>
				<div className={style.footer}>
					<div className={style.logoWrapper}>
						<Logo
							className={style.logoAndCopyright}
							onClick={() => window.scrollTo({ top: 0 })}
							hoverPink
						/>
					</div>
					<div className={style.usefulLinks}>
						<ul className={style.usefulLinks__list}>
							<li className={style.usefulLinks__list__item}>
								<Link
									to={ERoute.Main}
									onClick={() => scrollIntoView('novacity-block2-section')}
								>
									{langService.getTranslationByPath('pages', 'about', 'title')}
								</Link>
							</li>
							<li className={style.usefulLinks__list__item}>
								<Link to={ERoute.Main} onClick={() => scrollIntoView('roadmap-novacity')}>
									Roadmap
								</Link>
							</li>
						</ul>
						<ul className={style.usefulLinks__list}>
							<li className={style.usefulLinks__list__item}>
								<Link to={ERoute.Comics} id="Comics">
									Comics
									<NewBadge
										className={style.newBadge}
									/>
								</Link>
							</li>
							<li className={style.usefulLinks__list__item}>
								<Link href={avatarPaperPath}>Novatar Paper</Link>
							</li>
						</ul>
					</div>
					<div className={style.contactUs}>
						<div className={style.contactUs__socials}>
							<a
								href={
									!isCoinbaseBrowser()
										? `mailto:support@thenovatar.com`
										: undefined
								}
								onClick={controller.share.copyContactUsMail}
								className={cx('nipple-font-color', style.contactUs__email)}
							>
								support@thenovatar.com
							</a>
						</div>
						<div className={style.contactUsSocials}>
							<Socials listClass={style.contactUs__socialLinks} theme="bordered" />
						</div>
					</div>
				</div>
				<div className={style.footerBottom}>
					<div className={cx('footer-font-12', 'moon-font-color')} onClick={onClick}>
						{`© ${CURRENT_YEAR} Novatar. All rights reserved.`}
					</div>
					<div className={style.footerBottom__infoLinks}>
						<Link
							className={style.footerBottom__infoLinks__link}
							to={ERoute.TermsOfUse}
							linkType="underline"
						>
							{langService.getTranslationByPath('pages', 'terms', 'title')}
						</Link>
						<Link
							className={style.footerBottom__infoLinks__link}
							to={ERoute.PrivacyPolicy}
							linkType="underline"
						>
							{langService.getTranslationByPath('pages', 'privacy', 'title')}
						</Link>
					</div>
				</div>
			</ConstrainedBox>
		</footer>
	);
});
