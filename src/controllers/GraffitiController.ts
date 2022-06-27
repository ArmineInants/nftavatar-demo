import { makeAutoObservable } from 'mobx';
import axios from 'axios';

import { EAsyncState } from 'enum/async';

interface IGeometry {
	top: number,
	left: number,
	width: number,
	height: number,
}

interface ITag {
	user: string;
	geometry: IGeometry;
}

export class GraffitiController {
	public graffiti: ITag[] | undefined;
	public graffitiState: EAsyncState = EAsyncState.IDLE;

	constructor() {
		makeAutoObservable(this);
	}

	getGraffiti = async (): Promise<void> => {
		this.graffiti = [];

		this.graffitiState = EAsyncState.PENDING;

		try {
			const { data } = await axios.get('http://localhost:3000/graffiti.json');

			this.graffiti = data;
			this.graffitiState = EAsyncState.IDLE;
		} catch (e) {
			this.graffitiState = EAsyncState.ERROR;
		}
	};
}
