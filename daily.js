const rewards = {};

function dailyReward(id) {
  const today = new Date().toDateString();

  if (rewards[id] && rewards[id].date === today) {
    return {
      success: false,
      message: "❌ أنت استلمت مكافأتك اليومية بالفعل!"
    };
  }

  const amount = Math.floor(Math.random() * 91) + 10;

  rewards[id] = {
    date: today,
    amount
  };

  return {
    success: true,
    amount,
    message: `🎁 مبروك! حصلت على ${amount} كوينز`
  };
}

module.exports = { dailyReward };
