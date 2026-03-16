let accounts = [
  { accountNumber: 101, owner: "Ahmad", balance: 500 },
  { accountNumber: 102, owner: "Sara", balance: 1200 },
  { accountNumber: 103, owner: "Omar", balance: 300 }
];

function printAccounts() {
  console.log(" Accounts List ");

  for (let i = 0; i < accounts.length; i++) {
    console.log(
      "Account Number: " + accounts[i].accountNumber +
      ", Owner: " + accounts[i].owner +
      ", Balance: " + accounts[i].balance
    );
  }
}

function findAccount(accountNumber) {
  for (let i = 0; i < accounts.length; i++) {
    if (accounts[i].accountNumber === accountNumber) {
      return accounts[i];
    }
  }

  return null;
}

function deposit(accountNumber, amount) {
  let account = findAccount(accountNumber);

  if (account !== null) {
    account.balance += amount;
    console.log(amount + " deposited to " + account.owner);
  } else {
    console.log("Account not found");
  }
}

function withdraw(accountNumber, amount) {
  let account = findAccount(accountNumber);

  if (account !== null) {
    if (amount <= account.balance) {
      account.balance -= amount;
      console.log(amount + " withdrawn from " + account.owner);
    } else {
      console.log("Insufficient balance");
    }
  } else {
    console.log("Account not found");
  }
}

function printRichAccounts() {
  console.log("----- Accounts with balance greater than 500 -----");

  for (let i = 0; i < accounts.length; i++) {
    if (accounts[i].balance > 500) {
      console.log(accounts[i].owner + " has a high balance");
    }
  }
}

function getTotalBalance() {
  let total = 0;

  for (let i = 0; i < accounts.length; i++) {
    total += accounts[i].balance;
  }

  return total;
}

function countAccountsRecursive(index) {
  if (index === accounts.length) {
    return 0;
  }

  return 1 + countAccountsRecursive(index + 1);
}

printAccounts();

console.log(" ");

deposit(101, 200);
withdraw(102, 300);
withdraw(103, 500);

console.log(" ");

printAccounts();

console.log(" ");

printRichAccounts();
console.log("Total Balance in Bank: " + getTotalBalance());
console.log("Total number of accounts using recursion: " + countAccountsRecursive(0));