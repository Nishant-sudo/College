// Auth + Role check
auth.onAuthStateChanged(user => {
  if(user){
    document.getElementById("userEmail").innerText = user.email;
    db.collection("users").doc(user.uid).get().then(doc => {
      let role = doc.data().role;
      if(role !== "student"){
        alert("Access denied! Redirecting...");
        window.location.href = (role === "admin") ? "admin.html" : "dashboard.html";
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

// Display Schedule
db.collection("schedule").onSnapshot(snapshot=>{
  let list=document.getElementById("scheduleList"); list.innerHTML="";
  snapshot.forEach(doc=>{ let d=doc.data(); list.innerHTML+=`<li>${d.subject} - ${d.time}</li>`; });
});

// Display Notes
storage.ref("notes/").listAll().then(res=>{
  let list=document.getElementById("notesList");
  res.items.forEach(item=>{
    item.getDownloadURL().then(url=>{
      list.innerHTML+=`<li><a href="${url}" target="_blank">${item.name}</a></li>`;
    });
  });
});

// Display Fees
db.collection("fees").onSnapshot(snapshot=>{
  let list=document.getElementById("feesList"); list.innerHTML="";
  snapshot.forEach(doc=>{ let d=doc.data(); list.innerHTML+=`<li>${d.student} → ₹${d.amount}</li>`; });
});
