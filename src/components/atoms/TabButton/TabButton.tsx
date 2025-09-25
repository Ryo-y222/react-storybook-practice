import styles from './style.module.css';

type TabButtonProps = {
  label: string;
  isActive: boolean;
  onClick: () => void;
};

export const TabButton = ({ label, isActive, onClick }: TabButtonProps) => (
  <button
    className={`${styles.tabButton} ${isActive ? styles.active : ''}`}
    onClick={onClick}
  >
    {label}
  </button>
);

