import './styles.css';

export const WaveBackground = () => {
  return (
    <div className="wave-container">
      {/* Círculos decorativos nos cantos */}
      <div className="corner-circle corner-top-left"></div>
      <div className="corner-circle corner-top-right"></div>
      <div className="corner-circle corner-bottom-left"></div>
      <div className="corner-circle corner-bottom-right"></div>

      {/* Círculos decorativos flutuantes */}
      <div className="circle circle-1"></div>
      <div className="circle circle-2"></div>
      <div className="circle circle-3"></div>
    </div>
  );
};
