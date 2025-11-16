// let srcs = [
//   "html",
//   "css",
//   "js",
//   "json",
//   "xml",
//   "png",
//   "jpg",
//   "jpeg",
//   "gif",
//   "svg",
//   "webp",
//   "mp4",
//   "mp3",
//   "wav",
//   "flac",
//   "aac",
//   "ogg",
//   "pdf",
//   "doc",
//   "docx",
//   "xls",
//   "xlsx",
//   "ppt",
//   "pptx",
//   "txt",
//   "md",
//   "csv",
//   "zip",
//   "rar",
//   "7z",
//   "tar",
//   "gz",
// ];
// srcs.splice(1, 30, "react", "vue", "angular");
// console.log(srcs);

// let nums = [10, 40, 5, 20];

// for (let i = 0; i <= nums.length; i++) {
//   console.log(`index = ${i} item in arr ${nums[i]}`);
//   if (i === 3) {
//     break;
//   }
// }
let div = document.getElementById("div");
const users = [];

// Add
function promptAdd() {
  const user = {
    id: prompt("Enter id:"),
    userName: prompt("Enter userName:"),
    balans: Number(prompt("Enter balance score:")),
  };

  users.push(user);
  renderUsers();
}

// Edit
function promptEdit() {
  const id = prompt("Enter id to edit:");
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) {
    alert("User not found");
    return;
  }
  const currentUser = users[index];
  const newUserName = prompt("Enter new userName:", currentUser.userName);
  const newBalance = Number(
    prompt("Enter new balance score:", currentUser.balans)
  );
  currentUser.userName = newUserName;
  currentUser.balans = newBalance;
  renderUsers();
}

// Delete
function promptDelete() {
  const id = prompt("Enter id to delete:");
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) {
    alert("User not found");
    return;
  }
  users.splice(index, 1);

  alert("User deleted successfully");
  renderUsers();
}

function renderUsers() {
  for (let i = 0; i < users.length; i++) {
    div.innerHTML += `
      <p>id: ${users[i].id}</p>
      <p>userName: ${users[i].userName}</p>
      <p>balance: ${users[i].balans}</p>
      <hr>
    `;
  }
}

renderUsers();
