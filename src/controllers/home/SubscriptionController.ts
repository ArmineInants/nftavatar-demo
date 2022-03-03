import { makeAutoObservable } from 'mobx';
import { RootController } from 'controllers/RootController';

export class SubscriptionController {
  root: RootController;

  isSubscriptionModalOpened = false;

  email = '';

  emailInputError = '';

  isLoading = false;

  constructor(root: RootController) {
    this.root = root;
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

  subscribe = () => {
    if (!this.isEmailValid()) {
      this.emailInputError = 'Please enter correct email address';
    } else {
      this.isLoading = true;
      this.root.home.openSubscriptionModal();
    }
  }

  isEmailValid = () => {
    const emailValidationRegex = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return !!(this.email.toLowerCase().match(emailValidationRegex));
  }

}
