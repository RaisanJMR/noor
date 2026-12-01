interface Props {
  text: string;
  visible: boolean;
}

export function Toast({ text, visible }: Props) {
  return (
    <div className={visible ? 'toast on' : 'toast'} role="status">
      {text}
    </div>
  );
}
