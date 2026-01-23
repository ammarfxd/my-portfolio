import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "outline" | "ghost";
  children: React.ReactNode;
  icon?: React.ReactNode;
  href?: string;
  target?: string;
}

const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  children,
  className = "",
  icon,
  href,
  ...props
}) => {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-300 transform active:scale-95";

  const variants = {
    primary:
      "bg-primary text-white shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:bg-primary-hover hover:shadow-[0_0_30px_rgba(16,185,129,0.5)]",
    outline: "border border-primary text-primary hover:bg-primary/10",
    ghost: "text-slate-300 hover:text-primary hover:bg-white/5",
  };

  const content = (
    <>
      {children}
      {icon && <span className="text-lg">{icon}</span>}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        className={`${baseStyles} ${variants[variant]} ${className}`}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        {...(props as unknown as HTMLMotionProps<"a">)}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {content}
    </motion.button>
  );
};

export default Button;
