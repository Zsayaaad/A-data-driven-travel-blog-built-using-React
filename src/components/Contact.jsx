const Contact = ({ img, name, phone, email }) => {
  return (
    <>
      <article className="contact-card">
        <img src={img} alt="Pic of Felix" />
        <h2>{name}</h2>
        <div className="info">
          <img src="/images/phone-icon.png" alt="Phone Icon" />
          <p>{phone}</p>
        </div>
        <div className="info">
          <img src="/images/mail-icon.png" alt="Mail Icon" />
          <p>{email}</p>
        </div>
      </article>
    </>
  );
};

export default Contact;
