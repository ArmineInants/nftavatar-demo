import React from 'react';
import { observer } from 'mobx-react-lite';

import { controller } from 'controllers/RootController';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { SaleStageLine } from '../SalePhases/SaleStageLine/SaleStageLine';

import style from './SalePhasesMini.module.scss';

const SalePhasesMini: React.FC = observer(() => {
  const {
    activePhaseSteps,
    phase2steps,
    activePhase,
  } = controller.home.reserveController;

  return (
    <>
      <ConstrainedBox boxClass={style.box}>
        <div className={style.title}>
          Novatar Sales
          {' '}
          <span className={style.phases}>
            phases
          </span>
        </div>
      </ConstrainedBox>
      <div className={style.stagesWrap}>
        <SaleStageLine
          stages={activePhase === '1' ? activePhaseSteps : phase2steps}
          id={'main'}
          forMainPage
        />
      </div>
    </>
  );
});

export default SalePhasesMini;