import { sleep } from 'k6';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';
import { textSummary } from 'https://jslib.k6.io/k6-summary/0.1.0/index.js';
import { getConfig } from '../../config/environment.js';
import { WorkflowsApi } from '../../pages/WorkflowsApi.js';
import { checkWorkflowResponse } from '../../utils/checks.js';

const config = getConfig();
const workflowsApi = new WorkflowsApi(config.apiUrl, config.authToken);

const WORKFLOW_ID = __ENV.WORKFLOW_ID || 'WF1R062600001';

export const options = {
  scenarios: {
    smoke: {
      executor: 'shared-iterations',
      vus: 1,
      iterations: 5,
      maxDuration: '1m',
    },
  },
  thresholds: {
    http_req_duration: ['p(95)<500'],
    checks: ['rate==1.0'],
  },
};

export default function () {
  const res = workflowsApi.getWorkflowById(WORKFLOW_ID);
  checkWorkflowResponse(res, WORKFLOW_ID);
  sleep(1);
}

export function handleSummary(data) {
  return {
    'reports/workflows-smoke-report.html': htmlReport(data),
    stdout: textSummary(data, { indent: ' ', enableColors: true }),
  };
}
