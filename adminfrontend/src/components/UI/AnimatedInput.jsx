import React from 'react';

const AnimatedInput = ({ label, type = "text", value, onChange, required = true, name, autoComplete }) => {
  return (
    <div className="wave-group">
      <input
        required={required}
        type={type}
        className="input"
        value={value}
        onChange={onChange}
        name={name}
        autoComplete={autoComplete}
      />
      <span className="bar"></span>
      <label className="label">
        {label.split('').map((char, index) => (
          <span key={index} className="label-char" style={{ '--index': index }}>
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </label>
    </div>
  );
};

export default AnimatedInput;
