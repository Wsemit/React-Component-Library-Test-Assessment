import React, { useState } from 'react';
import { Eye, EyeOff, X } from 'lucide-react';
import styles from './Input.module.css';

type InputProps = {
  type?: 'text' | 'password' | 'number';
  label?: string;
  value?: string;
  onChange?: (val: string) => void;
  placeholder?: string;
  clearable?: boolean;
};

export const Input: React.FC<InputProps> = ({
  label,
  type = 'text',
  value = '',
  onChange,
  placeholder,
  clearable = false,
}) => {
  const [inputValue, setInputValue] = useState(value);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    onChange?.(e.target.value);
  };

  const handleClear = () => {
    setInputValue('');
    onChange?.('');
  };

  const inputType = type === 'password' && !showPassword ? 'password' : type === 'password' && showPassword ? 'text' : type;

  return (
    <div className={styles.inputWrapper}>
      {label && <label className={styles.label}>{label}</label>}
      <input
        className={styles.inputField}
        type={inputType}
        value={inputValue}
        onChange={handleChange}
        placeholder={placeholder}
        aria-label={label} // для доступності
      />
      {type === 'password' && (
        <button className={styles.iconButton} onClick={() => setShowPassword(!showPassword)}>
          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      )}
      {clearable && inputValue && (
        <button className={styles.iconButton} onClick={handleClear}>
          <X size={18} />
        </button>
      )}
    </div>
  );
};