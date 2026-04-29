// ===== ЗАДАЧА 1 =====
function groupBy(arr, key) {
  const result = {};

  for (let i = 0; i < arr.length; i++) {
    const item = arr[i];
    const groupKey = item[key];

    if (!result[groupKey]) {
      result[groupKey] = [];
    }

    result[groupKey].push(item);
  }

  return result;
}

// ===== ЗАДАЧА 2 =====
function calculateTotal(cart, discount) {
  let total = 0;

  for (let key in cart) {
    total += cart[key];
  }

  const discountAmount = total * discount / 100;
  return total - discountAmount;
}

// ===== ЗАДАЧА 3 =====
function countChars(str) {
  const result = {};

  for (let i = 0; i < str.length; i++) {
    const char = str[i];

    if (!result[char]) {
      result[char] = 1;
    } else {
      result[char]++;
    }
  }

  return result;
}

// ===== ЗАДАЧА 4 =====
const account = {
  balance: 0,

  deposit: function(amount) {
    this.balance += amount;
  },

  withdraw: function(amount) {
    if (amount > this.balance) {
      alert("Недостатньо коштів!");
      return;
    }
    this.balance -= amount;
  },

  getBalance: function() {
    return "На вашому рахунку " + this.balance + " грн";
  }
};

// ===== ДАНІ =====
const users = [
  { name: 'Anna', role: 'dev' },
  { name: 'Max', role: 'qa' },
  { name: 'Oleg', role: 'dev' },
];

const cart = { яблуко: 20, банан: 15, апельсин: 30 };

// ===== ВИВІД 1-3 =====
const res1 = groupBy(users, 'role');
const res2 = calculateTotal(cart, 10);
const res3 = countChars("hello");

document.getElementById('output').innerText =
  "Task 1:\n" + JSON.stringify(res1, null, 2) +
  "\n\nTask 2:\n" + res2 +
  "\n\nTask 3:\n" + JSON.stringify(res3, null, 2);

// ===== КНОПКИ ДЛЯ ACCOUNT =====
function depositMoney() {
  const amount = Number(document.getElementById('amount').value);
  account.deposit(amount);
  updateBalance();
}

function withdrawMoney() {
  const amount = Number(document.getElementById('amount').value);
  account.withdraw(amount);
  updateBalance();
}

function updateBalance() {
  document.getElementById('balance').innerText = account.getBalance();
}