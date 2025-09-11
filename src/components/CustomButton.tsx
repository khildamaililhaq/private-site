'use client'

import { Button, ButtonProps } from '@mui/material';
import styles from '../app/page.module.css';

interface CustomButtonProps extends Omit<ButtonProps, 'variant'> {
  buttonType?: 'liquid' | 'neon' | 'magnetic' | 'default';
}

export default function CustomButton({ buttonType = 'default', className, ...props }: CustomButtonProps) {
  const getButtonClass = () => {
    switch (buttonType) {
      case 'liquid':
        return styles.liquidButton;
      case 'neon':
        return styles.neonGlow;
      case 'magnetic':
        return styles.magneticHover;
      default:
        return '';
    }
  };

  return (
    <Button
      className={`${getButtonClass()} ${className || ''}`}
      {...props}
    />
  );
}