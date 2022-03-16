import React from 'react';
import cx from 'classnames';

import { ESaleStageState, IPhase, IPhaseStep } from 'controllers/presale/ReserveController';
import { numberWithSpaces } from 'utils/numbers';

import { SaleStageLine } from '../SaleStageLine/SaleStageLine';
import style from './DutchAuctionCard.module.scss';

const getStyleFromState = (state: ESaleStageState) => {
  switch (state) {
    case ESaleStageState.Pending:
      return style.dutchAuctionCard_soon;
    case ESaleStageState.Live:
      return style.dutchAuctionCard_live;
    case ESaleStageState.SoldOut:
      return style.dutchAuctionCard_soldout;
    default:
      return style.dutchAuctionCard_soon;
  }
}

const DutchAuctionCard: React.FC<{phase: IPhase; stages?: IPhaseStep[]}> = ({phase, stages}) => (
  <div className={cx(style.dutchAuctionCard, getStyleFromState(phase.state))}>
    <div className={style.dutchAuctionCard__cardInner}>
      <div className={style.dutchAuctionCard__cardInner__avatarWrap} />
      {stages && <SaleStageLine stages={stages} />}
      <div className={style.dutchAuctionCard__cardInner__bottomBlock}>
        <div className={style.dutchAuctionCard__cardInner__bottomBlock__status}>
          {
            phase.state === ESaleStageState.Pending
              ? 'soon...'
              : 'live'
          }
        </div>
        <div className={style.dutchAuctionCard__cardInner__bottomBlock__phaseTitle}>
          Dutch Auction
        </div>
        <div className={style.dutchAuctionCard__cardInner__bottomBlock__number}>
          {numberWithSpaces(phase.quantity)}
        </div>
        <div className={style.dutchAuctionCard__cardInner__bottomBlock__text}>
          Novatars
        </div>
        <div className={style.dutchAuctionCard__cardInner__bottomBlock__price}>
          0.8 eth
        </div>
        <div className={style.dutchAuctionCard__cardInner__bottomBlock__startingPrice}>
          starting price
        </div>
      </div>
    </div>
  </div>
);

export default DutchAuctionCard;