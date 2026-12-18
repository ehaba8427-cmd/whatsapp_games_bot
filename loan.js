
const db = require("./database");

const MIN_LOAN = 10000;
const MAX_LOAN = 1000000;
const INTEREST = 0.20;
const LOAN_DAYS = 5;

function takeLoan(id, amount) {
  const user = db.getUser(id);
  amount = Number(amount);

  if (!Number.isInteger(amount) || amount < MIN_LOAN || amount > MAX_LOAN)
    return "❌ القرض من 10,000 إلى 1,000,000";

  if (user.loan && user.loan.remaining > 0)
    return "❌ لازم تسدد قرضك القديم الأول";

  const total = Math.ceil(amount * (1 + INTEREST));

  db.updateUser(id, {
    balance: user.balance + amount,
    loan: {
      amount,
      total,
      remaining: total,
      dueDate: Date.now() + LOAN_DAYS * 86400000,
      overdue: false
    }
  });

  return `✅ تم استلام القرض: ${amount}
📈 الفائدة: 20%
💰 إجمالي السداد: ${total}
📅 مدة السداد: 5 أيام`;
}

function checkLoan(id) {
  const user = db.getUser(id);

  if (!user.loan) return "✅ ليس لديك قرض حاليًا";

  return `💰 القرض الأصلي: ${user.loan.amount}
📊 إجمالي السداد: ${user.loan.total}
💳 المتبقي: ${user.loan.remaining}
📅 تاريخ السداد: ${new Date(user.loan.dueDate).toLocaleDateString("ar-EG")}
${user.loan.overdue ? "⚠️ القرض متأخر" : ""}`;
}

function repayLoan(id, amount) {
  const user = db.getUser(id);

  if (!user.loan || user.loan.remaining <= 0)
    return "❌ ليس لديك قرض";

  amount = Number(amount);

  if (!Number.isFinite(amount) || amount <= 0)
    return "❌ اكتب مبلغ سداد صحيح";

  const payment = Math.min(amount, user.loan.remaining, user.balance);
  if (payment <= 0) return "❌ رصيدك غير كافٍ";

  const remaining = user.loan.remaining - payment;

  db.updateUser(id, {
    balance: user.balance - payment,
    loan: remaining === 0 ? null : { ...user.loan, remaining }
  });

  return `✅ تم سداد ${payment}
💰 المتبقي: ${remaining}`;
}

function checkExpiredLoans() {
  const data = db.loadData();
  const now = Date.now();

  for (const id in data.users) {
    const user = data.users[id];

    if (!user.loan || user.loan.remaining <= 0) continue;
    if (now < user.loan.dueDate) continue;

    user.loan.overdue = true;

    const deduction = Math.min(
      Math.max(0, user.balance || 0),
      user.loan.remaining
    );

    user.balance = Math.max(0, user.balance || 0) - deduction;
    user.loan.remaining -= deduction;

    if (user.loan.remaining <= 0) user.loan = null;
  }

  db.saveData(data);
}

function collectOverdue(id, amount) {
  const user = db.getUser(id);

  if (!user.loan || !user.loan.overdue || user.loan.remaining <= 0)
    return amount;

  const payment = Math.min(amount, user.loan.remaining);
  user.loan.remaining -= payment;

  db.updateUser(id, {
    loan: user.loan.remaining <= 0 ? null : user.loan
  });

  return amount - payment;
}

module.exports = {
  takeLoan,
  checkLoan,
  repayLoan,
  checkExpiredLoans,
  collectOverdue
};
