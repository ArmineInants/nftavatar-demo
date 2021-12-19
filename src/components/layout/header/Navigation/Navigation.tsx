import React, { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
// import { Link } from 'components/common/Link/Link';
import cx from 'classnames';
import styles from 'components/layout/header/Navigation/Navigation.module.scss';
import { COMMON_PATHS } from 'utils/navigation';
import { controller } from 'controllers/RootController';
import { observer } from 'mobx-react-lite';
import { viewportScrollTo } from 'utils/viewport';
// import { ERoute } from 'enum/route';
// import { Notification } from 'components/layout/header/Notification/Notification';

export const Navigation: React.FC = observer(() => {
	const location = useLocation();
	const [currentRoute, setCurrentRoute] = useState<string>(location.pathname);
	const { highlightedPages } = controller.router;
	// const { getCountOfMessages } = controller.chat;

	useEffect(() => {
		setCurrentRoute(location.pathname);
	}, [location.pathname]);

	return (
		<div className={styles.menu}>
			{COMMON_PATHS.map((path, index) => {
				return (
					<div
						key={index}
						className={cx(
							styles.linkWrapper,
							{
								[styles[`linkWrapper--active`]]: currentRoute === path.url,
							},
						)}
						{...(path.id && { id: path.id })}
					>
						{/* <div className={styles.activeWrapper}>
							<div className={styles.activeLine} />
						</div> */}
						<div className={cx(styles.icon)}>{path.icon}</div>
						<NavLink
							className={cx(
								styles.linkEntity,
								{
									[styles[`linkEntity--highlighted`]]: highlightedPages.includes(
										path.url
									),
								},
								'button-small-font',
								'sky-font-color'
							)}
							to={path.isExternalUrl ? { pathname: path.url } : path.url}
							{...(path.isTargetBlank && { target: '_blank', rel: 'noreferrer' })}
							onClick={() => path.blockId ? viewportScrollTo(path.blockId) : ''}
						>
							{path.name}
							{/*{path.url === ERoute.Arena && !!getCountOfMessages && (
								<Notification
									className={styles.notification}
									countOfNotifications={getCountOfMessages}
								/>
							)}*/}
						</NavLink>
					</div>
				);
			})}
		</div>
	);
});
