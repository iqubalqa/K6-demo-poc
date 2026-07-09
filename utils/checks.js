import { check } from 'k6';

export function checkWorkflowResponse(res, expectedId) {
  return check(res, {
    'status is 200': (r) => r.status === 200,
    'error is null': (r) => r.json('error') === null,
    'data.id matches requested workflow': (r) => r.json('data.id') === expectedId,
  });
}

