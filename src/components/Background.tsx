import { backgroundAt } from '@/src/lib/backgrounds';

interface Props {
  background: number;
  pattern: boolean;
}

export function Background({ background, pattern }: Props) {
  return (
    <>
      <div
        className="bg"
        style={{ backgroundImage: backgroundAt(background).css }}
        aria-hidden="true"
      />
      {pattern && <div className="pat" aria-hidden="true" />}
    </>
  );
}
