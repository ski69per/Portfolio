import { forwardRef, useId } from 'react';
import { classes } from '~/utils/style';
import styles from './monogram.module.css';
import logoImage from '~/assets/logo.png?url';

export const Monogram = forwardRef(({ highlight, className, ...props }, ref) => {
  return (
    <img
      src={logoImage}
      alt="PS Logo"
      className={classes(styles.monogram, className)}
      ref={ref}
      {...props}
    />
  );
});
