import {ControllerId} from '../data/constants.js';
import Greeting from '../presenter/greeting.js';
import Intro from '../presenter/intro.js';
import Rules from '../presenter/rules.js';
import Stats from '../presenter/stats.js';
import Game from '../presenter/game.js';

class Application {
  constructor() {
    this.routes = {
      [ControllerId.INTRO]: Intro,
      [ControllerId.GREETING]: Greeting,
      [ControllerId.GAME]: Rules,
      [ControllerId.STATS]: Stats
    };

    window.onhashchange = () => {
      this._changeController();
    };
  }

  showIntro() {
    location.hash = ControllerId.INTRO;
  }

  showGreeting(crossfade) {
    location.hash = crossfade ? `${ControllerId.GREETING}=${crossfade}` : `${ControllerId.GREETING}`;
  }

  showRules() {
    location.hash = ControllerId.GAME;
  }

  showGame(state) {
    return new Game(state);
  }

  showStats(userName) {
    location.hash = `${ControllerId.STATS}=${userName}`;
  }

  _changeController() {
    const [id = ``, params = ``] = location.hash.replace(`#`, ``).split(`=`);
    const Controller = this.routes[id];
    new Controller(params).init();
  }

  init() {
    this._changeController();
  }
}

export default new Application();
