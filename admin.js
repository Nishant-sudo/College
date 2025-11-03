// Auth & Role Check
auth.onAuthStateChanged(user => {
  if(user){
    document.getElementById("userEmail").innerText = user.email;
    db.collection("users").doc(user.uid).get().then(doc => {
      let role = doc.data().role;
      if(role !== "admin"){
        alert("Access denied!"); 
        window.location.href = "dashboard.html"; 
      }
    });
  }
});

// Logout
function logout(){ auth.signOut().then(()=>window.location.href="index.html"); }

// Tabs
function showTab(tabId){
  document.querySelectorAll(".tab-content").forEach(div=>div.style.display="none");
  document.getElementById(tabId).style.display="block";
}

// Schedule
function addSchedule(){
  let sub=document.getElementById("subject").value;
  let time=document.getElementById("time").value;
  db.collection("schedule").add({subject:sub,time:time});
}
db.collection("schedule").onSnapshot(snapshot=>{
  let list=document.getElementById("scheduleList"); list.innerHTML="";
  snapshot.forEach(doc=>{ let d=doc.data(); list.innerHTML+=`<li>${d.subject} - ${d.time}</li>`; });
});

// Notes
function uploadFile(){
  let file=document.getElementById("fileInput").files[0];
  if(file){ storage.ref("notes/"+file.name).put(file).then(()=>alert("Uploaded!")); }
}
storage.ref("notes/").listAll().then(res=>{
  let list=document.getElementById("notesList");
  res.items.forEach(item=>{
    item.getDownloadURL().then(url=>{
      list.innerHTML+=`<li><a href="${url}" target="_blank">${item.name}</a></li>`;
    });
  });
});

// Fees
function addFee(){
  let student=document.getElementById("student").value;
  let amount=document.getElementById("amount").value;
  db.collection("fees").add({student:student,amount:amount});
}
db.collection("fees").onSnapshot(snapshot=>{
  let list=document.getElementById("feesList"); list.innerHTML="";
  snapshot.forEach(doc=>{ let d=doc.data(); list.innerHTML+=`<li>${d.student} → ₹${d.amount}</li>`; });
});
