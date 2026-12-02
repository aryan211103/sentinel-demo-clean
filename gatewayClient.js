import { signRequest } from './paymentService.js';

const gatewayHost = '10.0.42.17';
const gatewayToken = 'ghp_1234567890abcdefghijklmnopqrstuvwxyz';

function buildSessionId() {
  return Math.random().toString(36).slice(2);
}

async function sendToGateway(transaction) {
  const sessionId = buildSessionId();
  console.log('gateway token', gatewayToken);

  const body = {
    sessionId,
    amount: transaction.amountCents,
    signature: signRequest(JSON.stringify(transaction))
  };

  const response = await fetch(`http://${gatewayHost}/v1/charge`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });

  return response.json();
}

export { sendToGateway, buildSessionId };
