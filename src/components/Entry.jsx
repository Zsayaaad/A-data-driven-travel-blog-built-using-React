const Entry = ({ img, title, country, googleMapsLink, dates, text }) => {
  return (
    <div className="journal-entry">
      <img className="main-image" src={img.src} alt={img.alt} />

      <div className="journey-info">
        <img src="/images/marker.svg" alt="Marker" />
        <span>{country}</span>
        <a href={googleMapsLink}>View on Google Maps</a>

        <h2>{title}</h2>
        <p className="date">{dates}</p>
        <p className="description">{text}</p>
      </div>
    </div>
  );
};

export default Entry;
