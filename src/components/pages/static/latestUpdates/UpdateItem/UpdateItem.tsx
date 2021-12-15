import React from 'react';
import Markdown from 'react-markdown';

import { ILatestUpdate } from 'interfaces/LatestUpdate';
import styles from 'components/pages/static/latestUpdates/UpdateItem/UpdateItem.module.scss';

interface UpdateItemProps {
	update: ILatestUpdate;
}

export const UpdateItem: React.FC<UpdateItemProps> = ({ update }) => {
	return (
		<div className={styles['release']}>
			<h2 className={styles['release__title']}>{update.date}</h2>
			<h3 className={styles['release__subtitle']}>{update.title}</h3>
			<div>
				<Markdown linkTarget={'_blank'}>{update.content}</Markdown>
			</div>
		</div>
	);
};
