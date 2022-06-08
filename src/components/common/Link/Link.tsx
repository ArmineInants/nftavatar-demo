import React from 'react';
import { Link as DomLink } from 'react-router-dom';
import cx from 'classnames';

import style from 'components/common/Link/Link.module.scss';

export interface LinkProps {
	id?: string;
	to?: string;
	href?: string;
	className?: string;
	onClick?: (e: any) => void;
	children: React.ReactNode[] | any;
	linkType?: 'underline';
}

export const Link: React.FC<LinkProps> = ({ to, href, linkType, children, onClick, className, id }) => {
	const classNames = cx(style.link, className, {
		[style[`link--${linkType}`]]: linkType,
	});

	if (to) {
		return (
			<DomLink to={to} className={classNames} onClick={onClick} id={id}>
				{children}
			</DomLink>
		);
	}

	return (
		<a className={classNames} target="_blank" rel="noreferrer" href={href} id={id}>
			{children}
		</a>
	);
};
