import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.21.3:0',
  releaseNotes: {
    en_US:
      'You can reopen Codex conversations with large generated images. When OpenCode settings differ, Paseo keeps API keys out of the warning log. [Release notes](https://github.com/getpaseo/paseo/releases/tag/v0.21.3)',
    es_ES:
      'Ya puedes volver a abrir conversaciones de Codex con imágenes grandes generadas. Cuando la configuración de OpenCode difiere, Paseo omite las claves de API del aviso en el registro. [Notas de la versión](https://github.com/getpaseo/paseo/releases/tag/v0.21.3)',
    de_DE:
      'Codex-Chats mit großen generierten Bildern lassen sich wieder öffnen. Bei abweichenden OpenCode-Einstellungen protokolliert Paseo die Warnung ohne API-Schlüssel. [Versionshinweise](https://github.com/getpaseo/paseo/releases/tag/v0.21.3)',
    pl_PL:
      'Można ponownie otwierać rozmowy w Codex z dużymi wygenerowanymi obrazami. Gdy ustawienia OpenCode się różnią, Paseo pomija klucze API w ostrzeżeniu zapisywanym w dzienniku. [Informacje o wydaniu](https://github.com/getpaseo/paseo/releases/tag/v0.21.3)',
    fr_FR:
      'Vous pouvez à nouveau ouvrir les conversations Codex contenant de grandes images générées. En cas de différence entre les paramètres OpenCode, Paseo exclut les clés API des avertissements du journal. [Notes de version](https://github.com/getpaseo/paseo/releases/tag/v0.21.3)',
  },
  migrations: {
    down: IMPOSSIBLE,
  },
})
