import Application from '../presenter/application.js';
import changeView from '../utils/change_view.js';
import StatsGame from '../model/stats_game.js';
import StatsView from '../views/stats.js';

export default class Stats {
  constructor(userName) {
    this.userName = userName;
  }

  init() {
    StatsGame.getStats(this.userName);
    StatsGame.success = (data) => {
      this.stats = data;
      this._callView();
    };
  }

  _callView() {
    this.view = new StatsView(this.stats);

    this.view.restart = () => {
      Application.showGreeting();
    };

    changeView(this.view.element);
  }
}
