import React, { useState } from 'react';
import cx from 'classnames';

import style from 'components/pages/main/MainPreSale/WhitelistBlock/WhitelistBlock.module.scss';

// import {ReactComponent as Border} from './components/whitelist-border.svg';
import block from './components/wishlist.png';
import blockTablet from './components/wishlist-tablet.png';
import blockMob from './components/wishlist-mob.png';
import { ReactComponent as WarnIcon } from 'static/icons/WarnIcon.svg';
// import { langService } from 'services/LangService';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { controller } from 'controllers/RootController';
// import { isMobileOrTabletWidth, isMobileWidth } from 'utils/responsive';
// import { langService } from 'services/LangService';
import { Button } from 'components/common/buttons/Button/Button';
// import {ReactComponent as Box} from './components/mini-box.svg';
import { observer } from 'mobx-react-lite';
import { TextField } from 'components/common/inputs/TextField/TextField';
import { UserState } from './components/userState/UserState';

export const WhitelistBlock: React.FC = observer(() => {
	// const [isBuying, setIsBuying] = useState(false);
	const isRegistered = controller.currentUser.isRegistered();
	const { isInWishlist } = controller.currentUser;
	const { email, setEmail } = controller.userProfile;

	const [warningShown, setWarningShown] = useState(false);

	const checkWarning = () => {
		if (isRegistered) {
			controller.wallet.addWalletToWishlist();
		} else if (controller.currentUser.walletId) {
			controller.currentUser.startAction(true);
		} else {
			setWarningShown(true);
		}
	};

	return (
		<section className={style.section} id={'wishlist-block'}>
			<ConstrainedBox boxClass={style.box}>
				<div className={style.wrapper}>
					<div className={style.titleBlock}>
						<h1 className={cx(style.title, 'headline-semi-large-font')}>Wishlist</h1>
						<p className={cx('body-font-20', style.description)}>
							Connect your wallet and add your email to be included in our Wishlist so
							that you get an early access to the Pre-sale! Stay tuned! You will be
							contacted 15 minutes prior the start of the Pre-sale!
						</p>
					</div>
					<div className={style.content}>
						<picture>
							<source srcSet={blockMob} media="(max-width: 767px)" />
							<source srcSet={blockTablet} media="(max-width: 1279px)" />
							<img
								src={block}
								alt="man Novatar"
								className={style.avatarBox}
								loading={'lazy'}
							/>
						</picture>
						<div className={style.leftBlock}>
							<UserState warning={warningShown && !!email} />
							{isRegistered && isInWishlist ? (
								<div className={style.inWishlistText}>
									Your wallet is already on the wishlist
								</div>
							) : (
								<>
									<div className={style.emailWrap}>
										<label htmlFor={'wishlist-email'}>E-mail</label>
										<TextField
											value={email || ''}
											onChange={(e) => {
												setEmail(e.target.value);
												if (warningShown) setWarningShown(false);
											}}
											placeholder={'example@gmail.com'}
											theme="dark"
										/>
									</div>
									<div className={style.buttonWrapper}>
										<Button
											classNames={[style.addButton]}
											onClick={() => checkWarning()}
											disabled={!email}
											id={'wishlist'}
										>
											Add me to wishlist
										</Button>
										{warningShown && !isRegistered && !!email && (
											<div className={style.emailWarning}>
												{/*<img src={warnIcon} alt="warning"/>*/}
												<WarnIcon />
												<p>
													Connect your wallet first, so that we can add
													you to the Wishlist!
												</p>
											</div>
										)}
									</div>
								</>
							)}
						</div>
					</div>
				</div>
			</ConstrainedBox>
		</section>
	);
});
