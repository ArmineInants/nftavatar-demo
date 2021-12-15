import React from 'react';
import cx from 'classnames';

import styles from 'components/pages/arena/ArenaSection/ArenaSection.module.scss';
import { Link } from 'react-router-dom';

interface ArenaSectionProps {
	title?: string;
	icon?: React.ReactNode;
	header?: React.ReactNode;
	className?: string;
	contentClassName?: string;
	buttonLinkTo?: string;
	onButtonClick?: () => void;
	isShowButton?: boolean;
	isHeaderVisible?: boolean;
}

export const ArenaSection: React.FC<ArenaSectionProps> = ({
	title,
	icon,
	header,
	buttonLinkTo,
	onButtonClick,
	isShowButton = true,
	isHeaderVisible = true,
	className,
	contentClassName,
	children,
}) => {
	const renderButton = (children: React.ReactChild) => {
		return buttonLinkTo ? <Link to={buttonLinkTo}>{children}</Link> : children;
	};

	return (
		<section
			className={cx(styles.section, className, !isHeaderVisible && styles.sectionOnlyContent)}
		>
			{header || (
				<div
					className={cx(
						styles.sectionHeader,
						!isHeaderVisible && styles.sectionHeaderHidden
					)}
				>
					<div className={styles.sectionHeaderMain}>
						{icon && <span className={styles.sectionHeaderIcon}>{icon}</span>}
						{title && (
							<h3
								className={cx(
									styles.sectionHeaderTitle,
									'headline-semi-micro-font',
									'primary-font-color'
								)}
							>
								{title}
							</h3>
						)}
					</div>
					{isShowButton &&
						renderButton(
							<button
								className={cx(styles.sectionHeaderButton, 'button-micro-font')}
								onClick={onButtonClick}
							>
								<span className="accent-font-color">View All</span>
							</button>
						)}
				</div>
			)}
			<div className={cx(styles.sectionContent, contentClassName)}>{children}</div>
		</section>
	);
};
