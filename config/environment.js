export function getConfig() {
  const baseUrl = __ENV.BASE_URL || 'https://zealous-island-08ebc9d00.2.azurestaticapps.net';
  const apiUrl = __ENV.API_URL || 'https://test-workflowmanager-api.azurewebsites.net/api';
  const authToken = __ENV.AUTH_TOKEN;

  if (!authToken) {
    throw new Error(
      'AUTH_TOKEN is required. Pass it with -e AUTH_TOKEN=<token> or via --env-file=.env'
    );
  }

  return { baseUrl, apiUrl, authToken };
}
