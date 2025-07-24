import { PanelPlugin } from '@grafana/data';
import { Panel } from './components/Panel';

export const plugin = new PanelPlugin<{ baseUrl?: string }>(Panel)
  .setPanelOptions((builder) => {
  return builder
    .addTextInput({
      path: 'baseUrl',
      name: 'API URL',
      description: 'Базовый URL для загрузки аудиофайла (http://192.168.63.204:1880/audio)',
      defaultValue: 'http://192.168.63.204:1880/audio',
    })
    .addBooleanSwitch({
      path: 'needAlarms',
      name: 'Alarms using',
      description: 'Выберете true если хотите добавить Alarms',
      defaultValue: false
    })
})
