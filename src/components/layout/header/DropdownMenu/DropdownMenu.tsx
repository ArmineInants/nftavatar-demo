import React from 'react';
import { Link } from 'react-router-dom';
import cx from 'classnames';
import { observer } from 'mobx-react-lite';

import style from 'components/layout/header/DropdownMenu/DropdownMenu.module.scss';
import { controller } from 'controllers/RootController';
import { ReactComponent as LogoutIcon } from 'static/icons/Header/LogoutIcon.svg';
import { langService } from 'services/LangService';
import { Notification } from 'components/layout/header/Notification/Notification';
import { ONLY_AUTH_PATHS } from 'utils/navigation';
import { ERoute } from 'enum/route';
import { getReplacedUrlById } from 'utils/url';

interface MenuItemProps {
	url: string;
	icon?: string | React.ReactNode;
	name: string;
	counter?: number;
	onClick?: (e: any) => void;
}

const LinkWrapper: React.FC<{ url: string; children: React.ReactNode }> = ({ url, children }) => {
	if (url) {
		return (
			<Link className={style.dropdownMenu__list__item} to={url}>
				{children}
			</Link>
		);
	}
	return <span className={style.dropdownMenu__list__item}>{children}</span>;
};

const MenuItem: React.FC<MenuItemProps> = ({ url, icon, name, counter, onClick }) => {
	return (
		<li onClick={onClick}>
			<LinkWrapper url={url}>
				{icon}
				<span className={style.dropdownMenu__list__item__text + ' body-medium-font'}>
					{name}
					{!!counter && (
						<Notification
							countOfNotifications={counter || 0}
							className={style.dropdownMenu__list__item__badge}
						/>
					)}
				</span>
			</LinkWrapper>
		</li>
	);
};

export const DropdownMenu: React.FC<{ isOpen: boolean }> = observer(({ isOpen }) => {
	const { logout, walletId, unreadTransactions, isRegistered, startAction } =
		controller.currentUser;

	return (
		<div className={cx(style.dropdownMenu, isOpen && style[`dropdownMenu--active`])}>
			<ul className={style.dropdownMenu__list}>
				{ONLY_AUTH_PATHS.map((path, index) => {
					return (
						<MenuItem
							key={index}
							url=""
							icon={path.icon}
							name={path.name}
							counter={
								path.url === ERoute.CabinetTransactions ? unreadTransactions : 0
							}
							onClick={async () => {
								if (!isRegistered()) {
									await startAction();
								}

								if (isRegistered()) {
									const route =
										path.url && path.url === ERoute.User
											? getReplacedUrlById(
													ERoute.User,
													walletId === null ? '' : walletId
											  )
											: path.url;
									controller.router.changePage(route);
								}
							}}
						/>
					);
				})}
				<MenuItem
					onClick={logout}
					url={''}
					icon={<LogoutIcon />}
					name={langService.getTranslationByPath('common', 'logout')}
				/>
			</ul>
		</div>
	);
});
