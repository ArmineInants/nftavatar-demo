import React from 'react';
import cx from 'classnames';

import { ESaleStageState, IPhase, IPhaseStep } from 'controllers/presale/ReserveController';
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
  phase: {
    state,
    startPrice,
    title,
  },
  stages,
  image,
  imageWebp,
  mobileImage,
  mobileImageWebp,
}) => (
    <div className={cx(style.card, getStyleFromState(state))}>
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
                {state !== ESaleStageState.Pending && stages && (
                  <SaleStageLine
                    stages={stages}
                    hidden={state === ESaleStageState.Live}
                  />
                )}
                <div className={style.bottomBlock}>
                  <div className={style.phaseTitle}>
                    <div className={style.soldoutLine}>
                      {`${title} is sold out`}
                    </div>
                    {title}
                  </div>
                  {
                    state === ESaleStageState.Pending && (
                      <>
                        <div className={style.status}>
                          soon...
                        </div>
                        <div className={style.price}>
                          {`${startPrice} eth`}
                        </div>
                        <div className={style.startingPrice}>
                          starting price
                        </div>
                      </>
                    )
                  }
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