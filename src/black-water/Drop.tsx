import './drop.css';

type DropProps = {
  className: string;
};

export const Drop = ({ className }: DropProps) => {
  return (
    <span
      className={`drop ${className}`}
      aria-hidden='true'
    />
  );
};
