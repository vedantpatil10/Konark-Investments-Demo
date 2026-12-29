export function makeChallenge() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  return Array.from({length: 5}, () => alphabet[Math.floor(Math.random() * alphabet.length)]).join('');
}
export default function Captcha({ value, refresh }: {value: string; refresh: () => void}) {
  return <div className="challenge"><span aria-label={'Demo code ' + value}>{[...value].map((char, index) => <span key={index} style={{transform: 'rotate(' + (index % 2 ? 8 : -8) + 'deg)'}}>{char}</span>)}</span><button type="button" onClick={refresh} aria-label="Refresh demo code">↻</button></div>;
}
