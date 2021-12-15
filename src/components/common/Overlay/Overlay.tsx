import React from 'react';
import cx from 'clsx';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import styles from 'components/common/Overlay/Overlay.module.scss';

import alreadyDoneBadge from 'static/images/Overlay/already-done.svg';
import arenaOverlay from 'static/images/Overlay/arena-overlay.svg';
import breedOverlay from 'static/images/Overlay/breed-overlay.svg';
import sireOverlay from 'static/images/Overlay/sire-overlay.svg';
import arenaOverlayMobile from 'static/images/Overlay/arena-overlay-mobile.svg';
import breedOverlayMobile from 'static/images/Overlay/breed-overlay-mobile.svg';
import sireOverlayMobile from 'static/images/Overlay/sire-overlay-mobile.svg';
import marketplaceOverlay from 'static/images/Overlay/marketplace-overlay.svg';
import marketplaceOverlayMobile from 'static/images/Overlay/marketplace-overlay-mobile.svg';

interface OverlayProps {
	type: 'arena' | 'breed' | 'sire' | 'marketplace';
}

const DATA = {
	arena: {
		title: 'Arena',
		availableText: 'Coming soon',
		description: 'Dragons will be able to battle on Arena. Stay tuned to the updates!',
		overlay: arenaOverlay,
		mobileOverlay: arenaOverlayMobile,
	},
	breed: {
		title: 'Breed',
		availableText: 'Coming soon',
		description: '',
		overlay: breedOverlay,
		mobileOverlay: breedOverlayMobile,
	},
	sire: {
		title: 'Sire',
		availableText: 'Coming soon',
		description: '',
		overlay: sireOverlay,
		mobileOverlay: sireOverlayMobile,
	},
	marketplace: {
		title: 'Marketplace',
		availableText: 'Coming soon',
		description: 'Marketplace will be available soon! Stay tuned to the updates.',
		overlay: marketplaceOverlay,
		mobileOverlay: marketplaceOverlayMobile,
	},
};

export const Overlay: React.FC<OverlayProps> = ({ type }) => {
	return (
		<ConstrainedBox>
			<div className={styles.content}>
				<picture>
					<source srcSet={DATA[type].overlay} media="(min-width: 769px)" />
					<img
						className={styles.image}
						src={DATA[type].mobileOverlay}
						alt={`${DATA[type].title} overlay`}
					/>
				</picture>

				<div className={styles.banner}>
					<div className={styles.header}>
						<div className={styles.done}>
							<img src={alreadyDoneBadge} alt="Already done" />
						</div>
						<h1 className="headline-semi-large-font sky-font-color">
							{DATA[type].title}
						</h1>
					</div>
					<p className={cx(styles.description, 'body-medium-font')}>
						{DATA[type].description}
					</p>
					<div className={styles.available}>
						<h3 className="body-medium-font">{DATA[type].availableText}</h3>
					</div>
				</div>
			</div>
		</ConstrainedBox>
	);
};
