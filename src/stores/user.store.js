import { observable, action, decorate } from "mobx";

export default class UserStore {
  username = null;

  constructor(authService) {
    this.authService = authService;
  }

  async signin(username, password) {
    this.username = await this.authService.signin(username, password);
  }

  async signup(username, password) {
    return this.authService.signup(username, password);
  }

  signout() {
    this.username = null;
    this.authService.removeToken();
  }
}

// MobX 5 decorator-free binding
decorate(UserStore, {
  username: observable,
  signin: action,
  signup: action,
  signout: action,
});
