import style from 'components/pages/main/MainPreSale/SalePhases/PhaseCard/PhaseCard.module.scss';
import { ESaleStageState, IPhase, IPhaseStep } from 'controllers/presale/ReserveController';
import { numberWithSpaces } from 'utils/numbers';
import React from 'react';
import cx from 'classnames';
import { SaleStageLine } from '../SaleStageLine/SaleStageLine';

export const PhaseCard: React.FC<{phase: IPhase; stages?: IPhaseStep[]}> = ({phase, stages}) => (
    <div className={cx(style.card, getStyleFromState(phase.state))}>
        <div className={style.border}></div>
        <div className={style.cardInner}>
            <div className={style.content}>
                <div className={style.avatarWrap}></div>
                {stages && <SaleStageLine stages={stages} />}
                <div className={style.bottomBlock}>
                    <div className={style.phaseTitle}>{phase.title}</div>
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