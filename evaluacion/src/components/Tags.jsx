const Tags = ({ texto, color = 'primary', onClick }) => (
    <span
      className={`badge ${color}`}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={(e) => {
        if (onClick && (e.key === 'Enter' || e.key === ' ')) onClick();
      }}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
    >
      {texto}
    </span>
  );
  
  export default Tags;
  