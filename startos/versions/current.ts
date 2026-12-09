import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.20.3:0',
  releaseNotes: {
    en_US:
      'Improves performance in long Claude sessions and identifies the MCP server and tool on approval cards.',
    es_ES:
      'Mejora el rendimiento de las sesiones largas de Claude e identifica el servidor y la herramienta MCP al pedir aprobación.',
    de_DE:
      'Beschleunigt lange Claude-Sitzungen und zeigt MCP-Server und Werkzeug bei Freigaben an.',
    pl_PL:
      'Przyspiesza długie sesje Claude i pokazuje serwer oraz narzędzie MCP przy zatwierdzaniu.',
    fr_FR:
      'Accélère les longues sessions Claude et indique le serveur et l’outil MCP lors des demandes d’approbation.',
  },
  migrations: {
    down: IMPOSSIBLE,
  },
})
