
const bank = require("./bank");
const daily = require("./daily");
const games = require("./games");
const social = require("./Social");
const loan = require("./loan");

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

    case "!قرض":
      return loan.takeLoan(id, args[0]);

    case "!قروضي":
      return loan.checkLoan(id);

    case "!سداد":
      return loan.repayLoan(id, args[0]);

    case "!تخمين":
      return games.startPlayerGuess(id);

    case "!اجابة":
      return games.answerPlayer(id, args.join(" "));

    case "!لغز":
      return games.startRiddle(id);

    case "!حل":
      return games.answerRiddle(id, args.join(" "));

    case "!حجر":
      return games.rockPaperScissors(id, "حجر");

    case "!ورقة":
      return games.rockPaperScissors(id, "ورقة");

    case "!مقص":
      return games.rockPaperScissors(id, "مقص");

    default:
      return "❓ الأمر غير معروف. اكتب !مساعدة";
  }
}

module.exports = { handleCommand };
