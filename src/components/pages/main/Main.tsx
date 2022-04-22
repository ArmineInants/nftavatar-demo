import React, { useEffect } from 'react';
import { observer } from 'mobx-react-lite';
import { MainPreSale } from 'components/pages/main/MainPreSale/MainPreSale';
import { viewportScrollTo } from 'utils/viewport';

export const Main: React.FC = observer(() => {
	useEffect(() => {
		if (document.location.hash) {
			console.log(document.location.hash.substring(1))
			setTimeout(() => {
				viewportScrollTo(document.location.hash.substring(1));
			}, 1000)
		}
	}, []);

	return <MainPreSale />;
});
