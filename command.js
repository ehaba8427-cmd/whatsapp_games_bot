
const db = require("./database");
const bank = require("./bank");
const loan = require("./loan");

loan.checkExpiredLoans();

setInterval(loan.checkExpiredLoans, 60 * 60 * 1000);

function handleCommand(id, command, args = []) {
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

    case "!قرض":
      return loan.takeLoan(id, args[0]);

    case "!قروضي":
      return loan.checkLoan(id);

    case "!سداد":
      return loan.repayLoan(id, args[0]);

    default:
      return "❓ الأمر غير معروف";
  }
}

module.exports = { handleCommand };
