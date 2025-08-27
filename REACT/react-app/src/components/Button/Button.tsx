import React from "react";
import "./Button.css";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "magia" | "menu" | string;
  className?: string;
};

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant, className = "btn", children, ...rest }, ref) => {
    const variantClass = variant ? `btn-${variant}` : "";
    const classes = ["btn", variantClass, className].filter(Boolean).join(" ");
    return (
      <button ref={ref} className={classes} {...rest}>
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;
