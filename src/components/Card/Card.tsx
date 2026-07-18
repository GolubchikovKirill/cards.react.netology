import type { ReactNode } from 'react';

interface CardProps {
  image?: string;
  imageAlt?: string;
  children: ReactNode;
}

/** Карточка Bootstrap 5: опциональное изображение сверху + произвольное содержимое через children */
function Card({ image, imageAlt = '', children }: CardProps) {
  return (
    <div className="card">
      {image && <img src={image} className="card-img-top" alt={imageAlt} />}
      <div className="card-body">{children}</div>
    </div>
  );
}

export default Card;
