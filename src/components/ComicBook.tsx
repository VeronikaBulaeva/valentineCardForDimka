import {useMemo, useRef, useState} from 'react';
import HTMLFlipBook from 'react-pageflip';

import {comicPages} from '../config/comicPages';
import type {ComicPage} from '../types/comic';
import {TitlePage} from './TitlePage';
import {ImagePage} from './ImagePage';
import {QuestionPage} from './QuestionPage';

interface FlipBookInstance {
  pageFlip: () => {
    flipNext: () => void;
    flipPrev: () => void;
    getCurrentPageIndex: () => number;
  };
}

const FIRST_PAGE_INDEX = 0;

export function ComicBook() {
  const flipBookRef = useRef<FlipBookInstance | null>(null);
  const [pageIndex, setPageIndex] = useState(FIRST_PAGE_INDEX);

  const totalPages = comicPages.length;

  const canGoPrev = useMemo(
    () => pageIndex > FIRST_PAGE_INDEX,
    [pageIndex],
  );

  const canGoNext = useMemo(
    () => pageIndex < totalPages - 1,
    [pageIndex, totalPages],
  );

  const handleFlip = () => {
    const instance = flipBookRef.current?.pageFlip();
    if (!instance) return;

    setPageIndex(instance.getCurrentPageIndex());
  };

  const handleNext = () => {
    if (!canGoNext) return;
    flipBookRef.current?.pageFlip().flipNext();
  };

  const handlePrev = () => {
    if (!canGoPrev) return;
    flipBookRef.current?.pageFlip().flipPrev();
  };

  const renderPage = (page: ComicPage) => {
    if (page.kind === 'title') {
      return <TitlePage page={page}/>;
    }

    if (page.kind === 'image') {
      return <ImagePage page={page}/>;
    }

    return <QuestionPage question={page.question}/>;
  };

  return (
    <main className="comic">
      <header className="comic__header">
        <h1 className="comic__heading">Маленький комикс о нас</h1>
        <p className="comic__page-counter">
          Страница {pageIndex + 1} из {totalPages}
        </p>
      </header>

      <section className="comic__book-wrapper">
        <HTMLFlipBook
          width={400}
          height={600}
          size="stretch"
          usePortrait
          minWidth={320}
          maxWidth={600}
          minHeight={480}
          maxHeight={900}
          maxShadowOpacity={0.3}
          className="comic__book"
          onFlip={handleFlip}
          ref={flipBookRef}
        >
          {comicPages.map((page) => (
            <article key={page.id} className="comic__page">
              {renderPage(page)}
            </article>
          ))}
        </HTMLFlipBook>
      </section>

      <nav className="comic__controls" aria-label="Управление страницами">
        <button
          type="button"
          className="comic__control-button"
          onClick={handlePrev}
          disabled={!canGoPrev}
        >
          Назад
        </button>
        <button
          type="button"
          className="comic__control-button"
          onClick={handleNext}
          disabled={!canGoNext}
        >
          Вперёд
        </button>
      </nav>
    </main>
  );
}

