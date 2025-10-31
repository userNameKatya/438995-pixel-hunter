import Application from '../presenter/application.js';
import changeView from '../utils/change_view.js';
import GreetingView from '../views/greeting.js';

export default class Greeting {
  constructor(crossfade) {
    this.view = new GreetingView();
    this.crossfade = crossfade;
  }

  init() {
    this.view.next = () => {
      Application.showRules();
    };

    changeView(this.view.element, this.crossfade);
  }
}
