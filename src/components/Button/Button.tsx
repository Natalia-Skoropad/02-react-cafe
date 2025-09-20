import clsx from 'clsx';
import css from './Button.module.css';

//===============================================================

interface ButtonProps {
  variant?: 'rating' | 'reset';
  text: string;
  onClick?: () => void;
}

function Button({ variant, text, onClick }: ButtonProps) {
  return (
    <button
      className={clsx(css.button, variant && css[variant])}
      type="button"
      onClick={onClick}
    >
      {text}
    </button>
  );
}

export default Button;
