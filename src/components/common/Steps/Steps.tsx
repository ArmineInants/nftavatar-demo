import React from 'react';
import cx from 'classnames';

import style from 'components/common/Steps/Steps.module.scss';

import { CrossIconInline } from 'components/common/icons/CrossIconInline';

import { TStep } from 'components/common/Steps/types';

export type TStepsProps = {
	steps: TStep[];
};

export const Steps: React.FC<TStepsProps> = ({ steps }) => {
	return (
		<div className={style.steps}>
			<div className={style.steps__closeButton} onClick={() => window.close()}>
				<CrossIconInline className={style.steps__closeButton__cross} />
			</div>
			{steps.map((step, index) => (
				<div
					key={`step-${index}`}
					className={cx(
						style.steps__step,
						step.isCurrent && style['steps__step--current']
					)}
				>
					{step.isCurrent && <span>Current</span>}
					<span>
						{index + 1}. {step.name}
					</span>
				</div>
			))}
		</div>
	);
};
