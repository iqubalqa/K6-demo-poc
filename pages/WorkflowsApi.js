import http from 'k6/http';

export class WorkflowsApi {
  constructor(apiUrl, authToken) {
    this.apiUrl = apiUrl;
    this.authToken = authToken;
  }

  getWorkflowById(workflowId) {
    const url = `${this.apiUrl}/workflows/${workflowId}`;
    const params = {
      headers: {
        Authorization: `Bearer ${this.authToken}`,
        'Content-Type': 'application/json',
      },
      tags: { name: 'GetWorkflowById' },
    };

    return http.get(url, params);
  }
}
