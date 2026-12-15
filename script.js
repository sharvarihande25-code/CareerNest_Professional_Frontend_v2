const defaultJobs = [
  {id:1,title:"Python Developer",company:"TechNova Solutions",location:"Mumbai",type:"Full-Time",experience:"1-2 Years",salary:"₹4 – 7 LPA",min:4,skills:["Python","SQL","Problem Solving"],category:"Information Technology",description:"Develop and maintain software applications using Python.",logo:"TN"},
  {id:2,title:"Financial Analyst",company:"DataSphere Analytics",location:"Pune",type:"Full-Time",experience:"1-3 Years",salary:"₹4.5 – 7.5 LPA",min:4.5,skills:["Financial Analysis","Accounting","Excel"],category:"Finance",description:"Analyze financial data and prepare business reports.",logo:"DS"},
  {id:3,title:"Web Developer",company:"WebCraft Studios",location:"Bengaluru",type:"Full-Time",experience:"1-2 Years",salary:"₹3.5 – 6 LPA",min:3.5,skills:["HTML","CSS","JavaScript","SQL"],category:"Information Technology",description:"Design and develop responsive websites and web applications.",logo:"WC"},
  {id:4,title:"Junior Accountant",company:"FinEdge Technologies",location:"Hyderabad",type:"Part-Time",experience:"0-2 Years",salary:"₹2.5 – 4.5 LPA",min:2.5,skills:["Accounting","Financial Analysis"],category:"Finance",description:"Maintain financial records and assist with accounting operations.",logo:"FE"},
  {id:5,title:"Digital Marketing Executive",company:"CreativePixel Agency",location:"Delhi",type:"Full-Time",experience:"1-2 Years",salary:"₹3 – 5.5 LPA",min:3,skills:["Digital Marketing","SEO","Communication"],category:"Marketing",description:"Manage digital marketing campaigns and improve online visibility.",logo:"CP"}
];

const companies = [
  {name:"TechNova Solutions",industry:"Information Technology",location:"Mumbai",size:"201–500 employees",description:"Software development and IT consulting company.",logo:"TN",rating:"4.5"},
  {name:"DataSphere Analytics",industry:"Data Analytics",location:"Pune",size:"51–200 employees",description:"Specialists in data analytics and business intelligence.",logo:"DS",rating:"4.5"},
  {name:"WebCraft Studios",industry:"Web Development",location:"Bengaluru",size:"51–200 employees",description:"Web design and application development company.",logo:"WC",rating:"4.0"},
  {name:"FinEdge Technologies",industry:"Finance Technology",location:"Hyderabad",size:"201–500 employees",description:"Financial technology and software solutions provider.",logo:"FE",rating:"3.5"},
  {name:"CreativePixel Agency",industry:"Digital Marketing",location:"Delhi",size:"11–50 employees",description:"Digital marketing and creative design agency.",logo:"CP",rating:"4.0"}
];

const defaultApps = [
  {title:"Python Developer",company:"TechNova Solutions",status:"Pending"},
  {title:"Web Developer",company:"WebCraft Studios",status:"Shortlisted"},
  {title:"Financial Analyst",company:"DataSphere Analytics",status:"Pending"},
  {title:"Web Developer",company:"WebCraft Studios",status:"Rejected"},
  {title:"Digital Marketing Executive",company:"CreativePixel Agency",status:"Shortlisted"}
];

let customJobs = JSON.parse(localStorage.getItem("cn_custom_jobs") || "[]");
let jobs = [...customJobs, ...defaultJobs];
let saved = new Set(JSON.parse(localStorage.getItem("cn_saved") || "[1,3]"));
let applications = JSON.parse(localStorage.getItem("cn_apps") || JSON.stringify(defaultApps));
let resumeInfo = JSON.parse(localStorage.getItem("cn_resume") || '{"name":"Rahul Python Developer Resume","meta":"PDF · 250 KB · Primary resume","uploaded":false}');
let activeView = "home";
const $ = id => document.getElementById(id);

function toast(message) {
  const t = $("toast");
  t.textContent = message;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2300);
}

function updateBadges() {
  $("savedCount").textContent = saved.size;
  $("navBadge").textContent = saved.size;
  $("appCount").textContent = applications.length;
  const pct = resumeInfo.uploaded ? "100%" : "80%";
  $("progressPct").textContent = pct;
  $("progressFill").style.width = pct;
}

