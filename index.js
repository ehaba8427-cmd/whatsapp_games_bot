
const bank = require("./bank");
const daily = require("./daily");
const games = require("./games");
const social = require("./Social");
const loan = require("./loan");

loan.checkExpiredLoans();

setInterval(() => {
  loan.checkExpiredLoans();
}, 60 * 60 * 1000);

function handleCommand(id, name, command, args = []) {
  social.countMessage(id, name);

  switch (command) {
    case "!رصيدي": {
      const balance = bank.getBalance(id);
      return `💰 المحفظة: ${balance.wallet}
🏦 البنك: ${balance.bank}`;
    }

    case "!ايداع":
      return bank.deposit(id, args[0]);

    case "!سحب":
      return bank.withdraw(id, args[0]);

    case "!سرقة":
      return bank.rob(id, args[0]);

    case "!يومي":
      return daily.dailyReward(id).message;

    case "!ترتيب":
      return social.getRanking()
        .map((user, i) =>
          `${i + 1}. ${user.name}: ${user.messages} رسالة`
        ).join("\n");

    case "!تخمين":
      return `🎲 رقمك السري: ${games.guessNumber()}`;

    case "!قرض":
      return loan.takeLoan(id, args[0]);

    case "!قروضي":
      return loan.checkLoan(id);

    case "!سداد":
      return loan.repayLoan(id, args[0]);

    case "!مساعدة":
      return `📋 أوامر Sheba Bot
💰 !رصيدي
🏦 !ايداع
💳 !سحب
🕵️ !سرقة
🎁 !يومي
🏆 !ترتيب
🎲 !تخمين
💵 !قرض
📊 !قروضي
💰 !سداد`;

    default:
      return "❓ الأمر غير معروف. اكتب !مساعدة";
  }
}

console.log("Sheba Bot - Command system ready");

module.exports = { handleCommand };
