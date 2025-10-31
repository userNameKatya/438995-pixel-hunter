import {setCurrentState} from '../utils/set_current_state.js';
import getCorrectAnswer from '../utils/get_correct_answer.js';
import FindByTypeView from '../views/find_by_type.js';
import {AnswersDescribe} from '../data/constants.js';
import GuessTypeView from '../views/guess_type.js';
import {QuestionType} from '../data/constants.js';
import changeView from '../utils/change_view.js';
import StatsGame from '../model/stats_game.js';
import DataGame from '../model/data_game.js';
import Application from './application.js';

class GamePresenter {
  constructor(state) {
    this.model = new DataGame();

    this.model.ready = (data) => {
      this.dataGame = data;
      this._setDataNewRound(Object.assign({}, state, {totalRounds: this.dataGame.length}));
      this._setNewRound();
    };
  }

  get view() {
    let view;
    if (this.state.lives === 0 || this.state.currentRound === this.state.totalRounds) {
      const resultArray = this.state.gameStats.concat(new Array(this.state.totalRounds - this.state.gameStats.length).fill(AnswersDescribe.UNKNOWN));
      StatsGame.sendStats(Object.assign({}, this.state, {gameStats: resultArray}));
      StatsGame.success = () => {
        Application.showStats(this.state.userName);
      };
      return null;
    }
    switch (this.roundData.type) {
      case QuestionType.ONE_OF_THREE:
        view = new FindByTypeView(this.roundData, this.state);
        break;
      default:
        view = new GuessTypeView(this.roundData, this.state);
        break;
    }
    return view;
  }

  _setDataNewRound(state) {
    this.state = state;
    this.roundData = this.dataGame[this.state.currentRound];
    this.time = this.state.time;
    this.timerId = null;
  }

  _setNewRound() {
    const view = this.view;

    if (view) {
      view.onAnswer = (answers) => {
        clearInterval(this.timerId);
        const correctAnswer = answers !== null ? getCorrectAnswer(this.roundData, answers) : false;
        this._setDataNewRound(setCurrentState(this.state, correctAnswer, this.time));
        this._setNewRound();
      };

      view.restart = () => {
        clearInterval(this.timerId);
        Application.showGreeting();
      };

      changeView(view.element);

      this._setTimer();
    }
  }

  _setTimer() {
    const timerContainer = document.querySelector(`.js-timer`);

    this.timerId = setInterval(() => {
      --this.time;
      if (this.time === 0) {
        clearInterval(this.timerId);
        this._setDataNewRound(setCurrentState(this.state, false, this.time));
        this._setNewRound();
      }
      if (this.time === 5) {
        timerContainer.classList.add(`warning`);
      }
      timerContainer.innerHTML = this.time;
    }, 1000);
  }
}

export default GamePresenter;
