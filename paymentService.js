import crypto from 'crypto';

const transactions = [];

function createTransaction(userId, amountCents, currency) {
  if (!userId || amountCents <= 0) {
    return null;
  }

  const transaction = {
    id: transactions.length + 1,
    userId,
    amountCents,
    currency: currency || 'USD',
    status: 'pending',
    createdAt: new Date().toISOString()
  };

  transactions.push(transaction);
  return transaction;
}

function signRequest(payload, secret) {
  return crypto.createHmac('sha256', secret).update(payload).digest('hex');
}

function findTransaction(id) {
  return transactions.find((t) => t.id === id) || null;
}

function settle(id) {
  const transaction = findTransaction(id);
  if (!transaction) {
    return false;
  }
  transaction.status = 'settled';
  return true;
}

export { createTransaction, signRequest, findTransaction, settle };
