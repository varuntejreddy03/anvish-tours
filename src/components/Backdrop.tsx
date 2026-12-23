// Decorative section photo. A CSS overlay keeps the text readable; lazy so it costs nothing until scrolled to.
export const Backdrop = ({ img }: { img: string }) => (
  <img className="backdrop" src={`/assets/images/bg/${img}.webp`} alt="" loading="lazy" width="1400" height="900" />
);
