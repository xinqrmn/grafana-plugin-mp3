import React from 'react';
import { Icon } from '@grafana/ui';
import { css } from '@emotion/css';

interface IAlarmData {
  device_id: number;
  alarm_id: number;
  alarm_type: string;
  start_ts: Date;
  end_ts: Date;
  alarm_delta: number;
}

interface AlarmListProps {
  alarms: IAlarmData[];
  onAlarmClick: (alarm: IAlarmData) => void;
}

export const AlarmList: React.FC<AlarmListProps> = ({ alarms, onAlarmClick }) => {
  const getLevelColor = (level: number) => {
    if (level > 5) return '#d10e5c';
    if (level > 3) return '#ff9900';
    return '#1a7f4b';
  };

  return (
    <div className={styles.wrapper}>
      <h4>Алармы</h4>
      {alarms.length > 0 ? (
        alarms.map((alarm) => (
          <div key={alarm.alarm_id} className={styles.item} onClick={() => onAlarmClick(alarm)}>
            <Icon name="exclamation-triangle" size="lg" style={{ color: getLevelColor(alarm.alarm_delta) }} />
            <p className={styles.title}>Внимание! Превышение уровня шума!</p>
            <p>
              <strong>Начало:</strong> {alarm.start_ts.toLocaleString()}
            </p>
            <p>
              <strong>Конец:</strong> {alarm.end_ts.toLocaleString()}
            </p>
            <p>
              <strong>Превышение:</strong>{' '}
              <span style={{ color: getLevelColor(alarm.alarm_delta) }}>{alarm.alarm_delta} dB</span>
            </p>
          </div>
        ))
      ) : (
        <div>Нет алармов</div>
      )}
    </div>
  );
};

const styles = {
  wrapper: css`
    flex: 1;
    height: 100%;
    overflow-y: auto;
    color: white;
    padding: 8px;
  `,
  item: css`
    background-color: #1f1f1f;
    border: 1px solid #444;
    border-radius: 10px;
    padding: 12px 16px;
    margin: 10px 0;
    color: #fff;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
    cursor: pointer;
    display: flex;
    align-items: flex-start;
    gap: 8px;
    transition: transform 0.2s ease, background-color 0.2s ease;
    &:hover {
      background-color: #2c2c2c;
      transform: scale(1.02);
    }
  `,
  text: css`
    flex: 1;
    p {
      margin: 4px 0;
      font-size: 14px;
    }
  `,
  title: css`
    font-weight: bold;
    font-size: 15px;
    margin-bottom: 6px;
  `,
};
