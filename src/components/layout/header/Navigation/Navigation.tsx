import React, { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import cx from 'classnames';
import styles from 'components/layout/header/Navigation/Navigation.module.scss';
import NewBadge from 'components/common/NewBadge';
import { COMMON_PATHS } from 'utils/navigation';
import { controller } from 'controllers/RootController';
import { observer } from 'mobx-react-lite';

export const Navigation: React.FC = observer(() => {
	const location = useLocation();
	const [currentRoute, setCurrentRoute] = useState<string>(location.pathname);
	const { highlightedPages } = controller.router;
	const { scrollIntoView } = controller.home.appearingNovacity;

	useEffect(() => {
		setCurrentRoute(location.pathname);
	}, [location.pathname]);

	return (
		<div className={styles.menu}>
			{COMMON_PATHS.map((path, index) => {
				return (
					<div
						key={index}
						className={cx(styles.linkWrapper, {
							[styles[`linkWrapper--active`]]: currentRoute === path.url,
						})}
						{...(path.id && { id: path.id })}
					>
						<div className={cx(styles.icon)}>{path.icon}</div>
						{!!path.isWithMark && <div className={styles.mark} />}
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
							onClick={(e) => {
								if (path.blockId) {
									e.stopPropagation();
									scrollIntoView(path.blockId);
								}
							}}
							id={path.name}
						>
							{path.name}
							{
								path.isNew && (
									<NewBadge
										className={styles.newBadge}
									/>
								)
							}
						</NavLink>
					</div>
				);
			})}
		</div>
	);
});
