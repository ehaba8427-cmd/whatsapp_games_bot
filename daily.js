const db = require("./database");

function dailyReward(id) {
  const user = db.getUser(id);
  const now = Date.now();
  const cooldown = 24 * 60 * 60 * 1000;

  if (now - user.lastDaily < cooldown) {
    const remaining = cooldown - (now - user.lastDaily);

    const hours = Math.floor(remaining / 3600000);
    const minutes = Math.floor((remaining % 3600000) / 60000);

    return {
      success: false,
      message: `⏳ استنى ${hours} ساعة و${minutes} دقيقة للمكافأة القادمة.`
    };
  }

  db.updateUser(id, {
    balance: user.balance + 500,
    lastDaily: now
  });

  return {
    success: true,
    amount: 500,
    message: "🎁 مبروك! استلمت 500 كوينز."
  };
}

module.exports = { dailyReward };
