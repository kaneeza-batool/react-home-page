// A plain <a> pointing at a hash route, e.g. to="/labs" -> href="#/labs"
function Link({ to, children, ...rest }) {
  return (
    <a href={`#${to}`} {...rest}>
      {children}
    </a>
  );
}

export default Link;
