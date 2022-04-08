import React from 'react';
import cx from 'classnames';

import { ESaleStageState, IPhase, IPhaseStep } from 'controllers/presale/ReserveController';
import { numberWithSpaces } from 'utils/numbers';
import Image from 'components/common/Image';

import { SaleStageLine } from '../SaleStageLine/SaleStageLine';
import style from './PhaseCard.module.scss';

interface IPhaseCardProps {
    phase: IPhase;
    stages?: IPhaseStep[];
    image: string;
    imageWebp: string;
    mobileImage: string;
    mobileImageWebp: string;
}

export const PhaseCard: React.FC<IPhaseCardProps> = ({
  phase,
  stages,
  image,
  imageWebp,
  mobileImage,
  mobileImageWebp,
}) => (
    <div className={cx(style.card, getStyleFromState(phase.state))}>
        <div className={style.border} />
        <div className={style.cardInner}>
            <div className={style.content}>
                <div className={style.avatarWrap}>
                    <Image
                        className={style.image}
                        alt="illustration"
                        desktop={image}
                        desktopWebp={imageWebp}
                        mobile={mobileImage}
                        mobileWebp={mobileImageWebp}
                    />
                </div>
                {stages && <SaleStageLine stages={stages} />}
                <div className={style.bottomBlock}>
                    <div className={style.phaseTitle}>
                        <div className={style.soldoutLine}>
                            {`${phase.title} is sold out`}
                        </div>
                        {phase.title}
                    </div>
                    <div className={style.number}>{numberWithSpaces(phase.quantity)}</div>
                    <div className={style.text}>Novatars</div>
                </div>
            </div>
        </div>
    </div>
);

const getStyleFromState = (state: ESaleStageState) => {
    switch (state) {
        case ESaleStageState.Pending:
            return style.soon;
        case ESaleStageState.Live:
            return style.live;
        case ESaleStageState.SoldOut:
            return style.soldout;
        default:
            return style.soon;
    }
}