const db = require("./database");

function deposit(id, amount) {
  const user = db.getUser(id);

  amount = Number(amount);

  if (!Number.isFinite(amount) || amount <= 0) {
    return "❌ المبلغ غير صحيح";
  }

  if (amount > user.balance) {
    return "❌ رصيدك غير كافٍ";
  }

  db.updateUser(id, {
    balance: user.balance - amount,
    bank: user.bank + amount
  });

  return "✅ تم الإيداع بنجاح";
}

function withdraw(id, amount) {
  const user = db.getUser(id);

  amount = Number(amount);

  if (!Number.isFinite(amount) || amount <= 0) {
    return "❌ المبلغ غير صحيح";
  }

  if (amount > user.bank) {
    return "❌ رصيد البنك غير كافٍ";
  }

  db.updateUser(id, {
    balance: user.balance + amount,
    bank: user.bank - amount
  });

  return "✅ تم السحب بنجاح";
}

function getBalance(id) {
  const user = db.getUser(id);

  return {
    wallet: user.balance,
    bank: user.bank
  };
}

module.exports = {
  deposit,
  withdraw,
  getBalance
};
