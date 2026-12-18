const members = {};

function countMessage(id, name) {
  if (!members[id]) {
    members[id] = { name, messages: 0 };
  }

  members[id].name = name;
  members[id].messages++;
}

function getRanking() {
  return Object.values(members).sort(
    (a, b) => b.messages - a.messages
  );
}

module.exports = {
  countMessage,
  getRanking
};
