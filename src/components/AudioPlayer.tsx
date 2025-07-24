import React from "react"
import {css} from '@emotion/css'

interface AudioPlayerProps {
  src: string | null
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ src }) => {
  return (
      <div className={styles.wrapper}>
        {src ? (
          <audio controls src={src} style={{ width: '100%' }} />
        ) : (
          <div className={styles.noFile}>Выберите аудиофайл для воспроизведения</div>
        )}
      </div>
  )
}

const styles = {
  wrapper: css`
    position: sticky;
    bottom: 0;
    left: 0;
    right: 0;
    width: 100%;
    max-height: 75px;
    padding-top: 8px;
    border-top: 1px solid #444;
    z-index: 10;
    background: #111;
  `,
  noFile: css`
    text-align: center;
    padding: 10px;
    color: #999;
  `,
};