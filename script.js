const students = [
  { name:"Aabishek Shrestha", roll:1, mentality:"....", gpa:0.0, dob:"0000-00-00", image:"" },
  { name:"Aaryan Shrestha", roll:2, mentality:"...", gpa:0.0, dob:"0000-00-00", image:"" },
  { name:"Aliza Dhakal", roll:3, mentality:"...", gpa:0.0, dob:"0000-00-00", image:"" },
  { name:"Amrita Pariyar", roll:4, mentality:"...", gpa:0.0, dob:"0000-00-00", image:"" },
  { name:"Aayush Tamang", roll:5, mentality:"...", gpa:0.0, dob:"0000-00-00", image:"" },
  { name:"Aayush Katwal", roll:6, mentality:"...", gpa:0.0, dob:"0000-00-00", image:"" },
  { name:"Bikesh Shrestha", roll:7, mentality:"...", gpa:0.0, dob:"0000-00-00", image:"" },
  { name:"Bimila Bhandari", roll:8, mentality:"...", gpa:0.0, dob:"0000-00-00", image:""    },
  { name:"Chitrakala Subedi", roll:9, mentality:"...", gpa:0.0, dob:"0000-00-00", image:"" },
  { name:"Damarkumari Shrestha", roll:10, mentality:"...", gpa:0.0, dob:"0000-00-00", image:"" },
  { name:"David Tajpuriya", roll:11, mentality:"...", gpa:0.0, dob:"0000-00-00", image:"" },
{ name:"Denisha Adhikari", roll:12, mentality:"...", gpa:0.0, dob:"0000-00-00", image:"" },
{ name:"Dibya Tamang", roll:13, mentality:"...", gpa:0.0, dob:"0000-00-00", image:"" },
{ name:"Deepa Adhikari", roll:14, mentality:"...", gpa:0.0, dob:"0000-00-00", image:"" },
{ name:"Dipjalsingh Basnet ", roll:15, mentality:"...", gpa:0.0, dob:"0000-00-00", image:"" },
{ name:"Diyasha Ghimire", roll:16, mentality:"...", gpa:0.0, dob:"0000-00-00", image:"" },
{ name:"Hina Kheral", roll:17, mentality:"...", gpa:0.0, dob:"0000-00-00", image:"" },
{ name:"Jenisha Adhikari", roll:18, mentality:"...", gpa:0.0, dob:"0000-00-00", image:"" },
{ name:"Jenisha Karki", roll:19, mentality:"...", gpa:0.0, dob:"0000-00-00", image:"" },
{ name:"Kritika Phuyal", roll:20, mentality:"...", gpa:0.0, dob:"0000-00-00", image:"" },
{ name:"Kripa Niroula", roll:21, mentality:"...", gpa:0.0, dob:"0000-00-00", image:"" },
{ name:"Karuna Bhandari", roll:22, mentality:"...", gpa:0.0, dob:"0000-00-00", image:"" },
{ name:"Manjil Pariyar", roll:23, mentality:"...", gpa:0.0, dob:"0000-00-00", image:"" },
{ name:"Manab Sangraula", roll:24, mentality:"...", gpa:0.0, dob:"0000-00-00", image:""},
{ name:"Neharika Dahal", roll:25, mentality:"...", gpa:0.0, dob:"0000-00-00", image:"" },
{ name:"Pratistha Mishra", roll:26, mentality:"...", gpa:0.0, dob:"0000-00-00", image:"" },
{ name:"Pabitra Gautam ", roll:27, mentality:"...", gpa:0.0, dob:"0000-00-00", image:"" },
{ name:"Pharindra Ghimire", roll:28, mentality:"...", gpa:0.0, dob:"0000-00-00", image:"" },
{ name:"Prakati Dahal", roll:29, mentality:"...", gpa:0.0, dob:"0000-00-00", image:"" },
{ name:"Prayush Darji", roll:30, mentality:"...", gpa:0.0, dob:"0000-00-00", image:"" },
{ name:"Radhika Mardi", roll:31, mentality:"...", gpa:0.0, dob:"0000-00-00", image:"" },
{ name:"Rhibas Basnet", roll:32, mentality:"...", gpa:0.0, dob:"0000-00-00", image:"" },
{ name:"Ridam Khadka", roll:33, mentality:"...", gpa:0.0, dob:"0000-00-00", image:"" },
{ name:"Raj Siwal ", roll:34, mentality:"...", gpa:0.0, dob:"0000-00-00", image:"" },
{ name:"Ridima Paudel", roll:35, mentality:"...", gpa:0.0, dob:"0000-00-00", image:"" },
{ name:"Riyasha Bhandari", roll:36, mentality:"...", gpa:0.0, dob:"0000-00-00", image:"" },
{   name:"Saphal Dahal", roll:37, mentality:"...", gpa:0.0, dob:"0000-00-00", image:"" },
{ name:"Samikshya Niroula ", roll:38, mentality:"...", gpa:0.0, dob:"0000-00-00", image:"" },
{ name:"Sadikshya Bhandari", roll:39, mentality:"...", gpa:0.0, dob:"0000-00-00", image:"" },
{ name:"Sagar Rokka", roll:40, mentality:"...", gpa:0.0, dob:"0000-00-00", image:"" },
{   name:"Yuna Thapa", roll:41, mentality:"...", gpa:0.0, dob:"0000-00-00", image:"" },
{ name:"YunchhoHang Limbu", roll:42, mentality:"...", gpa:0.0, dob:"0000-00-00", image:"YunchhoHang limbu.jpeg" },
];

