const users = {};

function createAccount(id) {
  if (!users[id]) {
    users[id] = { balance: 100, bank: 0 };
  }
  return users[id];
}

function deposit(id, amount) {
  const user = createAccount(id);

  if (amount <= 0 || amount > user.balance) {
    return "رصيدك غير كافٍ!";
  }

  user.balance -= amount;
  user.bank += amount;
  return "تم الإيداع بنجاح! 💰";
}

function withdraw(id, amount) {
  const user = createAccount(id);

  if (amount <= 0 || amount > user.bank) {
    return "رصيد البنك غير كافٍ!";
  }

  user.bank -= amount;
  user.balance += amount;
  return "تم السحب بنجاح! 💵";
}

function getBalance(id) {
  return createAccount(id);
}

module.exports = {
  createAccount,
  deposit,
  withdraw,
  getBalance
};
