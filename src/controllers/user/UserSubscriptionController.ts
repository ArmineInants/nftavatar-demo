import { makeAutoObservable, runInAction } from 'mobx';
import { RootController } from 'controllers/RootController';
import { langService } from 'services/LangService';
import { apiController } from 'controllers/ApiController';
import { EWrapperStatus } from 'enum/wrapperStatus';

export class UserSubscriptionController {
  root: RootController;

  email = '';

  isSubscriptionModalOpened = false;

  isUserSubscribed = false

  emailInputState: EWrapperStatus = EWrapperStatus.Default;

  emailHelpText = '';

  isLoading = false;

  constructor(root: RootController) {
    this.root = root;

    makeAutoObservable(this);
  }

  setEmail = (value: string) => {
    this.email = value;
    this.emailHelpText = '';
    this.emailInputState = EWrapperStatus.Default;
  }

  resetEmail = () => {
    this.email = '';
    this.emailHelpText = '';
    this.emailInputState = EWrapperStatus.Default;
  }

  openSubscriptionModal = () => {
    this.isSubscriptionModalOpened = true;
  }

  closeSubscriptionModal = () => {
    this.isSubscriptionModalOpened = false;
    this.email = '';
  }

  subscribe = async () => {
    if (!this.isEmailValid()) {
      runInAction(() => {
        this.emailInputState = EWrapperStatus.Error;
        this.emailHelpText = langService.getTranslationByPath(
          'preSale', 'MainPage', 'subscribeForUpdate', 'incorrectEmail'
        );
      })
      return;
    }

    runInAction(() => this.isLoading = true)

    try {
      const result = await apiController.subscribeUserToNewsletter(this.email)
      if (result.success) {
        this.root.subscription.openSubscriptionModal();
        runInAction(() => this.isUserSubscribed = true)
      }
    } catch (e: any) {
      if (e.hasOwnProperty('response') && e.response.status === 409) {
        runInAction(() => {
          this.emailInputState = EWrapperStatus.Warning;
          this.emailHelpText = langService.getTranslationByPath(
            'preSale', 'MainPage', 'subscribeForUpdate', 'emailAlreadyExist'
          );
        })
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

}
