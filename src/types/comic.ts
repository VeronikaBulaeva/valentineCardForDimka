export type ComicPageKind = 'title' | 'image' | 'question';

export interface BaseComicPage {
  readonly id: number;
  readonly kind: ComicPageKind;
}

export interface TitleComicPage extends BaseComicPage {
  readonly kind: 'title';
  readonly title: string;
}

export interface ImageComicPage extends BaseComicPage {
  readonly kind: 'image';
  readonly title: string;
  readonly imageSrc: string;
  readonly description?: string;
}

export interface QuestionComicPage extends BaseComicPage {
  readonly kind: 'question';
  readonly question: string;
}

export type ComicPage = TitleComicPage | ImageComicPage | QuestionComicPage;

