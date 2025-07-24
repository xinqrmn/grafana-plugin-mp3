import React, { useEffect, useState } from 'react';
import { PanelProps } from '@grafana/data';
import { css } from '@emotion/css';
import { Sidebar } from './Sidebar';
import { AudioPlayer } from './AudioPlayer';
import { AlarmList } from './AlarmList';

interface Props extends PanelProps<{ baseUrl: string; needAlarms: boolean }> {}

interface IAlarmData {
  device_id: number;
  alarm_id: number;
  alarm_type: string;
  start_ts: Date;
  end_ts: Date;
  alarm_delta: number;
}

export const Panel: React.FC<Props> = ({ width, height, data, options }) => {
  const baseUrl = options.baseUrl || 'http://192.168.63.204:8081';

  const [folders, setFolders] = useState<string[]>([]);
  const [selectedFolder, setSelectedFolder] = useState<string>('');
  const [files, setFiles] = useState<string[]>([]);
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [startTime, setStartTime] = useState('00:00:00');
  const [endTime, setEndTime] = useState('23:00:00');
  const [alarms, setAlarms] = useState<IAlarmData[]>([]);

  const formatToTimeString = (date: Date): string => {
    return date.toLocaleTimeString('ru-RU', { hour12: false });
  };

  const parseToDate = (ts: string | number): Date => {
    return new Date(ts);
  };

  const fetchFiles = () => {
    if (!selectedFolder) return;

    fetch(
      `${baseUrl}/api/files/filter?folderPath=${selectedFolder.replaceAll(
        '.',
        '-'
      )}&startTime=${startTime}&endTime=${endTime}`
    )
      .then((res) => res.json())
      .then((data) => {
        const sorted = (data.fileNames || []).sort((a: string, b: string) => {
          const getDateTime = (filename: string): number => {
            try {
              const [timePart] = filename.split(' ');
              const [hh, mm, ss] = timePart.split('-').map(Number);

              return new Date(2000, 0, 1, hh, mm, ss).getTime();
            } catch (e) {
              return 0;
            }
          };

          return getDateTime(a) - getDateTime(b);
        });

        setFiles(sorted);
      })
      .catch((err) => console.error('Ошибка при загрузке файлов:', err));
  };

  const handlePlay = (file: string) => {
    setSelectedFile(`${baseUrl}/audio/${selectedFolder.replaceAll('.', '-')}/${file}`);
  };

  const handleAlarmClick = (alarm: IAlarmData) => {
    const start = new Date(alarm.start_ts.getTime() - 3 * 60 * 1000);
    const end = new Date(alarm.end_ts.getTime() + 3 * 60 * 1000);

    const date = alarm.start_ts;
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = String(date.getFullYear() - 2000);
    const formattedDate = `${day}.${month}.${year}`;

    setStartTime(formatToTimeString(start));
    setEndTime(formatToTimeString(end));
    setSelectedFolder(formattedDate);
  };

  useEffect(() => {
    fetch(`${baseUrl}/api/folders/subfolders`)
      .then((res) => res.json())
      .then((data) => {
        const sortedFolders = (data.fileNames || []).sort((a: string, b: string) => {
          const parseDate = (name: string): number => {
            const parts = name.split('-').map(Number);
            if (parts.length !== 3) return 0;
            const [day, month, year] = parts;
            return new Date(2000 + year, month - 1, day).getTime();
          };
          return parseDate(b) - parseDate(a);
        });
        setFolders(sortedFolders);
      })
      .catch((err) => console.error('Error fetching folders:', err));
  }, []);

  useEffect(() => {
    if (!options.needAlarms && !data.series.length) return;

    const newAlarm: IAlarmData[] = [];

    data.series.forEach((series) => {
      try {
        const deviceIdField = series.fields.find((f) => f.name === 'device_id');
        const alarmIdField = series.fields.find((f) => f.name === 'alarm_id');
        const alarmTypesField = series.fields.find((f) => f.name === 'alarm_type');
        const startTsField = series.fields.find((f) => f.name === 'start_ts');
        const endTsField = series.fields.find((f) => f.name === 'end_ts');
        const alarmDeltaField = series.fields.find((f) => f.name === 'alarm_delta');

        if (deviceIdField && alarmIdField && alarmTypesField && startTsField && endTsField && alarmDeltaField) {
          const length = deviceIdField.values.length;

          for (let i = 0; i < length; i++) {
            newAlarm.push({
              device_id: deviceIdField.values.get(i),
              alarm_id: alarmIdField.values.get(i),
              alarm_type: alarmTypesField.values.get(i),
              start_ts: parseToDate(startTsField.values.get(i)),
              end_ts: parseToDate(endTsField.values.get(i)),
              alarm_delta: alarmDeltaField.values.get(i),
            });
          }
        }
      } catch (e) {
        console.error(e);
      }
    });

    setAlarms(newAlarm);
    console.log('Parsed alrams:', newAlarm);
  }, [data, options.needAlarms]);

  return (
    <div className={styles.wrapper} style={{ width, height }}>
      <Sidebar
        folders={folders}
        selectedFolder={selectedFolder}
        setSelectedFolder={setSelectedFolder}
        startTime={startTime}
        setStartTime={setStartTime}
        endTime={endTime}
        setEndTime={setEndTime}
        files={files}
        selectedFile={selectedFile}
        onFetchFiles={fetchFiles}
        onPlayFile={handlePlay}
      />
      {options.needAlarms && <AlarmList alarms={alarms} onAlarmClick={handleAlarmClick} />}
      <AudioPlayer src={selectedFile} />
    </div>
  );
};

const styles = {
  wrapper: css`
    display: flex;
    height: 100%;
    font-family: sans-serif;
    position: relative;
    flex-wrap: wrap;
    padding-bottom: 75px;
  `,
};
