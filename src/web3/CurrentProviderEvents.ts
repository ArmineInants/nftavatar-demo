class CurrentProviderEvents {
	private logoutFromProvider: (() => Promise<void>) | null = null;

	public setLogoutFromProvider = (cb: () => Promise<void>): void => {
		this.logoutFromProvider = cb;
	};

	public executeLogoutFromProvider = async (
		removeCallbackAfterExecute = false
	): Promise<boolean> => {
		if (this.logoutFromProvider !== null) {
			await this.logoutFromProvider();
			if (removeCallbackAfterExecute) this.logoutFromProvider = null;
			return true;
		}

		return false;
	};
}

export const currentProviderEvents = new CurrentProviderEvents();
