import { useState } from 'react';
import FullStarIcon from '../../assets/star.svg?react';
import EmptyStarIcon from '../../assets/empty-star.svg?react';
import type { StarProps, StarRatingProps } from '../types';

const Star = ({
  num,
  pressed,
  onRate,
  onHoverIn,
  onHoverOut,
  children,
}: StarProps) => {
  return (
    <button
      type="button"
      aria-label={`Rate ${num} stars`}
      aria-pressed={pressed}
      onClick={onRate}
      onMouseEnter={onHoverIn}
      onMouseLeave={onHoverOut}
      className="cursor-pointer"
    >
      {children}
    </button>
  );
};

const StarRating = ({
  maxRating = 5,
  color = '#fcc419',
  size = 30,
  className = '',
  messages = [],
  defaultRating = 0,
  onChangeMovieRating,
}: StarRatingProps) => {
  const [rating, setRating] = useState(defaultRating);
  const [tempRating, setTempRating] = useState(0);

  const handleRating = (newRating: number) => {
    setRating(newRating);
    onChangeMovieRating?.(newRating);
  };

  const handleTempRating = (newRating: number) => {
    setTempRating(newRating);
    onChangeMovieRating?.(newRating);
  };

  const stars = Array.from({ length: maxRating }, (_, i) => {
    const starNum = i + 1;
    const full = tempRating ? tempRating >= starNum : rating >= starNum;

    return (
      <Star
        key={starNum}
        num={starNum}
        pressed={rating >= starNum}
        onRate={() => handleRating(starNum)}
        onHoverIn={() => handleTempRating(starNum)}
        onHoverOut={() => handleTempRating(0)}
      >
        {full ? (
          <FullStarIcon
            width={size}
            height={size}
            fill={color}
            stroke={color}
            aria-hidden="true"
          />
        ) : (
          <EmptyStarIcon
            width={size}
            height={size}
            stroke={color}
            aria-hidden="true"
          />
        )}
      </Star>
    );
  });

  return (
    <div className={className ? className : 'flex gap-4 items-center'}>
      <div className="flex gap-2" role="group" aria-label="Star rating">
        {stars}
      </div>
      <output
        aria-label="Stars Count"
        aria-live="polite"
        aria-atomic="true"
        className="text-2xl font-bold"
        style={{ color: `${color}`, fontSize: `${size / 1.5}px` }}
      >
        {messages.length === maxRating
          ? messages[rating ? rating - 1 : tempRating - 1]
          : tempRating || rating || ''}
      </output>
    </div>
  );
};

export default StarRating;
