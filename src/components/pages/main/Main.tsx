import React, { useEffect } from 'react';
import { observer } from 'mobx-react-lite';
import { MainPreSale } from 'components/pages/main/MainPreSale/MainPreSale';
import {isMobileWidth} from "../../../utils/responsive";

export const Main: React.FC = observer(() => {
	useEffect(() => {
		const ms = isMobileWidth() ? 2000 : 1000;
		if (document.location.hash) {
			console.log(document.location.hash.substring(1))
			setTimeout(() => {
				const el = document.getElementById(document.location.hash.substring(1));
				if (!el) return;
				const padding = isMobileWidth() ? 0 : 95;

				window.scrollTo({top: el.getBoundingClientRect().y - padding});
			}, ms)
		}
	}, []);

	return <MainPreSale />;
});