const teachers = [
  { name:"Mr. Kamal Thapa", behavior:"Strict but kind", image:"Kamal Thapa.jpeg" },
  { name:"Ms. Puja Pokhrel", behavior:"Encouraging", image:"Puja Pokhrel.jpeg" },
  { name:"Mr. Natera Bhandari", behavior:"Knowledgeable and approachable", image:"Netra Bhandari.jpeg" },
  { name:"Mr. Gyatri Neupane", behavior:"Creative and supportive", image:"Gyatri Neupane.jpeg"},
  { name:"Mr. Ram Neupane", behavior:"Disciplined and fair", image:"Ram Neupane.jpeg" },
  { name:"Ms. Yam Shrestha", behavior:"Patient and inspiring", image:"Yam Shrestha.jpeg" },
  { name:"Mr. PremBabu Subedi", behavior:"Knowledgeable and approachable", image:"PremBabu Subedi.jpeg" }
];

const profileGrid = document.getElementById("profileGrid");
const showStudentBtn = document.getElementById("showStudentBtn");
const showTeacherBtn = document.getElementById("showTeacherBtn");
const searchInput = document.getElementById("searchInput");
const gpaFilter = document.getElementById("gpaFilter");
const gpaValue = document.getElementById("gpaValue");
const summaryStudents = document.getElementById("summaryStudents");
const summaryTeachers = document.getElementById("summaryTeachers");
const detailsModal = document.getElementById("detailsModal");
const closeModal = document.getElementById("closeModal");
const detailsImage = document.getElementById("detailsImage");
const detailsName = document.getElementById("detailsName");
const detailsText = document.getElementById("detailsText");
const detailsType = document.getElementById("detailsType");
const coverInput = document.getElementById("coverInput");
const previewImage = document.getElementById("previewImage");
const coverBanner = document.querySelector(".cover-banner");
const ctaExplore = document.getElementById("ctaExplore");
const toggleTheme = document.getElementById("toggleTheme");

let currentMode = "students";
let darkMode = false;

function updateSummary() {
  summaryStudents.innerText = students.length;
  summaryTeachers.innerText = teachers.length;
}

function setActiveTab(mode) {
  currentMode = mode;
  showStudentBtn.classList.toggle("active", mode === "students");
  showTeacherBtn.classList.toggle("active", mode === "teachers");
  renderProfiles();
}

function getFilteredProfiles() {
  const term = searchInput.value.trim().toLowerCase();
  const minGpa = parseFloat(gpaFilter.value);
  const list = currentMode === "students" ? students : teachers;

  return list.filter(profile => {
    const baseSearch = `${profile.name} ${profile.roll ?? ""} ${profile.mentality ?? profile.behavior}`.toLowerCase();
    const textMatch = baseSearch.includes(term);
    const gpaMatch = currentMode === "students" ? profile.gpa >= minGpa : true;
    return textMatch && gpaMatch;
  });
}

function renderProfiles() {
  const data = getFilteredProfiles();
  profileGrid.innerHTML = "";
  if (!data.length) {
    profileGrid.innerHTML = `<div class='empty'>No profiles found. Try a different filter.</div>`;
    return;
  }

  data.forEach(item => {
    const card = document.createElement("article");
    card.className = "profile-card";
    const subtext = currentMode === "students" ? `Roll ${item.roll} • GPA ${item.gpa.toFixed(1)}` : item.behavior;
    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="profile-body">
        <h3>${item.name}</h3>
        <p class="tag">${currentMode === "students" ? "Student" : "Teacher"}</p>
        <p>${subtext}</p>
      </div>
    `;
    card.onclick = () => openDetails(item);
    profileGrid.appendChild(card);
  });
}

function openDetails(profile) {
  detailsImage.src = profile.image;
  detailsName.innerText = profile.name;
  detailsType.innerText = currentMode === "students" ? "Student Profile" : "Teacher Profile";

  if (currentMode === "students") {
    detailsText.innerText = `Roll: ${profile.roll}\nDOB: ${profile.dob}\nGPA: ${profile.gpa.toFixed(2)}\nMentality: ${profile.mentality}`;
  } else {
    detailsText.innerText = `Behavior: ${profile.behavior}`;
  }

  detailsModal.classList.remove("hidden");
}

function closeDetails() {
  detailsModal.classList.add("hidden");
}

showStudentBtn.addEventListener("click", () => setActiveTab("students"));
showTeacherBtn.addEventListener("click", () => setActiveTab("teachers"));
searchInput.addEventListener("input", renderProfiles);
gpaFilter.addEventListener("input", () => {
  gpaValue.innerText = parseFloat(gpaFilter.value).toFixed(1);
  renderProfiles();
});
closeModal.addEventListener("click", closeDetails);
detailsModal.addEventListener("click", e => { if (e.target === detailsModal) closeDetails(); });
function setCoverImage(dataUrl) {
  if (!dataUrl) return;
  coverBanner.style.backgroundImage = `url('${dataUrl}')`;
  coverBanner.style.backgroundSize = "cover";
  coverBanner.style.backgroundPosition = "center";
  if (previewImage) {
    previewImage.src = dataUrl;
    previewImage.style.display = "block";
  }
  localStorage.setItem("batchCoverImage", dataUrl);
}

function loadCoverImage() {
  const saved = localStorage.getItem("batchCoverImage");
  if (saved) {
    setCoverImage(saved);
  }
}

if (coverInput) {
  coverInput.addEventListener("change", (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      setCoverImage(dataUrl);
    };
    reader.readAsDataURL(file);
  });
}

loadCoverImage();
ctaExplore.addEventListener("click", () => document.getElementById("mainContent").scrollIntoView({ behavior: "smooth" }));
toggleTheme.addEventListener("click", () => {
  darkMode = !darkMode;
  document.body.classList.toggle("light-mode", !darkMode);
  toggleTheme.innerText = darkMode ? "Light Mode" : "Dark Mode";
});

updateSummary();
setActiveTab("students");
