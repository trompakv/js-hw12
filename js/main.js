const user = {
    name: "Vasyl",
    hobby: "programming",
    premium: true,
};

user.mood = "happy";
user.hobby = "skydiving";
user.premium = false;

const userKeys = Object.keys(user);

for (const userKey of userKeys) {
    console.log(`${userKey}: ${user[userKey]}`);
}

console.log("\n--------------------------------\n");

const countProps = (obj) => {
    const keys = Object.keys(obj);
    return keys.length;
};

console.log(countProps({ x: 1, y: 5, z: 3 }));

console.log("\n--------------------------------\n");

const employees = {
    misha: 10,
    petro: 4,
    vasyl: 15,
};

const findBestEmployee = (employees) => {
    const keys = Object.keys(employees);

    let best = keys[0];

    for (const key of keys) {
        if (employees[key] > employees[best]) {
            best = key;
        }
    }

    return best;
};

console.log(findBestEmployee(employees));

console.log("\n--------------------------------\n");

const sallaries = {
    vasyl: 82000,
    misha: 41000,
    petro: 20000,
};

const countTotalSallary = (sallaries) => {
    const values = Object.values(sallaries);

    let total = 0;

    for (const value of values) {
        total += value;
    }

    return total;
};

console.log(countTotalSallary(sallaries));

console.log("\n--------------------------------\n");

const users = [
    {
        name: "vasyl",
        school: {
            math: 12,
            physic: 12,
            literatura: 2,
        },
        age: 15,
    },
    { name: "misha", email: "example@mail.com", password: "123456qwe" },
    { name: "petro", sallary: 20000, age: 23 },
];

const getAllPropValues = (arr, prop) => {
    for (const object of arr) {
        const keys = Object.keys(object);

        if (keys.includes(prop)) {
            console.log(object[prop]);
        }
    }
};

getAllPropValues(users, "name");
getAllPropValues(users, "age");

console.log("\n--------------------------------\n");

const products = [
    { name: "bread", price: 24, count: 2 },
    { name: "meat", price: 118, count: 1 },
    { name: "fish", price: 82, count: 2 },
    { name: "sausages", price: 95, count: 1 },
    { name: "apple", price: 10, count: 3 },
];

const calculateTotalPrice = (allProducts, productName) => {
    let total = 0;

    for (const product of allProducts) {
        if (product.name === productName) {
            total += product.price * product.count;
        }
    }

    return total;
};

console.log(calculateTotalPrice(products, "bread"));
console.log(calculateTotalPrice(products, "meat"));
console.log(calculateTotalPrice(products, "fish"));
console.log(calculateTotalPrice(products, "sausages"));
console.log(calculateTotalPrice(products, "apple"));

console.log("\n--------------------------------\n");

const account = {
    balance: 0,
    transactions: [],

    deposit(amount) {
        this.balance += amount;
        this.transactions.push({ type: "deposit", amount });
        console.log(`Баланс поповнено на: ${amount}`);
    },

    withdraw(amount) {
        if (amount > this.balance) {
            console.log("Недостатньо коштів");
            return;
        }
        this.balance -= amount;
        this.transactions.push({ type: "withdraw", amount });
        console.log(`З баланса знято: ${amount}`);
    },

    getBalance() {
        return this.balance;
    },

    getTransactionTotal(type) {
        let total = 0;
        for (let t of this.transactions) {
            if (t.type === type) {
                total += t.amount;
            }
        }
        return total;
    },
};

account.deposit(100);
account.deposit(50);
account.deposit(10);
account.withdraw(120);
account.withdraw(5);

console.log(`Баланс: ${account.getBalance()}`);
console.log(
    `Всього поповнили на: ${account.getTransactionTotal("deposit")} грн`
);
console.log(`Всього зняли: ${account.getTransactionTotal("withdraw")} грн`);
console.log("Історія:");
console.table(account.transactions);
