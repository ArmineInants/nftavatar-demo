import React, { useState } from 'react';
import { observer } from 'mobx-react-lite';

import { controller } from 'controllers/RootController';
import { TextField } from 'components/common/inputs/TextField/TextField';
import { Button } from 'components/common/buttons/Button/Button';

import wishlistMobile from './components/wishlist-mob.png';
import wishlistTablet from './components/wishlist-tablet.png';
import wishlistDesk from './components/wishlist.png';

import style from './WhitelistBlock.module.scss';
import {UserState} from "../../main/MainPreSale/WhitelistBlock/components/userState/UserState";

export const Wishlist: React.FC = observer(() => {
	const isRegistered = controller.currentUser.isRegistered();
	const { isInWishlist } = controller.currentUser;
	const { email, setEmail } = controller.userProfile;

	const [warningShown, setWarningShown] = useState(false);

	const checkWarning = () => {
		if (isRegistered) {
			controller.wallet.addWalletToWishlist();
		} else {
			setWarningShown(true);
		}
	};
	const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		setEmail(event.target.value);

		if (warningShown) {
			setWarningShown(false);
		}
	};

	return (
		<div className={style.wishlist}>
			<div className={style.wishlist__text}>
				<div className={style.wishlist__text__title}>
					wishlist
				</div>
				<div className={style.wishlist__text__description}>
					Join the Wishlist to get early access to the Phase 1 Sales and buy your Novatar for 0.1 ETH. You are done with the first step! Now just add your email to be included in the Wishlist.
				</div>
			</div>
			<div className={style.wishlist__form}>
				<picture>
					<source srcSet={wishlistMobile} media="(max-width: 767px)" />
					<source srcSet={wishlistTablet} media="(max-width: 1279px)" />
					<img
						src={wishlistDesk}
						alt="outline"
						className={style.wishlist__form__image}
						loading={'lazy'}
					/>
				</picture>
				<div className={style.wishlist__form__content}>
					<UserState warning={warningShown && !!email} />
					{isRegistered && isInWishlist ? (
						<div  className={style.wishlist__form__content__inWishlistText}>
							Your wallet is already on the wishlist
						</div>
					) : (
							<>
								<div className={style.wishlist__form__content__field}>
									<label htmlFor={'wishlist-email'}>E-mail</label>
									<TextField
										value={email || ''}
										onChange={handleChange}
										placeholder={'example@gmail.com'}
										theme="dark"
									/>
								</div>
								<Button
									classNames={[style.wishlist__form__content__addButton]}
									onClick={checkWarning}
									disabled={!email}
								>
									Add me to wishlist
								</Button>
							</>
					)}
				</div>
			</div>
		</div>
	);
});

export default Wishlist;
