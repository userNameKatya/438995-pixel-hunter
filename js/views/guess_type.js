import {resizeImage} from '../utils/resize_image.js';
import gameStats from '../templates/game_stats.js';
import {QuestionType} from '../data/constants.js';
import header from '../templates/game_header.js';
import AbstractView from './abstract_view.js';
import footer from '../templates/footer.js';
import restart from '../utils/restart.js';

class GuessForEachView extends AbstractView {

  get template() {
    return `${header(this.state)}
    <div class="game">
      <p class="game__task">${this.data.task}</p>
      <form class="game__content ${this.data.type === QuestionType.TINDER_LIKE ? `game__content--wide` : ``}">
        ${
            this.data.option.map((opt, index) => {
              return `<div class="game__option">
                <img class="js-image" src="${opt.img}" alt="Option ${index + 1}">
                ${
                  opt.answers.map((answer) => {
                    return `<label class="game__answer game__answer--${answer.value} js-answer">
                      <input name="${answer.name}" type="radio" value="${answer.value}">
                      <span>${answer.description}</span>
                    </label>`;
                  }).join(``)
                }
              </div>`;
            }).join(``)
          }
      </form>
      ${gameStats(this.state)}
    </div>
    ${footer}`;
  }

  onAnswer() {}

  restart() {}

  bind(elem) {
    resizeImage(elem, this.data.type);
    restart(elem, this);

    const answers = [...elem.querySelectorAll(`.js-answer`)];

    for (const answer of answers) {
      answer.addEventListener(`change`, (e) => {
        const answersGiven = document.querySelectorAll(`input[type="radio"]:checked`);
        const name = e.target.name;

        for (const it of document.querySelectorAll(`[name=${name}]`)) {
          it.disabled = true;
        }

        if ([...answersGiven].length === answers.length / 2) {
          this.onAnswer([...answersGiven]);
        }
      });
    }
  }
}

export default GuessForEachView;
