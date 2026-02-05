function fetchUserData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const userData = { id: 1, name: "John Doe", age: 25 };
            console.log("User Data Fetched:", userData);
            let result = true;
            if (result) {
                resolve(userData);
            } else {
                reject(new Error("Failed to fetch user data"));
            }
        }, 3000);
    });
}

function updateUserData(userData) {
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            userData.age +=1 ;
            console.log("Updated user data : ",userData);
            resolve(userData);
        },5000);
    })
}

fetchUserData()
    .then((userData) => {
        return updateUserData(userData);
    })
    .then((updatedData) => {
        console.log("Final User Data:", updatedData);
    })
    .catch((error) => {
        console.error("Error:", error);
    });

async function processUserData() {
    try {
        const userData = await fetchUserData();
        const updatedData = await updateUserData(userData);
        console.log("Final User Data:", updatedData);
    } catch (error) {
        console.error("Error:", error);
    }
}

processUserData();