import { auth } from "./firebase.config.js";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "firebase/auth";
import { getFirestore, collection, addDoc, onSnapshot } from "firebase/firestore";
import { getStorage, ref, uploadBytes, listAll, getDownloadURL } from "firebase/storage";

const db = getFirestore();
const storage = getStorage();

// ---------- Auth ----------
export function signup() {
  const email = document.getElementById("email").value;
  const pass = document.getElementById("password").value;
  createUserWithEmailAndPassword(auth, email, pass)
    .then(() => window.location.href = "dashboard.html")
    .catch(e => alert(e.message));
}

export function login() {
  const email = document.getElementById("email").value;
  const pass = document.getElementById("password").value;
  signInWithEmailAndPassword(auth, email, pass)
    .then(() => window.location.href = "dashboard.html")
    .catch(e => alert(e.message));
}

export function logout() {
  signOut(auth).then(() => window.location.href = "index.html");
}

onAuthStateChanged(auth, user => {
  const emailEl = document.getElementById("userEmail");
  if (user && emailEl) emailEl.innerText = user.email;
});

// ---------- Tabs ----------
export function showTab(tabId) {
  document.querySelectorAll(".tab-content").forEach(div => div.style.display = "none");
  document.getElementById(tabId).style.display = "block";
}

// ---------- Schedule ----------
export async function addSchedule() {
  const subject = document.getElementById("subject").value;
  const time = document.getElementById("time").value;
  await addDoc(collection(db, "schedule"), { subject, time });
}

const scheduleList = document.getElementById("scheduleList");
if(scheduleList){
  onSnapshot(collection(db, "schedule"), snapshot => {
    scheduleList.innerHTML = "";
    snapshot.forEach(doc => {
      const d = doc.data();
      scheduleList.innerHTML += `<li>${d.subject} - ${d.time}</li>`;
    });
  });
}

// ---------- Notes ----------
export async function uploadFile() {
  const file = document.getElementById("fileInput").files[0];
  if(file){
    const fileRef = ref(storage, "notes/" + file.name);
    await uploadBytes(fileRef, file);
    alert("Uploaded!");
  }
}

const notesList = document.getElementById("notesList");
if(notesList){
  const notesRef = ref(storage, "notes/");
  listAll(notesRef).then(res => {
    res.items.forEach(itemRef => {
      getDownloadURL(itemRef).then(url => {
        notesList.innerHTML += `<li><a href="${url}" target="_blank">${itemRef.name}</a></li>`;
      });
    });
  });
}

// ---------- Fees ----------
export async function addFee() {
  const student = document.getElementById("student").value;
  const amount = document.getElementById("amount").value;
  await addDoc(collection(db, "fees"), { student, amount });
}

const feesList = document.getElementById("feesList");
if(feesList){
  onSnapshot(collection(db, "fees"), snapshot => {
    feesList.innerHTML = "";
    snapshot.forEach(doc => {
      const d = doc.data();
      feesList.innerHTML += `<li>${d.student} → ₹${d.amount}</li>`;
    });
  });
}
