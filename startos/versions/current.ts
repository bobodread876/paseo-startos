import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.21.4:0',
  releaseNotes: {
    en_US:
      'You can switch providers in existing chats even when saved settings are out of date. Returning to a tab keeps your place in the conversation. [Release notes](https://github.com/getpaseo/paseo/releases/tag/v0.21.4)',
    es_ES:
      'Ahora puedes cambiar de proveedor en un chat aunque los ajustes guardados estén desactualizados. Al volver a una pestaña, sigues en el mismo punto de la conversación. [Notas de la versión](https://github.com/getpaseo/paseo/releases/tag/v0.21.4)',
    de_DE:
      'In laufenden Chats kannst du den Anbieter auch bei veralteten Einstellungen wechseln. Wenn du zum Tab zurückkehrst, bleibt deine Leseposition erhalten. [Versionshinweise](https://github.com/getpaseo/paseo/releases/tag/v0.21.4)',
    pl_PL:
      'Możesz zmienić dostawcę w istniejącej rozmowie nawet przy nieaktualnych ustawieniach. Po powrocie do karty zobaczysz ten sam fragment rozmowy. [Informacje o wydaniu](https://github.com/getpaseo/paseo/releases/tag/v0.21.4)',
    fr_FR:
      'Vous pouvez changer de fournisseur dans une conversation même si les réglages enregistrés sont obsolètes. Quand vous revenez dans un onglet, vous retrouvez votre place dans la conversation. [Notes de version](https://github.com/getpaseo/paseo/releases/tag/v0.21.4)',
  },
  migrations: {
    down: IMPOSSIBLE,
  },
})
