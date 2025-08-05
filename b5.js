let phone = [];
function add(name, phoneNumber, email) {
  let contact = {
    name: name,
    phoneNumber: phoneNumber,
    email: email
  };
  phone.push(contact);
  console.log(`Da them lien he: ${name}`);
}

function display() {
  if (phone.length === 0) {
    console.log("Danh ba trong");
    return;
  }
  phone.forEach((contact) => {
    console.log(
      `Tên: ${contact.name}, SĐT: ${contact.phoneNumber}, Email: ${contact.email}`
    );
  });
}
add("Phan Thuan Thanh", "0847189799", "Phanthuanthanh270606@gmail.com");
display();
