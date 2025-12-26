import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

const ADMIN_PASSWORD = "admin123";

const adminWall = document.getElementById("adminWall");
const banSection = document.getElementById("banSection");
const banList = document.getElementById("banList");

window.login = () => {
  if (document.getElementById("adminPass").value === ADMIN_PASSWORD) {
    banSection.style.display = "block";
    loadConfessions();
    loadBans();
  } else {
    alert("Wrong password");
  }
};

function loadConfessions() {
  onSnapshot(collection(db, "confessions"), snap => {
    adminWall.innerHTML = "";
    snap.forEach(d => {
      adminWall.innerHTML += `
        <div class="card">
          <p>${d.data().text}</p>
          <button onclick="deleteConf('${d.id}')">Delete</button>
        </div>`;
    });
  });
}

window.deleteConf = async (id) => {
  await deleteDoc(doc(db, "confessions", id));
};

function loadBans() {
  onSnapshot(collection(db, "bannedWords"), snap => {
    banList.innerHTML = "";
    snap.forEach(d => {
      banList.innerHTML += `<li>${d.data().word}</li>`;
    });
  });
}

window.addBan = async () => {
  const word = document.getElementById("banWord").value.trim();
  if (!word) return;
  await addDoc(collection(db, "bannedWords"), { word });
};
