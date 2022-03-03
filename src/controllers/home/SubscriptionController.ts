import { makeAutoObservable, reaction, runInAction } from 'mobx'
import { RootController } from 'controllers/RootController';
import { langService } from 'services/LangService'
import { apiController } from 'controllers/ApiController'

export class SubscriptionController {
  root: RootController;

  email = '';

  isSubscriptionModalOpened = false;

  isUserSubscribed = false

  emailInputError = '';

  isLoading = false;

  constructor(root: RootController) {
    this.root = root;
    reaction(
      () => [this.root.currentUser.walletId],
      async () => {
        await this.checkIsUserSubscribed();
      }
    );
    makeAutoObservable(this);
  }

  setEmail = (value: string) => {
    this.email = value;
    this.emailInputError = '';
  }

  openSubscriptionModal = () => {
    this.isSubscriptionModalOpened = true;
  }

  closeSubscriptionModal = () => {
    this.isSubscriptionModalOpened = false;
  }

  subscribe = async () => {
    if (!this.isEmailValid()) {
      runInAction(() => this.emailInputError = langService.getTranslationByPath(
        'preSale', 'MainPage', 'subscribeForUpdate', 'incorrectEmail'
      ))
      return;
    }

    runInAction(() => this.isLoading = true)

    try {
      const result = await apiController.subscribeUserToNewsletter(this.email)
      if (result.success) {
        this.root.home.openSubscriptionModal();
        runInAction(() => this.isUserSubscribed = true)
      }
    } catch (e: any) {
      if (e.hasOwnProperty('response') && e.response.status === 409) {
        runInAction(() => this.emailInputError = langService.getTranslationByPath(
          'preSale', 'MainPage', 'subscribeForUpdate', 'emailAlreadyExist'
        ))
      } else {
        this.root.toast.makeToast(
          langService.getTranslationByPath('errors', 'reloadError'),
          'error'
        );
      }
    } finally {
      runInAction(() => this.isLoading = false)
    }
  }

  isEmailValid = () => {
    const emailValidationRegex = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return !!(this.email.toLowerCase().match(emailValidationRegex));
  }

  private async checkIsUserSubscribed() {
    try {
      const result = await apiController.getUserNewsletterEmail()
      if (result) {
        runInAction(() => this.isUserSubscribed = true)
      }
    } catch (e) {}
  }

}
