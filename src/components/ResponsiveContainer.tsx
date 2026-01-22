// components/ResponsiveContainer.tsx
import React, { type ReactNode } from 'react';

interface ResponsiveContainerProps {
  children: ReactNode;
  className?: string;
}

const ResponsiveContainer: React.FC<ResponsiveContainerProps> = ({ 
  children, 
  className = '' 
}) => {
  return (
    <div className={`
      w-full px-4 mx-auto
      sm:px-6
      md:px-8 md:max-w-2xl
      lg:max-w-4xl lg:px-12
      xl:max-w-6xl
      2xl:max-w-7xl
      ${className}
    `}>
      {children}
    </div>
  );
};

export default ResponsiveContainer;