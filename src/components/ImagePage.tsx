import type { ImageComicPage } from '../types/comic';

interface ImagePageProps {
  readonly page: ImageComicPage;
}

export function ImagePage({ page }: ImagePageProps) {
  return (
    <div className="page page--image">
      <div className="page__content page__content--image-only">
        <div className="page__image-wrapper">
          <img
            className="page__image"
            src={page.imageSrc}
            alt={page.description ?? ''}
          />
        </div>
      </div>
    </div>
  );
}

