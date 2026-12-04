function Button({ children, onClick, className = 'button', style }) {
  return (
    <button type="button" className={className} style={style} onClick={onClick}>
      {children}
    </button>
  );
}

export default Button;
