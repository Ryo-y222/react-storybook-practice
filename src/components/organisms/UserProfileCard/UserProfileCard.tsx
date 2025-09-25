import type { FC, ChangeEvent } from 'react';
import styles from './style.module.css';

type UserProfileCardProps = {
  name: string;
  email: string;
  imageUrl: string;
  onImageChange: (file: File) => void;
};

export const UserProfileCard: FC<UserProfileCardProps> = ({
  name,
  email,
  imageUrl,
  onImageChange,
}) => {
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onImageChange(e.target.files[0]);
    }
  };

  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <img src={imageUrl} alt="Profile" className={styles.image} />
        <label className={styles.uploadButton}>
          画像を変更
          <input type="file" accept="image/*" onChange={handleFileChange} hidden />
        </label>
      </div>
      <div className={styles.info}>
        <h2 className={styles.name}>{name}</h2>
        <p className={styles.email}>{email}</p>
      </div>
    </div>
  );
};