function showView(view) {
  activeView = view;
  document.querySelectorAll(".view").forEach(v => v.classList.add("hidden"));
  $(view + "View").classList.remove("hidden");
  document.querySelectorAll(".main-nav a").forEach(a => a.classList.toggle("active", a.dataset.view === view));
  document.querySelector(".main-nav").classList.remove("open");
  window.scrollTo({top: 0, behavior: "smooth"});
  if (view === "jobs") renderJobs();
  if (view === "companies") renderCompanies();
  if (view === "dashboard") renderDashboard("overview");
}

document.querySelectorAll("[data-view]").forEach(a => a.addEventListener("click", e => {
  e.preventDefault();
  showView(a.dataset.view);
}));
$("menuBtn").onclick = () => document.querySelector(".main-nav").classList.toggle("open");

function card(job) {
  return `<article class="job-card"><div class="job-card-top"><div class="company-logo">${job.logo}</div><button class="save-btn ${saved.has(job.id) ? "saved" : ""}" data-save="${job.id}" title="Save job">${saved.has(job.id) ? "♥" : "♡"}</button></div><h3>${job.title}</h3><div class="job-company">${job.company}</div><div class="job-meta"><span>⌖ ${job.location}</span><span>◷ ${job.experience}</span><span>▣ ${job.type}</span></div><div class="job-tags">${job.skills.slice(0, 3).map(s => `<span>${s}</span>`).join("")}</div><div class="job-bottom"><span class="salary">${job.salary}</span><button data-apply="${job.id}">View details →</button></div></article>`;
}

function openJobDetails(id) {
  const j = jobs.find(x => x.id === id);
  if (!j) return;
  $("jobModalContent").innerHTML = `
    <img src="job-banner.png" alt="${j.title} workspace" class="detail-banner" />
    <div class="eyebrow">JOB DETAILS</div>
    <div class="detail-company"><div class="company-logo">${j.logo}</div><div><h2>${j.title}</h2><p>${j.company} · ${j.location}</p></div></div>
    <div class="detail-pills"><span>${j.type}</span><span>${j.experience}</span><span>${j.salary}</span></div>
    <h3>About the role</h3>
    <p class="detail-copy">${j.description} You will collaborate with the team, contribute to ongoing projects and help deliver high-quality outcomes.</p>
    <h3>Key skills</h3>
    <div class="job-tags">${j.skills.map(x => `<span>${x}</span>`).join("")}</div>
    <h3>What you will do</h3>
    <ul class="detail-list"><li>Work with the team to plan and deliver assigned tasks.</li><li>Build, review and improve solutions based on project requirements.</li><li>Communicate progress and contribute to team discussions.</li></ul>
    <button class="btn btn-primary full" id="applyForJob">Apply for this job</button>
    <p class="modal-note">Applications are saved to your Dashboard in this browser.</p>`;
  $("jobModal").classList.remove("hidden");
  $("applyForJob").onclick = () => {
    const exists = applications.some(a => a.title === j.title && a.company === j.company);
    if (exists) {
      toast("You already applied for this role");
    } else {
      applications.unshift({title: j.title, company: j.company, status: "Pending"});
      localStorage.setItem("cn_apps", JSON.stringify(applications));
      updateBadges();
      if (activeView === "dashboard") renderDashboard("applications");
      toast("Application submitted! Check your Dashboard");
    }
    $("jobModal").classList.add("hidden");
  };
}

function bindJobButtons() {
  document.querySelectorAll("[data-save]").forEach(b => b.onclick = () => {
    let id = +b.dataset.save;
    saved.has(id) ? saved.delete(id) : saved.add(id);
    localStorage.setItem("cn_saved", JSON.stringify([...saved]));
    renderFeatured();
    if (activeView === "jobs") renderJobs();
    updateBadges();
    toast(saved.has(id) ? "Job saved to your list" : "Job removed from saved jobs");
  });
  document.querySelectorAll("[data-apply]").forEach(b => b.onclick = () => openJobDetails(+b.dataset.apply));
}

function renderFeatured() {
  $("featuredJobs").innerHTML = jobs.slice(0, 3).map(card).join("");
  bindJobButtons();
}

