import {
  collection,
  addDoc,
  onSnapshot,
  Timestamp,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

const wall = document.getElementById("wall");
const input = document.getElementById("confessionInput");

async function hasBannedWord(text) {
  const snap = await getDocs(collection(db, "bannedWords"));
  return snap.docs.some(d =>
    text.toLowerCase().includes(d.data().word.toLowerCase())
  );
}

window.postConfession = async () => {
  const text = input.value.trim();
  if (!text) return;

  if (await hasBannedWord(text)) {
    alert("🚫 This confession contains banned content.");
    return;
  }

  await addDoc(collection(db, "confessions"), {
    text,
    createdAt: Timestamp.now()
  });

  input.value = "";
};

onSnapshot(collection(db, "confessions"), snap => {
  wall.innerHTML = "";
  snap.forEach(d => {
    wall.innerHTML += `<div class="card"><p>${d.data().text}</p></div>`;
  });
});
