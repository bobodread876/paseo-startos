import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.19.2:0',
  releaseNotes: {
    en_US:
      'Updates Paseo to 0.19.2 with fixes for daemon and relay security and for loading selected skills in Codex and OpenCode.',
    es_ES:
      'Actualiza Paseo a 0.19.2 con correcciones de seguridad en el servicio y la retransmisión, y en la carga de habilidades seleccionadas en Codex y OpenCode.',
    de_DE:
      'Aktualisiert Paseo auf 0.19.2. Behebt Sicherheitsprobleme im Daemon und Relay sowie Fehler beim Laden ausgewählter Skills in Codex und OpenCode.',
    pl_PL:
      'Aktualizuje Paseo do 0.19.2. Zawiera poprawki zabezpieczeń demona i przekaźnika oraz ładowania wybranych umiejętności w Codex i OpenCode.',
    fr_FR:
      'Met à jour Paseo vers la version 0.19.2. Corrige des problèmes de sécurité du service et du relais, ainsi que le chargement des compétences sélectionnées dans Codex et OpenCode.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
