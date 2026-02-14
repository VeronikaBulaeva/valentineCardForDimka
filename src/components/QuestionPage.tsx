import {type MouseEvent, useState} from 'react';
import {HeartsField} from './HeartsField';

interface QuestionPageProps {
  readonly question: string;
}

const MAX_NO_CLICKS = 3;

export function QuestionPage({question}: QuestionPageProps) {
  const [noClicks, setNoClicks] = useState(0);
  const [yesActivated, setYesActivated] = useState(false);
  const [nextBurstId, setNextBurstId] = useState(0);
  const [buttonBursts, setButtonBursts] = useState<readonly number[]>([]);

  const createBurstId = (): number => {
    const id = nextBurstId + 1;
    setNextBurstId(id);
    return id;
  };

  const emitButtonBurst = () => {
    const id = createBurstId();
    setButtonBursts((current) => [...current, id]);
  };

  const handleNoClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setNoClicks((current) =>
      current >= MAX_NO_CLICKS ? MAX_NO_CLICKS : current + 1,
    );
  };

  const handleYesClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    if (!yesActivated) {
      setYesActivated(true);
    }
    emitButtonBurst();
  };

  return (
    <div className="page page--question">
      <div
        className={
          yesActivated ? 'page__content page__content--title' : 'page__content'
        }
      >
        {yesActivated ? <HeartsField/> : null}
        {!yesActivated ? <h2 className="page__title">{question}</h2> : null}
        <div className="page__buttons">
          <div className="page__burst-source">
            {!yesActivated ? (
              <button
                type="button"
                className="page__button page__button--yes"
                onClick={handleYesClick}
              >
                Конечно
              </button>
            ) : null}
            {buttonBursts.map((id) => (
              <div key={id} className="yes-burst" aria-hidden="true">
                {Array.from({length: 10}).map((_, index) => (
                  // Индекс фиксированный в рамках бурста.
                  <span key={index} className="yes-burst__heart">
                    ❤
                  </span>
                ))}
              </div>
            ))}
          </div>

          {!yesActivated && noClicks < MAX_NO_CLICKS ? (
            <button
              type="button"
              className="page__button page__button--no"
              style={{
                transform: `translateX(${-18 * noClicks}px) scale(${
                  1 - noClicks * 0.25
                })`,
                opacity: 1 - noClicks * 0.35,
              }}
              onClick={handleNoClick}
            >
              Нет
            </button>
          ) : null}
        </div>

        {yesActivated ? (
          <div className="page__love-message-wrapper">
            <div className="page__title-wrapper">
              <span className="love-message">Люблю тебя</span>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

