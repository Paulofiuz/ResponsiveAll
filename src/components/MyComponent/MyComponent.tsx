// MyComponent.tsx
import React from 'react';
import styles from './MyComponent.module.css';

const MyComponent: React.FC = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Título Responsivo</h1>
      <div className={styles.content}>
        Conteúdo que se adapta a diferentes telas
      </div>
    </div>
  );
};

export default MyComponent;