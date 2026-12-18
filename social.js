const db = require("./database");

function countMessage(id, name) {
  const user = db.getUser(id);

  db.updateUser(id, {
    name: name,
    messages: user.messages + 1
  });
}

function getRanking() {
  const data = db.loadData();

  return Object.values(data.users)
    .sort((a, b) => b.messages - a.messages);
}

module.exports = {
  countMessage,
  getRanking
}; 
