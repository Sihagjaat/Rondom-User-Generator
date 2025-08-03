document.getElementById('getUser').addEventListener('click', getRandomUser);

function getRandomUser() {
    const userCard = document.getElementById('userCard');
    userCard.innerHTML = "<em>Loading...</em>";
    fetch('https://randomuser.me/api/')
        .then(res => res.json())
        .then(data => showUser(data.results[0]))
        .catch(() => {
            userCard.innerHTML = "<em>Failed to fetch user.</em>";
        });
}

function showUser(user) {
    document.getElementById('userCard').innerHTML = `
        <img src="${user.picture.large}" alt="User Picture" width="90" height="90"><br>
        <strong>${user.name.title} ${user.name.first} ${user.name.last}</strong>
        <small><b>Gender:</b> ${user.gender}</small>
        <small><b>Age:</b> ${user.dob.age}</small>
        <small><b>Date of Birth:</b> ${new Date(user.dob.date).toLocaleString()}</small>
        <small><b>Nationality:</b> ${user.nat}</small>
        <small><b>Email:</b> ${user.email}</small>
        <small><b>Username:</b> ${user.login.username}</small>
        <small><b>Phone:</b> ${user.phone}</small>
        <small><b>Cell:</b> ${user.cell}</small>
        <small>
            <b>Address:</b> ${user.location.street.number}, ${user.location.street.name},<br>
            ${user.location.city}, ${user.location.state}, ${user.location.country}, ${user.location.postcode}
        </small>
        <details>
            <summary><b>ID Details</b></summary>
            <div><b>ID Type:</b> ${user.id.name || "-"}</div>
            <div><b>ID Value:</b> ${user.id.value || "-"}</div>
        </details>
        <details>
            <summary><b>Registration Info</b></summary>
            <div><b>Registered Date:</b> ${new Date(user.registered.date).toLocaleString()}</div>
            <div><b>Registered Since:</b> ${user.registered.age} years</div>
        </details>
        <details>
            <summary><b>Login Details</b></summary>
            <div><b>UUID:</b> ${user.login.uuid}</div>
            <div><b>Password:</b> ${user.login.password}</div>
            <div><b>Salt:</b> ${user.login.salt}</div>
            <div><b>MD5:</b> ${user.login.md5}</div>
            <div><b>SHA1:</b> ${user.login.sha1}</div>
            <div><b>SHA256:</b> ${user.login.sha256}</div>
        </details>
        <details>
            <summary><b>Location Details</b></summary>
            <div><b>Latitude:</b> ${user.location.coordinates.latitude}</div>
            <div><b>Longitude:</b> ${user.location.coordinates.longitude}</div>
            <div><b>Timezone:</b> ${user.location.timezone.offset} (${user.location.timezone.description})</div>
        </details>
    `;
}
