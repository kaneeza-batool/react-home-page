// Wrapper component: takes a title and whatever JSX is placed between the tags (children)
function Card({ title, children, className = "" }) {
  return (
    <section className={`wrap-card ${className}`}>
      {title && <h3 className="wrap-card__title">{title}</h3>}
      <div>{children}</div>
    </section>
  );
}

export default Card;
