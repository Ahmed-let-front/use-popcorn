import { useState } from 'react';
import starIcon from '../../assets/star.svg';
import emptyStarIcon from '../../assets/empty-star.svg';
import type { StarProps, StarRatingProps } from '../types';

const Star = ({
  num,
  full,
  pressed,
  onRate,
  onHoverIn,
  onHoverOut,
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
      <img src={full ? starIcon : emptyStarIcon} alt="" width={30} />
    </button>
  );
};

const StarRating = ({ maxRating = 5 }: StarRatingProps) => {
  const [rating, setRating] = useState(0);
  const [tempRating, setTempRating] = useState(0);

  const handleRating = (newRating: number) => {
    setRating(newRating);
  };

  const handleTempRating = (newRating: number) => {
    setTempRating(newRating);
  };

  return (
    <div className="flex gap-4 items-center">
      <div className="flex gap-2" role="group" aria-label="Star rating">
        {Array.from({ length: maxRating }, (_, i) => {
          const starNum = i + 1;
          return (
            <Star
              key={starNum}
              num={starNum}
              full={tempRating ? tempRating >= starNum : rating >= starNum}
              pressed={rating >= starNum}
              onRate={() => handleRating(starNum)}
              onHoverIn={() => handleTempRating(starNum)}
              onHoverOut={() => handleTempRating(0)}
            />
          );
        })}
      </div>
      <output
        aria-label="Stars Count"
        aria-live="polite"
        aria-atomic="true"
        className="text-2xl font-bold min-w-[2ch]"
      >
        {tempRating || rating || ''}
      </output>
    </div>
  );
};

export default StarRating;
