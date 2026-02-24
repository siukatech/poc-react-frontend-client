// public/runtime-config.js
window.__RUNTIME_CONFIG__ = {
  API_BASE_URL: "http://localhost:8080",
  FEATURE_FLAG_X: false

  , APP_NAME: "frontend-app"
  , API_PATH_MY_PREFIX: "http://localhost:28081"
  , API_PATH_WEB_PREFIX: "http://localhost:28080"
  , API_PATH_V1_PUBLIC: "/v1/public"
  , API_PATH_V1_PROTECTED: "/v1/protected"
  , API_PATH_V1_ENCRYPTED: "/v1/encrypted"
  // , API_PATH_V1_ENCRYPTED: "/v1/protected"
  , API_PREFIX_ENCRYPTED: "/encrypted"
  , API_OAUTH_LOGIN: "/login"
  , API_OAUTH_PREFIX: "http://localhost:38180"
  // , API_OAUTH_AUTHORIZE: "/realms/react-backend-realm/protocol/openid-connect/auth?response_type=code&client_id=react-backend-client-01&scope=openid&redirect_uri=http://localhost:3000/redirect"
  // , API_OAUTH_TOKEN: "/realms/react-backend-realm/protocol/openid-connect/token?client_id=client&redirect_uri=http://localhost:28080/redirect&grant_type=authorization_code&code_verifier=${codeVerifier}&method=SHA-256"
  , API_OAUTH_AUTHORIZE: "/auth/login/{0}"
  , API_OAUTH_TOKEN: "/auth/token/{0}/{1}"
  , API_OAUTH_REFRESH_TOKEN: "/auth/refresh-token/{0}"
  , API_OAUTH_CLIENT_NAME: "keycloak"
  , API_PATH_MY_USER_INFO: "/my/user-info"
  , API_PATH_MY_PERMISSION_INFO: "/my/permission-info?applicationId={0}"
  , API_PATH_I18N_LANG: "/i18n/{{lng}}"
  , API_PATH_I18N_ALL: "/i18n"
  , API_PATH_ITEM: "/items"
  , API_PATH_MERCHANT: "/merchants"
  , API_PATH_ATTACHMENT_UPLOAD: "/attachments"
  , API_PATH_ATTACHMENT_DETAIL: "/attachments/{0}"
  , API_PATH_ATTACHMENT_DOWNLOAD: "/attachments/{0}/download"
  , API_PATH_ATTACHMENT_DELETE: "/attachments/{0}"
  , API_OAUTH_LOGOUT: "/logout"
  // //backend-timezone for display; frontend-timezone for data submission
  // //, TIMEZONE_BACKEND: "Asia/Hong_Kong"
  // , TIMEZONE_BACKEND: "UTC"
  // //, TIMEZONE_FRONTEND: "Asia/Hong_Kong"
  // , TIMEZONE_FRONTEND: "UTC"
  // //backend and frontend should use same UTC timezone
  // , TIMEZONE: "UTC"
  , TIMEZONE: "Asia/Hong_Kong"
  , CI: false

};
