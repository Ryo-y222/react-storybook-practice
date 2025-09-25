import styles from './style.module.css';
import { TabButton } from '../../atoms/TabButton';

type Tab = { id: string; label: string; };
type TabListProps = {
  tabs: Tab[];
  activeTab: string;
  onTabClick: (id: string) => void;
};

export const TabList = ({ tabs, activeTab, onTabClick }: TabListProps) => (
  <div className={styles.tabList}>
    {tabs.map((tab) => (
      <TabButton
        key={tab.id}
        label={tab.label}
        isActive={tab.id === activeTab}
        onClick={() => onTabClick(tab.id)}
      />
    ))}
  </div>
);
