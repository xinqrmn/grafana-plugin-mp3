import React from 'react';
import { Combobox } from '@grafana/ui';
import { css, cx } from '@emotion/css';

interface SidebarProps {
  folders: string[];
  selectedFolder: string;
  setSelectedFolder: (folder: string) => void;
  startTime: string;
  endTime: string;
  setStartTime: (value: string) => void;
  setEndTime: (value: string) => void;
  onFetchFiles: () => void;
  files: string[];
  selectedFile: string | null;
  onPlayFile: (file: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  folders,
  selectedFolder,
  setSelectedFolder,
  startTime,
  endTime,
  setStartTime,
  setEndTime,
  onFetchFiles,
  files,
  selectedFile,
  onPlayFile,
}) => {
  return (
    <div className={styles.sidebar}>
      <div className={styles.controls}>
        <Combobox
          options={folders.map((f: string) => ({ label: f.replaceAll('-', '.'), value: f.replaceAll('-', '.') }))}
          value={selectedFolder}
          onChange={(e) => setSelectedFolder(e.value ?? '')}
          placeholder="Выберите папку"
        />
        <input
          type="time"
          value={startTime}
          onChange={(e) => setStartTime(e.target.value)}
          className={styles.timeInput}
        />
        <input
          type="time"
          value={endTime}
          onChange={(e) => setEndTime(e.target.value)}
          className={styles.timeInput}
        />
        <button className={styles.btn} onClick={onFetchFiles}>
          Загрузить файлы
        </button>
      </div>
      <div className={styles.fileList}>
        {files.map((file: string) => (
          <div
            key={file}
            className={cx(styles.fileItem, selectedFile?.includes(file) && styles.active)}
            onClick={() => onPlayFile(file)}
          >
            {file}
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  sidebar: css`
    width: 220px;
    height: 100%;
    color: white;
    display: flex;
    flex-direction: column;
    padding: 8px;
    border-right: 1px solid #333;
  `,
  controls: css`
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-bottom: 12px;
  `,
  timeInput: css`
    background: #2a2a2a;
    color: white;
    border: 1px solid #444;
    padding: 4px;
  `,
  fileList: css`
    overflow-y: auto;
    flex: 1;
    margin-top: 8px;
  `,
  fileItem: css`
    padding: 6px;
    cursor: pointer;
    &:hover {
      background: #333;
    }
  `,
  active: css`
    background: #444 !important;
  `,
  btn: css`
    border: none;
    border-radius: 6px;
    background-color: #007acc;
    padding: 6px 12px;
  `,
};
