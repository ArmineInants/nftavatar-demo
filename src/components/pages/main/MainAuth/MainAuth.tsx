import React from 'react';
import { EarnTogether } from 'components/pages/main/MainAuth/EarnTogether/EarnTogether';
import { ExpensiveDragons } from 'components/pages/main/MainAuth/ExpensiveDragons/ExpensiveDragons';
import { RarestDragons } from 'components/pages/main/MainAuth/RarestDragons/RarestDragons';
import { Fighting } from 'components/pages/main/MainAuth/Fighting/Fighting';
import { BelovedDragons } from 'components/pages/main/MainAuth/BelovedDragons/BelovedDragons';

export const MainAuth: React.FC = () => {
	return (
		<React.Fragment>
			<EarnTogether />
			<ExpensiveDragons />
			<RarestDragons />
			<Fighting />
			<BelovedDragons />
		</React.Fragment>
	);
};
