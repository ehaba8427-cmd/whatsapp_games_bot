
const db = require("./database");
const loan = require("./loan");

function deposit(id, amount) {
  const user = db.getUser(id);
  amount = Number(amount);

  if (!Number.isFinite(amount) || amount <= 0)
    return "❌ المبلغ غير صحيح";

  if (amount > user.balance)
    return "❌ رصيدك غير كافٍ";

  db.updateUser(id, {
    balance: user.balance - amount,
    bank: user.bank + amount
  });

  return "✅ تم الإيداع بنجاح";
}

function withdraw(id, amount) {
  const user = db.getUser(id);
  amount = Number(amount);

  if (!Number.isFinite(amount) || amount <= 0)
    return "❌ المبلغ غير صحيح";

  if (amount > user.bank)
    return "❌ رصيد البنك غير كافٍ";

  const remainingMoney = loan.collectOverdue(id, amount);
  const collected = amount - remainingMoney;

  const updatedUser = db.getUser(id);

  db.updateUser(id, {
    balance: updatedUser.balance + remainingMoney,
    bank: updatedUser.bank - amount
  });

  return `✅ تم السحب بنجاح
💰 وصل لمحفظتك: ${remainingMoney}
${collected > 0 ? `🏦 تم تحصيل ${collected} من دين القرض.` : ""}`;
}

function getBalance(id) {
  const user = db.getUser(id);

  return {
    wallet: user.balance,
    bank: user.bank
  };
}

function rob(thiefId, victimId) {
  if (!victimId || thiefId === victimId)
    return "❌ مينفعش تسرق نفسك!";

  const thief = db.getUser(thiefId);
  const victim = db.getUser(victimId);

  const now = Date.now();
  const cooldown = 4 * 60 * 60 * 1000;

  if (now - (thief.lastRob || 0) < cooldown)
    return "⏳ لازم تستنى 4 ساعات بين كل سرقة.";

  if (victim.bank <= 0)
    return "❌ بنك العضو ده فاضي!";

  const percentage = Math.floor(Math.random() * 16) + 5;
  const amount = Math.max(1, Math.floor(victim.bank * percentage / 100));

  const remainingMoney = loan.collectOverdue(thiefId, amount);
  const collected = amount - remainingMoney;

  db.updateUser(victimId, {
    bank: victim.bank - amount
  });

  const updatedThief = db.getUser(thiefId);

  db.updateUser(thiefId, {
    balance: updatedThief.balance + remainingMoney,
    lastRob: now
  });

  return `🕵️ تمت السرقة!
💰 قيمة السرقة: ${amount}
💵 وصل لمحفظتك: ${remainingMoney}
${collected > 0 ? `🏦 تم تحصيل ${collected} من دين القرض.` : ""}`;
}

module.exports = {
  deposit,
  withdraw,
  getBalance,
  rob
};
