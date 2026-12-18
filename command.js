
const loan = require("./loan");
loan.checkExpiredLoans();
setInterval(loan.checkExpiredLoans, 60 * 60 * 1000);
function handleCommand(id, command, args = []) {
  switch (command) {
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
 
