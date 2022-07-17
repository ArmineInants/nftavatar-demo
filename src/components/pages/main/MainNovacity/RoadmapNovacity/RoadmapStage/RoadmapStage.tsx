import React, {useEffect, useRef, useState} from 'react';
import cn from 'classnames';

import styles from './RoadmapStage.module.scss';
import { isMobileOrTabletWidth } from 'utils/responsive';

export interface IRoadmapStage {
	title: string;
	description?: string;
	active?: true,
	icon?: string,
}

export const RoadmapStage: React.FC<IRoadmapStage & { number: number }> = ({
  icon,
	title,
	description,
	number,
}) => {
	const [isCardHovered, setHoverCard] = useState(false);
	const [isAvatarHovered, setHoverAvatar] = useState(false);
	const box = useRef<HTMLDivElement>(null);
	const avatarIcon = useRef<HTMLImageElement>(null);
	const avatar = useRef<HTMLImageElement>(null);

	const handleClickOutside = (e: MouseEvent) => {
		if (box && box.current && !box.current.contains(e.target as Node)) {
			setHoverCard(false);
		}
		if (avatar && avatar.current && !avatar.current.contains(e.target as Node) && avatarIcon && avatarIcon.current && !avatarIcon.current.contains(e.target as Node)) {
			setHoverAvatar(false);
		}
	};
	useEffect(() => {
		document.addEventListener('click', handleClickOutside);

		return () => {
			document.removeEventListener('click', handleClickOutside);
		};
	}, []);

	return (
		<div className={cn(styles.roadmapStage, isCardHovered && !isAvatarHovered && styles.active)} ref={box}>
			<div className={styles.number} onMouseEnter={() => setHoverCard(true)} onMouseLeave={() => setHoverCard(false)} onClick={() => setHoverCard(true)}>
				{number}
			</div>
			<div className={styles.contentWrapper}>
				<div className={styles.content} onMouseEnter={() => setHoverCard(true)} onMouseLeave={() => setHoverCard(false)} onClick={() => setHoverCard(true)}>
					<h6 className={styles.title}>
						<div
							ref={avatarIcon}
						>
							{
								icon && (
									<img
										src={icon}
										alt=""
										className={styles.icon}
										onMouseEnter={() => setHoverAvatar(true)}
										onMouseLeave={() => !isMobileOrTabletWidth() && setHoverAvatar(false)}
										onClick={() => setHoverAvatar(true)}
									/>
								)
							}

						</div>
						{title}
					</h6>
					{
						description && (
							<div className={styles.description}>
								{description}
							</div>
						)
					}
				</div>
				<div className={cn(styles.avatarTooltip, isAvatarHovered && styles.avatarActive)}>
					<div className={styles.line} />
					<img
						src={icon}
						ref={avatar}
						alt=""
						className={styles.bigIcon}
					/>
				</div>
			</div>
		</div>
	);
};
