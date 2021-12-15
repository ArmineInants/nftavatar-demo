import React from 'react';
import { observer } from 'mobx-react-lite';
import { controller } from 'controllers/RootController';

export const InitTestBattleRequest: React.FC = observer(() => {
	const { initTestRequestToUserDragon } = controller.battleRequests;
	const defenderInputRef = React.useRef<HTMLInputElement>(null);
	const attackerInputRef = React.useRef<HTMLInputElement>(null);

	return (
		<div style={{ display: 'flex', gap: 18, flexWrap: 'wrap' }}>
			<input ref={defenderInputRef} type="text" placeholder="defenderID" />
			<input ref={attackerInputRef} type="text" placeholder="attackerID" />
			<button
				onClick={() =>
					initTestRequestToUserDragon(
						defenderInputRef?.current?.value || '',
						attackerInputRef?.current?.value || ''
					)
				}
			>
				init battle request
			</button>
		</div>
	);
});
