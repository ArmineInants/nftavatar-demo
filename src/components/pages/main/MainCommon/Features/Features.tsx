import React, { useState } from 'react';
import cx from 'classnames';

import { SectionCommonWrapper } from 'components/pages/main/MainCommon/SectionCommonWrapper/SectionCommonWrapper';
import { GradientText } from 'components/common/GradientText/GradientText';
import { FeatureItem } from 'components/pages/main/MainCommon/Features/FeatureItem/FeatureItem';
import gradientSvg from 'static/icons/MainPage/the-features-gradient.svg';
import styles from 'components/pages/main/MainCommon/Features/Features.module.scss';
import en from 'constants/translationSource/en.json';
import { langService } from 'services/LangService';

// TODO: когда будет локализация, сделать хелпер
const FEATURE_LIST = Object.values(en.landing.features.items);

export const Features: React.FC = () => {
	const [featureNumber, setFeatureNumber] = useState(0);

	const featureImage = (
		<div className={styles['features__image-wrapper']}>
			<img
				className={styles['video__content-image']}
				src={`http://via.placeholder.com/850x550?text=Screen%20Site%20${featureNumber + 1}`}
				alt="Screen Site"
			/>
		</div>
	);

	return (
		<SectionCommonWrapper
			title={langService.getTranslationByPath('landing', 'features', 'title')}
			wrapperClass={styles['features__row']}
			paddingTop={233}
			titleTop={54}
			id={'parallax-home-2'}
		>
			<div className={cx(styles['features__slider-wrapper'], 'show-tablet')}>
				<div className={styles['features__slider-inner']}>
					{FEATURE_LIST.map((feature, index) => (
						<div key={index} className={styles['features__slider-item']}>
							<FeatureItem
								title={feature.title}
								description={feature.description}
								isActive={featureNumber === index}
								onClick={() => setFeatureNumber(index)}
							/>
						</div>
					))}
				</div>
			</div>
			<div className={styles['features__image']}>{featureImage}</div>
			<div className={styles['features__content']}>
				<h3
					className={cx(
						styles['features__subtitle'],
						'headline-medium-font',
						'primary-font-color'
					)}
				>
					{langService.getTranslationReactNode(
						(path) => path('landing', 'features', 'header'),
						(t) =>
							t(
								<GradientText svg={gradientSvg} svgClass={styles['features__svg']}>
									{langService.getTranslationByPath(
										'landing',
										'features',
										'headerInner'
									)}
								</GradientText>
							)
					)}
				</h3>
				<p
					className={cx(
						styles['features__desc'],
						'body-semi-large-font',
						'moon-font-color'
					)}
				>
					{langService.getTranslationByPath('landing', 'features', 'description')}
				</p>
				<div className="hidden-tablet">
					{FEATURE_LIST.map((feature, index) => (
						<FeatureItem
							key={index}
							title={feature.title}
							description={feature.description}
							isActive={featureNumber === index}
							onClick={() => setFeatureNumber(index)}
						/>
					))}
				</div>
			</div>
		</SectionCommonWrapper>
	);
};
