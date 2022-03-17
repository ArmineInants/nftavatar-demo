import React from 'react';
import cx from 'classnames';

import { ESaleStageState, IPhase, IPhaseStep } from 'controllers/presale/ReserveController';
import { numberWithSpaces } from 'utils/numbers';

import { SaleStageLine } from '../SaleStageLine/SaleStageLine';
import style from './DutchAuctionCard.module.scss';

const DutchAuctionCard: React.FC<{phase: IPhase; stages?: IPhaseStep[]}> = ({
  phase: {
    state,
    quantity,
    startPrice,
  },
  stages,
}) => (
  <div
    className={cx(style.dutchAuctionCard, {
      [style.dutchAuctionCard_soon]: state === ESaleStageState.Pending || !state,
      [style.dutchAuctionCard_live]: state === ESaleStageState.Live,
      [style.dutchAuctionCard_soldout]: state === ESaleStageState.SoldOut,
    })}
  >
    <div className={style.dutchAuctionCard__cardInner}>
      <div className={style.dutchAuctionCard__cardInner__avatarWrap} />
      {stages && <SaleStageLine stages={stages} />}
      <div className={style.dutchAuctionCard__cardInner__bottomBlock}>
        <div className={style.dutchAuctionCard__cardInner__bottomBlock__status}>
          {
            state === ESaleStageState.Pending
              ? 'soon...'
              : 'live'
          }
        </div>
        <div className={style.dutchAuctionCard__cardInner__bottomBlock__phaseTitle}>
          Dutch Auction
        </div>
        <div className={style.dutchAuctionCard__cardInner__bottomBlock__number}>
          {numberWithSpaces(quantity)}
        </div>
        <div className={style.dutchAuctionCard__cardInner__bottomBlock__text}>
          Novatars
        </div>
        <div className={style.dutchAuctionCard__cardInner__bottomBlock__price}>
          {`${startPrice} eth`}
        </div>
        <div className={style.dutchAuctionCard__cardInner__bottomBlock__startingPrice}>
          starting price
        </div>
      </div>
    </div>
  </div>
);

export default DutchAuctionCard;