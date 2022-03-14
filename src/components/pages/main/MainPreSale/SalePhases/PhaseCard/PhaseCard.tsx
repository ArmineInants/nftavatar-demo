import style from 'components/pages/main/MainPreSale/SalePhases/PhaseCard/PhaseCard.module.scss';
import { ESaleStageState, IPhase } from 'controllers/presale/ReserveController';
import React from 'react';
import cx from 'classnames';

export const PhaseCard: React.FC<{phase: IPhase}> = ({phase}) => (
    <div className={cx(style.card, getStyleFromState(phase.state))}>
        <div className={style.border}></div>
        <div className={style.cardInner}>
            <div className={style.content}>
                {phase.title}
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