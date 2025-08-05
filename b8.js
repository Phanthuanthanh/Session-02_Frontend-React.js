function displayUserInfo(user) {
    let name = user.name || "unknown";
    let age = user.age || "unknown";

    let city = user.location && user.location.city ? user.location.city : "unknown";
    let country = user.location && user.location.country ? user.location.country : "unknown";

    let title = user.job && user.job.title ? user.job.title : "unknown";
    let company = user.job && user.job.company ? user.job.company : "unknown";

    let email = user.contact && user.contact.email ? user.contact.email : "unknown";
    let phone = user.contact && user.contact.phone ? user.contact.phone : "unknown";

    return `${name} is ${age} years old, lives in ${city}, ${country}, works as ${title} at ${company}, and can be contacted via ${email} or ${phone}`;
}

console.log(displayUserInfo({
    name: "Anna",
    age: 30,
    location: { city: "Da Nang", country: "Vietnam" }
}));

console.log(displayUserInfo({
    name: "John",
    age: 25,
    location: { city: "Hanoi", country: "Vietnam" },
    contact: { email: "john@example.com", phone: "0123456789" },
    job: { title: "Developer", company: "Tech Corp" }
}));
