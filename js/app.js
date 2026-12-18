fetch("https://dummyjson.com/users?limit=100")
    .then(response => response.json())
    .then(data => {

        const users = data.users;

        // 1. Total Users
        const totalUsers = users.length;

        // 2. Countries
        let countries = [];

        for (const user of users) {
            if (!countries.includes(user.address.country)) {
                countries.push(user.address.country);
            }
        }

        const totalCountries = countries.length;

        // 3. Male Users
        let maleUsers = 0;

        for (const user of users) {
            if (user.gender === "male") {
                maleUsers++;
            }
        }
        totalUsersBox.textContent = totalUsers;
        maleUsersBox.textContent = maleUsers;
        totalCountriesBox.textContent = totalCountries;
        console.log("Total Users:", totalUsers);
        console.log("Total Countries:", totalCountries);
        console.log("Male Users:", maleUsers);


    });
const totalUsersBox = document.getElementById("countUser");

const maleUsersBox = document.getElementById("countMaleUser");

const totalCountriesBox = document.getElementById("countCountries");
