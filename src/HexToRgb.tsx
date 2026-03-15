import { useState } from 'react';

function HexToRgb() {
  const [ backgroundColorValue, setBackgroundColorValue ] = useState('');
  const initialOutputValue = 'rgb(…, …, …)';
  const [ outputValue, setOutputValue ] = useState(initialOutputValue);

  const convertHexToRgb = (hex: string) => {
    hex = hex.replace('#', '');
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    return `rgb(${ r }, ${ g }, ${ b })`;
  };

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (outputValue !== initialOutputValue) {
      setBackgroundColorValue('');
      setOutputValue(initialOutputValue);
    }

    const value = e.target.value;
    if (value.length !== 7) return;

    if (/^#[A-Fa-f0-9]{6}$/.test(value)) {
      setBackgroundColorValue(value);
      setOutputValue(convertHexToRgb(value));
    } else {
      setBackgroundColorValue('#f10000');
      setOutputValue('Ошибка!');
    }
  };

  return (
    <div className='hex-to-rgb' style={{ backgroundColor: backgroundColorValue }}>
      <div className='hex-to-rgb__box'>
        <input
          className='hex-to-rgb__input'
          type='text'
          maxLength={7}
          onChange={onInputChange}
          placeholder='Введите hex...'
        />
        <input className='hex-to-rgb__output' value={outputValue} disabled />
      </div>
    </div>
  );
}

export default HexToRgb;