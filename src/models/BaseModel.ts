import { controller } from 'controllers/RootController';

export class BaseModel {
	public root = controller;
	public isLoaded = false;

	public id: string;

	constructor(id: string) {
		this.id = id;
	}
}
