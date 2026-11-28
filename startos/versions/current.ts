import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.18.1:0',
  releaseNotes: {
    en_US:
      'Updates Paseo to 0.18.1 with host-wide instructions for generated workspace titles, branch names and commit messages.',
    es_ES:
      'Actualiza Paseo a 0.18.1 con instrucciones para todo el servidor sobre cómo generar títulos de espacios de trabajo, nombres de ramas y mensajes de commit.',
    de_DE:
      'Aktualisiert Paseo auf 0.18.1 mit serverweiten Vorgaben für generierte Arbeitsbereichstitel, Branch-Namen und Commit-Nachrichten.',
    pl_PL:
      'Aktualizuje Paseo do 0.18.1 i dodaje wspólne dla serwera instrukcje generowania tytułów obszarów roboczych, nazw gałęzi i opisów commitów.',
    fr_FR:
      'Met à jour Paseo vers la version 0.18.1 avec des consignes communes au serveur pour générer les titres des espaces de travail, les noms de branches et les messages de commit.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
