import type { TitleComicPage } from '../types/comic';
import { HeartsField } from './HeartsField';

interface TitlePageProps {
  readonly page: TitleComicPage;
}

export function TitlePage({ page }: TitlePageProps) {
  return (
    <div className="page page--title">
      <div className="page__content page__content--title">
        <HeartsField />
        <div className="page__title-wrapper">
          <h1 className="page__title">{page.title}</h1>
        </div>
      </div>
    </div>
  );
}

