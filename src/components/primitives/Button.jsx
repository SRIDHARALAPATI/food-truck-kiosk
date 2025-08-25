import React from 'react';

export default function Button({ children, className = '', style = {}, ...props }) {
  const [isHover, setIsHover] = React.useState(false);
  const [isActive, setIsActive] = React.useState(false);
  const base = {
    background: '#f8fafc',
    color: '#0a0a0a',
    border: '1.5px solid #0a0a0a',
    borderRadius: 16,
    padding: '10px 14px',
    fontWeight: 800,
    fontSize: 14,
    lineHeight: 1.1,
    minHeight: 40,
    boxShadow: isActive ? '0 0 0 rgba(0,0,0,0)' : '0 1px 0 rgba(0,0,0,0.15)',
    transform: isActive ? 'translateY(1px)' : 'none',
    outline: 'none',
    transition: 'transform 80ms ease, box-shadow 80ms ease, filter 80ms ease',
    cursor: props.disabled ? 'not-allowed' : 'pointer',
    filter: isHover && !props.disabled ? 'brightness(1.02) contrast(1.05)' : 'none',
  };
  const disabledStyles = props.disabled
    ? { background: '#e5e7eb', color: '#9ca3af', border: '1.5px solid #d1d5db', boxShadow: 'none' }
    : {};
  const merged = { ...base, ...disabledStyles, ...style };
  return (
    <button
      className={className}
      {...props}
      onMouseEnter={(e) => { setIsHover(true); props.onMouseEnter && props.onMouseEnter(e); }}
      onMouseLeave={(e) => { setIsHover(false); props.onMouseLeave && props.onMouseLeave(e); }}
      onMouseDown={(e) => { setIsActive(true); props.onMouseDown && props.onMouseDown(e); }}
      onMouseUp={(e) => { setIsActive(false); props.onMouseUp && props.onMouseUp(e); }}
      style={merged}
    >
      {children}
    </button>
  );
}