function renderJobs() {
  let keyword = ($("jobsKeyword").value || $("keywordInput").value || "").toLowerCase();
  let loc = ($("jobsLocation").value || $("locationInput").value || "").toLowerCase();
  let types = [...document.querySelectorAll(".typeFilter:checked")].map(x => x.value);
  let locations = [...document.querySelectorAll(".locationFilter:checked")].map(x => x.value);
  let filtered = jobs.filter(j =>
    (!keyword || (j.title + " " + j.company + " " + j.skills.join(" ") + " " + j.category).toLowerCase().includes(keyword)) &&
    (!loc || j.location.toLowerCase().includes(loc)) &&
    (!types.length || types.includes(j.type)) &&
    (!locations.length || locations.includes(j.location)) &&
    (!$("experienceFilter").value || j.experience === $("experienceFilter").value)
  );
  let sort = $("sortJobs").value;
  if (sort === "salary") filtered.sort((a, b) => b.min - a.min);
  if (sort === "title") filtered.sort((a, b) => a.title.localeCompare(b.title));
  $("resultCount").textContent = `Showing ${filtered.length} of ${jobs.length} jobs`;
  $("allJobs").innerHTML = filtered.length ? filtered.map(j => `<article class="job-row"><div><h3>${j.title}</h3><div class="job-company">${j.company}</div><div class="job-meta"><span>⌖ ${j.location}</span><span>◷ ${j.experience}</span><span>▣ ${j.type}</span><span>₹ ${j.salary}</span></div><p class="muted">${j.description}</p><div class="job-tags">${j.skills.map(s => `<span>${s}</span>`).join("")}</div></div><div class="job-bottom"><button class="save-btn ${saved.has(j.id) ? "saved" : ""}" data-save="${j.id}">${saved.has(j.id) ? "♥ Saved" : "♡ Save job"}</button><button data-apply="${j.id}">View details →</button></div></article>`).join("") : `<div class="empty-state">No matching jobs found. Try changing your search or filters.</div>`;
  bindJobButtons();
}

function renderCompanies() {
  $("companyGrid").innerHTML = companies.map(c => `<article class="company-card"><div class="company-card-head"><div class="company-logo">${c.logo}</div><div><h3>${c.name}</h3><small>${c.industry}</small></div></div><p>${c.description}</p><div class="company-foot"><span>⌖ ${c.location}</span><span>★ ${c.rating} / 5</span></div></article>`).join("");
  $("companyStrip").innerHTML = companies.map(c => `<div class="company-chip"><div class="company-logo">${c.logo}</div>${c.name}</div>`).join("");
}

function renderDashboard(tab) {
  document.querySelectorAll(".dash-link").forEach(b => b.classList.toggle("active", b.dataset.dash === tab));
  const titles = {overview:["Welcome back, Rahul!","Recent applications"],applications:["My applications","Application activity"],saved:["Your saved jobs","Saved opportunities"],resumes:["My resume","Resume details"],alerts:["Your job alerts","Active job alerts"]};
  $("dashTitle").textContent = titles[tab][0];
  $("dashPanelTitle").textContent = titles[tab][1];
  let content = "";
  if (tab === "overview" || tab === "applications") {
    content = applications.map(a => `<div class="application-line"><div><b>${a.title}</b><small>${a.company}</small></div><span class="status ${a.status.toLowerCase()}">${a.status}</span></div>`).join("");
  } else if (tab === "saved") {
    content = jobs.filter(j => saved.has(j.id)).map(j => `<div class="application-line"><div><b>${j.title}</b><small>${j.company} · ${j.location}</small></div><span class="salary">${j.salary}</span></div>`).join("") || '<p class="muted">No saved jobs yet. Browse jobs and tap the heart icon.</p>';
  } else if (tab === "resumes") {
    content = `<div class="application-line"><div><b>${resumeInfo.name}</b><small>${resumeInfo.meta}</small></div><span class="status shortlisted">Visible</span></div><label class="resume-upload-btn">Upload new resume<input type="file" id="resumeInput" accept=".pdf,.doc,.docx" hidden></label>`;
  } else {
    content = '<div class="application-line"><div><b>Python Developer Job Alert</b><small>Mumbai · ₹4–7 LPA · Daily</small></div><span class="status shortlisted">Active</span></div><div class="application-line"><div><b>Web Developer Job Alert</b><small>Bengaluru · Weekly</small></div><span class="status shortlisted">Active</span></div>';
  }
  $("dashPanelBody").innerHTML = content;
  if ($("resumeInput")) {
    $("resumeInput").onchange = e => {
      const file = e.target.files[0];
      if (!file) return;
      resumeInfo = {name: file.name, meta: `${Math.round(file.size / 1024)} KB · Updated just now`, uploaded: true};
      localStorage.setItem("cn_resume", JSON.stringify(resumeInfo));
      updateBadges();
      renderDashboard("resumes");
      toast("Resume updated — profile is now 100% complete");
    };
  }
  updateBadges();
}

