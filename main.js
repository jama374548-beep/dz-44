const users = [
    {
        name: "Jamshid",
        birth_day: "2008-08-18",
        email: "jamshid@gmail.com",
        phone: "+996700111111"
    },
    {
        name: "Aizat",
        birth_day: "2005-02-10",
        email: "aizat@gmail.com",
        phone: "+996700222222"
    },
    {
        name: "Bek",
        birth_day: "2003-12-05",
        email: "bek@gmail.com",
        phone: "+996700333333"
    },
    {
        name: "Ali",
        birth_day: "2000-04-20",
        email: "ali@gmail.com",
        phone: "+996700444444"
    },
    {
        name: "Amina",
        birth_day: "2007-09-15",
        email: "amina@gmail.com",
        phone: "+996700555555"
    }
];

const getAge = (birth_day) => {
    const today = new Date();
    const birthDate = new Date(birth_day);

    let age = today.getFullYear() - birthDate.getFullYear();

    const month = today.getMonth() - birthDate.getMonth();

    if (
        month < 0 ||
        (month === 0 && today.getDate() < birthDate.getDate())
    ) {
        age--;
    }

    return age;
};

const usersContainer = document.getElementById("users");

users.forEach(user => {
    usersContainer.innerHTML += `
        <div class="user-card">
            <h2 class="user-name">${user.name}</h2>
            <p class="user-age"><strong>Возраст:</strong> ${getAge(user.birth_day)}</p>
            <p class="user-email"><strong>Email:</strong> ${user.email}</p>
            <p class="user-phone"><strong>Телефон:</strong> ${user.phone}</p>
        </div>
    `;
});