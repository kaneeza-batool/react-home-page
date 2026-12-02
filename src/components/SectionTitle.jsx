// Consistent heading block for sections: small eyebrow, title, optional lead
function SectionTitle({ eyebrow, title, children, align = "center" }) {
  return (
    <div className={`section-title ${align === "center" ? "text-center mx-auto" : ""}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="section-title__heading">{title}</h2>
      {children && <p className="section-title__lead">{children}</p>}
    </div>
  );
}

export default SectionTitle;