document.querySelectorAll(".dash-link").forEach(b => b.onclick = () => renderDashboard(b.dataset.dash));

function searchFromHome() {
  $("jobsKeyword").value = $("keywordInput").value;
  $("jobsLocation").value = $("locationInput").value;
  showView("jobs");
  renderJobs();
}

$("searchBtn").onclick = searchFromHome;
$("applySearch").onclick = renderJobs;
$("sortJobs").onchange = renderJobs;
document.querySelectorAll(".typeFilter,.locationFilter").forEach(x => x.onchange = renderJobs);
$("experienceFilter").onchange = renderJobs;
$("clearFilters").onclick = () => {
  document.querySelectorAll(".typeFilter,.locationFilter").forEach(x => x.checked = false);
  $("experienceFilter").value = "";
  $("jobsKeyword").value = "";
  $("jobsLocation").value = "";
  renderJobs();
};

document.querySelectorAll("[data-keyword]").forEach(b => b.onclick = () => {
  let key = b.dataset.keyword;
  $("keywordInput").value = key;
  $("jobsKeyword").value = key;
  showView("jobs");
  renderJobs();
});

function openModal(mode) {
  $("modalTitle").textContent = mode === "register" ? "Create your account" : "Welcome back";
  $("modalDesc").textContent = mode === "register" ? "Join CareerNest and discover opportunities." : "Sign in to continue your journey.";
  $("modalSubmit").textContent = mode === "register" ? "Create account" : "Log in";
  $("modal").classList.remove("hidden");
}

$("loginBtn").onclick = () => openModal("login");
$("registerBtn").onclick = () => openModal("register");
$("closeModal").onclick = () => $("modal").classList.add("hidden");
$("modal").onclick = e => {if (e.target === $("modal")) $("modal").classList.add("hidden");};
$("modalForm").onsubmit = e => {e.preventDefault(); $("modal").classList.add("hidden"); toast("Demo form submitted — connect Django authentication to enable accounts");};
$("closeJobModal").onclick = () => $("jobModal").classList.add("hidden");
$("jobModal").onclick = e => {if (e.target === $("jobModal")) $("jobModal").classList.add("hidden");};

// Recruiter Post-a-Job modal
function openPostModal(e) {
  if (e) e.preventDefault();
  $("postJobModal").classList.remove("hidden");
}
$("recruiterBtn").onclick = openPostModal;
if ($("footerPostJob")) $("footerPostJob").onclick = openPostModal;
$("closePostModal").onclick = () => $("postJobModal").classList.add("hidden");
$("postJobModal").onclick = e => {if (e.target === $("postJobModal")) $("postJobModal").classList.add("hidden");};
$("postJobForm").onsubmit = e => {
  e.preventDefault();
  const title = $("pjTitle").value.trim();
  const company = $("pjCompany").value.trim();
  const newJob = {
    id: Date.now(),
    title,
    company,
    location: $("pjLocation").value.trim(),
    type: $("pjType").value,
    experience: $("pjExp").value,
    salary: $("pjSalary").value.trim(),
    min: 5,
    skills: $("pjSkills").value.split(",").map(s => s.trim()).filter(Boolean),
    category: "Information Technology",
    description: `${title} opening at ${company}.`,
    logo: company.slice(0, 2).toUpperCase()
  };
  customJobs.unshift(newJob);
  localStorage.setItem("cn_custom_jobs", JSON.stringify(customJobs));
  jobs = [...customJobs, ...defaultJobs];
  $("postJobForm").reset();
  $("postJobModal").classList.add("hidden");
  renderFeatured();
  showView("jobs");
  toast("New job published to CareerNest!");
};

renderFeatured();
renderCompanies();
renderDashboard("overview");
updateBadges();