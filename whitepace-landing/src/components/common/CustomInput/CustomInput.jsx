import { forwardRef, useCallback, useImperativeHandle, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import Input from '../Input/Input';

const CustomInput = forwardRef(function CustomInput({ defaultValue = '', onValueChange, ...rest }, ref) {
  const inputRef = useRef(null);
  const [value, setValue] = useState(defaultValue);

  const change = useCallback(
    (next) => {
      setValue(next);
      onValueChange?.(next);
    },
    [onValueChange]
  );

  useImperativeHandle(
    ref,
    () => ({
      focus: () => inputRef.current.focus(),
      clear: () => {
        change('');
        inputRef.current.focus();
      },
      getValue: () => value,
      setValue: change,
    }),
    [value, change]
  );

  return <Input ref={inputRef} value={value} onChange={change} {...rest} />;
});

CustomInput.propTypes = {
  defaultValue: PropTypes.string,
  onValueChange: PropTypes.func,
};

export default CustomInput;
