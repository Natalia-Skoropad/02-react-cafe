import { Button } from '../index';
import type { VoteType } from '../../types/votes';

import css from './VoteOptions.module.css';

//===============================================================

interface VoteOptionsProps {
  onVote: (type: VoteType) => void;
  onReset: () => void;
  canReset: boolean;
}

function VoteOptions({ onVote, onReset, canReset }: VoteOptionsProps) {
  const handle = (type: VoteType) => () => onVote(type);

  return (
    <div className={css.container}>
      <Button text="Good" variant="rating" onClick={handle('good')} />
      <Button text="Neutral" variant="rating" onClick={handle('neutral')} />
      <Button text="Bad" variant="rating" onClick={handle('bad')} />
      {canReset && <Button text="Reset" variant="reset" onClick={onReset} />} {}
    </div>
  );
}

export default VoteOptions;
