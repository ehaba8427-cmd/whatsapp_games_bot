
const fs = require("fs");

const FILE = "./database.json";

function loadData() {
  if (!fs.existsSync(FILE)) {
    fs.writeFileSync(FILE, JSON.stringify({ users: {} }, null, 2));
  }

  return JSON.parse(fs.readFileSync(FILE, "utf8"));
}

function saveData(data) {
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}

function getUser(id) {
  const data = loadData();

  if (!data.users[id]) {
    data.users[id] = {
      balance: 100,
      bank: 0,
      messages: 0,
      lastDaily: 0,
      loan: null
    };

    saveData(data);
  }

  return data.users[id];
}

function updateUser(id, updates) {
  const data = loadData();

  if (!data.users[id]) {
    data.users[id] = {
      balance: 100,
      bank: 0,
      messages: 0,
      lastDaily: 0,
      loan: null
    };
  }

  Object.assign(data.users[id], updates);
  saveData(data);

  return data.users[id];
}

module.exports = {
  loadData,
  saveData,
  getUser,
  updateUser
};
