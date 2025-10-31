import Application from '../presenter/application.js';
import initialState from '../data/initial_state.js';
import changeView from '../utils/change_view.js';
import RulesView from '../views/rules.js';

export default class Rules {
  constructor() {
    this.view = new RulesView();
  }

  init() {
    this.view.onStart = (userName) => {
      const state = Object.assign({}, initialState, {userName});
      Application.showGame(state);
    };

    this.view.restart = () => {
      Application.showGreeting();
    };

    changeView(this.view.element);
  }
}
