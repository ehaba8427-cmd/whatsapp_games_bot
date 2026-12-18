
const db = require("./database");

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

// نظام القروض
function takeLoan(id, amount) {
  const user = db.getUser(id);
  amount = Number(amount);

  if (!Number.isFinite(amount) || amount <= 0)
    return "❌ مبلغ القرض غير صحيح";

  if (user.loan && user.loan.remaining > 0)
    return "❌ لازم تسدد قرضك القديم الأول";

  const interest = Math.ceil(amount * 0.20);
  const total = amount + interest;
  const deadline = Date.now() + 5 * 24 * 60 * 60 * 1000;

  db.updateUser(id, {
    balance: user.balance + amount,
    loan: {
      amount,
      interest,
      total,
      remaining: total,
      deadline
    }
  });

  return `🏦 تم منحك قرض ${amount} كوينز
💰 الفائدة: ${interest} كوينز
📌 إجمالي السداد: ${total} كوينز
⏳ أمامك 5 أيام للسداد.`;
}

function repayLoan(id, amount) {
  const user = db.getUser(id);

  if (!user.loan || user.loan.remaining <= 0)
    return "❌ ليس لديك قرض مستحق";

  amount = Number(amount);

  if (!Number.isFinite(amount) || amount <= 0)
    return "❌ مبلغ السداد غير صحيح";

  if (amount > user.balance)
    return "❌ رصيد محفظتك غير كافٍ";

  const paid = Math.min(amount, user.loan.remaining);
  const remaining = user.loan.remaining - paid;

  db.updateUser(id, {
    balance: user.balance - paid,
    loan: remaining === 0
      ? null
      : { ...user.loan, remaining }
  });

  return remaining === 0
    ? "✅ تم سداد القرض بالكامل!"
    : `✅ تم سداد ${paid} كوينز.\n💰 المتبقي: ${remaining} كوينز`;
}

function checkLoan(id) {
  const user = db.getUser(id);

  if (!user.loan || user.loan.remaining <= 0)
    return "✅ ليس عليك قرض";

  if (Date.now() >= user.loan.deadline) {
    const due = user.loan.remaining;
    const deduction = Math.min(user.balance, due);

    db.updateUser(id, {
      balance: user.balance - deduction,
      loan: {
        ...user.loan,
        remaining: due - deduction
      }
    });

    return due <= user.balance
      ? `🏦 انتهت مهلة القرض وتم خصم ${due} كوينز تلقائيًا.`
      : `⚠️ انتهت المهلة. تم خصم ${deduction} كوينز، والمتبقي ${due - deduction} كوينز.`;
  }

  return `📌 المتبقي من القرض: ${user.loan.remaining} كوينز`;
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

  db.updateUser(victimId, {
    bank: victim.bank - amount
  });

  db.updateUser(thiefId, {
    balance: thief.balance + amount,
    lastRob: now
  });

  return `🕵️ تمت السرقة!\n💰 سرقت ${amount} كوينز.`;
}

module.exports = {
  deposit,
  withdraw,
  getBalance,
  rob,
  takeLoan,
  repayLoan,
  checkLoan
};
