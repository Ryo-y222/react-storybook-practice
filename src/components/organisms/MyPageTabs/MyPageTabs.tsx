import styles from './style.module.css';
import { useState } from 'react';
import { TabList } from '../../molecules/TabList/TabList';
import { CommonButton } from '../../atoms/CommonButton';

const tabs = [
  { id: 'profile', label: 'プロフィール' },
  { id: 'posts', label: '投稿一覧' },
  { id: 'settings', label: '設定' },
];

export const MyPageTabs = () => {
  const [activeTab, setActiveTab] = useState('profile');

  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return <div className={styles.tabContent}>ユーザーのプロフィール内容</div>;
      case 'posts':
        return <div className={styles.tabContent}>投稿一覧内容</div>;
      case 'settings':
        // return <div className={styles.tabContent}>設定内容</div>;
        return <div className={styles.tabContent}><CommonButton>テスト</CommonButton></div>;
      default:
        return null;
    }
  };

  return (
    <div className={styles.myPageTabs}>
      <TabList tabs={tabs} activeTab={activeTab} onTabClick={setActiveTab} />
      {renderContent()}
    </div>
  );
};
