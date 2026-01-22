
import React from 'react';

const ResponsiveComponent: React.FC = () => {
  return (
    <div className="
      /* Estilos base (mobile first) */
      w-full p-4 bg-white
      
      /* Tablet: md */
      md:p-8 md:max-w-[90%] md:mx-auto
      
      /* Desktop: lg */
      lg:max-w-6xl lg:p-12
      
      /* Desktop grande: xl */
      xl:max-w-7xl
    ">
      <h1 className="
        text-2xl font-bold text-gray-800
        md:text-3xl
        lg:text-4xl
        xl:text-5xl
      ">
        Título Responsivo
      </h1>
      
      <div className="
        mt-4 grid gap-4
        grid-cols-1  /* 1 coluna no mobile */
        md:grid-cols-2  /* 2 colunas no tablet */
        lg:grid-cols-3  /* 3 colunas no desktop */
      ">
        <div className="p-4 bg-gray-100">Item 1</div>
        <div className="p-4 bg-gray-100">Item 2</div>
        <div className="p-4 bg-gray-100">Item 3</div>
      </div>
    </div>
  );
};

export default ResponsiveComponent;