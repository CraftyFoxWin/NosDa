// ---------------- ACCOUNT SYSTEM ----------------

let account = null;

function saveAccount(){
  localStorage.setItem("nosda_account", JSON.stringify(account));
}

function loadAccount(){
  const stored = localStorage.getItem("nosda_account");
  if(stored){
    account = JSON.parse(stored);
    return true;
  }
  return false;
}

function showSetup(){
  document.getElementById("setupScreen").classList.remove("hidden");
}

function hideSetup(){
  document.getElementById("setupScreen").classList.add("hidden");
}

function initialiseAccountUI(){
  document.getElementById("bedNameInput").value = account.clientName;
  document.getElementById("profileImage").src =
    account.profileImage || "https://via.placeholder.com/150x200";
  renderLogs();
}

document.getElementById("createAccountBtn").addEventListener("click", ()=>{
  const username = document.getElementById("setupUsername").value.trim();
  const clientName = document.getElementById("setupClientName").value.trim();
  const image = document.getElementById("setupImage").value.trim();

  if(!username || !clientName){
    alert("Please complete all required fields.");
    return;
  }

  account = {
    username,
    clientName,
    profileImage:image,
    logs:[]
  };

  saveAccount();
  initialiseAccountUI();
  hideSetup();
});

document.getElementById("logoutBtn").addEventListener("click", ()=>{
  localStorage.removeItem("nosda_account");
  account = null;
  showSetup();
});

// ---------------- BED STATUS SIMULATION ----------------

const bedBox = document.getElementById("bedBox");
const bedStatus = document.getElementById("bedStatus");
const lastUpdated = document.getElementById("lastUpdated");

function updateSystem(weight){
  let state = "Empty";

  if(weight > 10){
    state = "Occupied";
  }

  bedStatus.textContent = state;
  bedBox.classList.remove("empty","occupied");
  bedBox.classList.add(state.toLowerCase());

  const time = new Date().toLocaleTimeString();
  lastUpdated.textContent = "Last updated: " + time;

  if(account){
    account.logs.push(state + " - " + time);
    saveAccount();
    renderLogs();
  }
}

function generateFakeData(){
  const weight = Math.random()*80;
  updateSystem(weight);
}

setInterval(generateFakeData, 3000);

// ---------------- LOG DISPLAY ----------------

function renderLogs(){
  const logList = document.getElementById("logList");
  logList.innerHTML = "";

  if(!account) return;

  account.logs.slice().reverse().forEach(log=>{
    const li = document.createElement("li");
    li.textContent = log;
    logList.appendChild(li);
  });
}

// ---------------- NAVIGATION ----------------

document.querySelectorAll("button[data-target]").forEach(btn=>{
  btn.addEventListener("click",()=>{
    const target = btn.getAttribute("data-target");

    document.getElementById("mainPage").classList.add("hidden");
    document.querySelectorAll("main section").forEach(s=>s.classList.add("hidden"));

    if(target==="mainPage"){
      document.getElementById("mainPage").classList.remove("hidden");
    } else {
      document.getElementById(target).classList.remove("hidden");
    }
  });
});

// ---------------- INIT ----------------

if(loadAccount()){
  initialiseAccountUI();
}else{
  showSetup();
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js")
      .then(() => console.log("Service Worker Registered"));
  });
}