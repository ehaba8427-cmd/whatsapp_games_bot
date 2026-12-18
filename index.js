const bank = require("./bank");
const daily = require("./daily");
const games = require("./games");
const social = require("./social");
const db = require("./database");

function handleCommand(id, name, command, args = []) {
  social.countMessage(id, name);

  switch (command) {
    case "!رصيدي": {
      const balance = bank.getBalance(id);
      return `💰 المحفظة: ${balance.wallet}\n🏦 البنك: ${balance.bank}`;
    }

    case "!ايداع":
      return bank.deposit(id, args[0]);

    case "!سحب":
      return bank.withdraw(id, args[0]);

    case "!يومي":
      return daily.dailyReward(id).message;

    case "!ترتيب":
      return social.getRanking()
        .map((user, i) =>
          `${i + 1}. ${user.name}: ${user.messages} رسالة`
        ).join("\n");

    case "!تخمين":
      return `🎲 رقمك السري: ${games.guessNumber()}`;

    default:
      return "❓ الأمر غير معروف. اكتب !مساعدة";
  }
}

console.log("Sheba Bot - Command system ready");

module.exports = { handleCommand };
