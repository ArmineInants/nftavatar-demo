import React from 'react';
import { Link } from 'react-router-dom';
import cx from 'classnames';
import { observer } from 'mobx-react-lite';

import { controller } from 'controllers/RootController';
import { ReactComponent as LogoutIcon } from '../images/logout-icon.svg';
import { Notification } from 'components/layout/header/Notification/Notification';

import style from 'components/pages/main/MainPreSale/SubscribeForUpdates/components/DropdownMenu/DropdownMenu.module.scss';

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
  const { logout } = controller.currentUser;

  return (
    <div className={cx(style.dropdownMenu, isOpen && style[`dropdownMenu--active`])}>
      <ul className={style.dropdownMenu__list}>
        <MenuItem
          onClick={logout}
          url={''}
          icon={<LogoutIcon />}
          name={'Disconnect wallet'}
        />
      </ul>
    </div>
  );
});
