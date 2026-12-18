
const db = require("./database");

const MIN_LOAN = 10000;
const MAX_LOAN = 1000000;
const INTEREST = 0.20;
const LOAN_DAYS = 5;

function takeLoan(id, amount) {
  const user = db.getUser(id);
  amount = Number(amount);

  if (!Number.isFinite(amount) || amount < MIN_LOAN || amount > MAX_LOAN) {
    return "❌ القرض من 10,000 إلى 1,000,000";
  }

  if (user.loan && user.loan.remaining > 0) {
    return "❌ لازم تسدد قرضك القديم الأول";
  }

  const total = Math.ceil(amount * (1 + INTEREST));

  db.updateUser(id, {
    balance: user.balance + amount,
    loan: {
      amount,
      total,
      remaining: total,
      dueDate: Date.now() + LOAN_DAYS * 86400000
    }
  });

  return `✅ تم استلام القرض: ${amount}
📈 الفائدة: 20%
💰 إجمالي السداد: ${total}
📅 مدة السداد: 5 أيام`;
}

module.exports = { takeLoan, checkLoan, repayLoan };
