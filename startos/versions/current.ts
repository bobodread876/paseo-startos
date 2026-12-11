import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.21.1:0',
  releaseNotes: {
    en_US:
      'Requires approval for setup commands from untrusted pull requests and fixes daemon sign-in with a password.',
    es_ES:
      'Exige aprobación para los comandos de configuración de solicitudes de cambio no confiables y corrige el inicio de sesión con contraseña en el servicio.',
    de_DE:
      'Einrichtungsbefehle aus nicht vertrauenswürdigen Pull Requests erfordern eine Freigabe. Die Anmeldung am Dienst per Passwort funktioniert wieder.',
    pl_PL:
      'Polecenia konfiguracji z niezaufanych pull requestów wymagają zgody. Poprawiono logowanie do usługi za pomocą hasła.',
    fr_FR:
      'Les commandes de configuration issues de pull requests non fiables nécessitent une approbation. La connexion au service par mot de passe fonctionne à nouveau.',
  },
  migrations: {
    down: IMPOSSIBLE,
  },
})
