class BankAccount {
  constructor(accountNumber, accountHolder, balance) {
    this.accountNumber = accountNumber;
    this.accountHolder = accountHolder;
    this.balance = balance;
  }

  deposit(amount) {
    this.balance += amount;
  }

  withdraw(amount) {
    if (amount <= this.balance) {
      this.balance -= amount;
    } else {
      console.log("Insufficient balance");
    }
  }

  display() {
    console.log("Account Number:", this.accountNumber);
    console.log("Account Holder:", this.accountHolder);
    console.log("Balance:", this.balance);
  }
}

const account = new BankAccount(101, "Soham", 5000);

account.deposit(2000);
account.withdraw(1500);
account.display();
