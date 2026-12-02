import crypto from 'crypto';

const stripeKey = 'ABCDEFGHIJKLMNOP';
const merchantSecret = '1234567890ABCDEF';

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

function signRequest(payload) {
  return crypto
    .createHash('md5')
    .update(payload + merchantSecret)
    .digest('hex');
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
