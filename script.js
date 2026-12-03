const storyData = {
  garden: {
    title: "The quiet revolution of the campus garden",
    category: "CAMPUS LIFE · 6 MIN READ",
    byline: "Words by Maya Chen · October 18, 2025",
    image: "image-garden",
    paragraphs: [
      "At the edge of campus, past the last lecture hall and the bike racks, there is a small garden that has quietly become one of the busiest places here. On any given afternoon, someone is turning compost, trading recipes, or just sitting in the sun.",
      "It began with a few raised beds and a question: what would it look like to grow something together? Two semesters later, the garden is less a project than a meeting place. Students who might never share a classroom find themselves sharing seedlings, stories, and the occasional very large zucchini.",
      "The garden doesn’t solve everything. But it offers a gentle reminder that community is something we practice. Sometimes it starts with getting your hands in the dirt."
    ],
    comments: [["Ari", "This is my favorite quiet spot on campus. So happy it got a story."], ["Maya Chen", "Thanks for reading! Come by the garden on Thursdays."]]
  },
  mind: {
    title: "On learning to change your mind",
    category: "PERSPECTIVES · 4 MIN READ",
    byline: "Words by Eli Thompson · October 12, 2025",
    image: "image-library",
    paragraphs: [
      "The most useful thing I learned this year wasn’t a fact I could put on a flashcard. It was how to sit with an idea long enough to understand it, even when I wasn’t sure I agreed.",
      "We talk about changing your mind like it’s a loss. But in a classroom full of people with different histories, the ability to reconsider is a kind of generosity. You let someone else’s experience make a little room in your thinking.",
      "Maybe intellectual growth isn’t about having better answers. Maybe it’s about asking better questions, and being brave enough to let the answers surprise you."
    ],
    comments: [["Lee", "A lovely reminder for all of us."]]
  },
  radio: {
    title: "A love letter to the campus radio station",
    category: "ARTS & CULTURE · 5 MIN READ",
    byline: "Words by Sam Rivera · October 06, 2025",
    image: "image-radio",
    paragraphs: [
      "At 11:47 on a Tuesday night, someone is playing a song you have never heard before. The signal is a little fuzzy. The DJ is a little nervous. Somehow, it feels like exactly the right song.",
      "Campus radio is made of these small acts of faith: someone choosing a record, someone tuning in from a dorm room, someone calling to request the song their mom used to play in the car.",
      "It is not the slickest thing on campus, and that is precisely the point. It is a place for voices to be heard before they know where else to go."
    ],
    comments: [["Dev", "Tune in every Wednesday!"]]
  },
  walk: {
    title: "Notes from the long way home",
    category: "FIELD NOTES · 3 MIN READ",
    byline: "Words by Noor Patel · September 29, 2025",
    image: "image-walk",
    paragraphs: [
      "The long way home takes seven minutes more and asks nothing of you but attention. There is a tree that changes color first, a window where someone keeps plants, and a patch of evening sky between two buildings.",
      "I started taking the longer route when I realized my days were beginning to blur together. Now I collect details like little proofs that I was here: a chalk drawing, a dog with a very serious face, the smell of rain on warm pavement.",
      "You don’t need to go far to find something worth noticing. Sometimes you just need to arrive a little less quickly."
    ],
    comments: []
  },
  places: {
    title: "The places we keep coming back to",
    category: "CAMPUS LIFE · 7 MIN READ",
    byline: "Words by Jordan Lee · September 22, 2025",
    image: "image-cafe",
    paragraphs: [
      "Ask five students where they go when they need to feel at home, and you will get five different maps of the same campus. A table by the library window. The bench where the wifi works. The corner of the cafe that catches the afternoon sun.",
      "These places are less about architecture than repetition. They become ours because we return to them: for a deep breath, a familiar face, or the comfort of doing absolutely nothing for a little while.",
      "We asked around and collected a few of these small landmarks. Consider this an invitation to find your own."
    ],
    comments: [["Tess", "The third floor window seat, always."]]
  },
  syllabus: {
    title: "A syllabus for being a person",
    category: "PERSPECTIVES · 5 MIN READ",
    byline: "Words by Professor A. Brooks · September 15, 2025",
    image: "image-sky",
    paragraphs: [
      "A syllabus is a promise: here is what we will explore, what we will make, and how we will know when we have learned something. But some of the most lasting lessons resist a neat list.",
      "How to disagree without turning away. How to begin again after a hard week. How to notice the person sitting beside you. We learn these things in hallways, over lunch, and in the pauses between the official parts of the day.",
      "What if we made a little more room for that kind of learning? Not instead of the work, but as part of how we do it together."
    ],
    comments: [["Professor Brooks", "Grateful to be part of this conversation."]]
  }
};

const SAMPLE_SUBMISSIONS = [
  {
    id: "sample-campus-garden",
    name: "Riley Morgan",
    email: "riley.morgan@example.edu",
    title: "Can a campus garden bring us together?",
    format: "Article / essay",
    body: "A few raised beds behind the science building have become an unexpected meeting place. I’d like to talk with the students who started the garden and explore what growing food together has taught them about community.",
    status: "Pending editorial review"
  },
  {
    id: "sample-library-hours",
    name: "Alex Kim",
    email: "alex.kim@example.edu",
    title: "The case for keeping the library open late",
    format: "Op-ed",
    body: "During exam season, the library becomes more than a place to study. It is a shared space for students who need quiet, company, or somewhere warm to work. This piece looks at what extended hours could mean for campus life.",
    status: "Pending editorial review"
  }
];

const welcome = document.querySelector("#welcome");
const rolePicker = document.querySelector("#role-picker");
const moderatorLogin = document.querySelector("#moderator-login");
const magazine = document.querySelector("#magazine");
const readerView = document.querySelector("#reader-view");
const moderatorDashboard = document.querySelector("#moderator-dashboard");
const articleOverlay = document.querySelector("#article-overlay");
const submitOverlay = document.querySelector("#submit-overlay");
const submissionForm = document.querySelector("#submission-form");
const toast = document.querySelector("#toast");
let currentRole = "";
let activeStory = "";
let toastTimer;

function getSubmissions() {
  const saved = localStorage.getItem("common-submissions");
  const submissions = saved === null ? [] : JSON.parse(saved);
  if (!Array.isArray(submissions)) throw new Error("Saved submissions are not in the expected format.");
  return submissions;
}

function seedExamples() {
  const existing = getSubmissions();
  const submissions = existing.filter((submission) => submission.id !== "sample-late-night-library");
  const knownIds = new Set(submissions.map((submission) => submission.id));
  const missing = SAMPLE_SUBMISSIONS.filter((sample) => !knownIds.has(sample.id));
  if (missing.length || submissions.length !== existing.length) {
    const now = new Date().toISOString();
    localStorage.setItem("common-submissions", JSON.stringify([
      ...submissions,
      ...missing.map((sample) => ({ ...sample, submittedAt: now }))
    ]));
  }
}

seedExamples();

function setRole(role) {
  currentRole = role;
  welcome.hidden = true;
  magazine.hidden = false;
  document.querySelector("#role-label").textContent = role === "moderator" ? "Moderator" : role === "contributor" ? "Contributor" : "Reader";
  document.querySelector("#review-nav").hidden = role !== "moderator";
  document.querySelectorAll(".contributor-action").forEach((button) => {
    button.hidden = role === "moderator";
  });
  if (role === "moderator") {
    showDashboard();
  } else {
    moderatorDashboard.hidden = true;
    readerView.hidden = false;
    renderCommunityStories();
  }
}

document.querySelectorAll(".role-option").forEach((button) => {
  button.addEventListener("click", () => {
    if (button.dataset.role === "moderator") {
      rolePicker.hidden = true;
      moderatorLogin.hidden = false;
      moderatorLogin.querySelector('[name="email"]').focus();
    } else {
      setRole(button.dataset.role);
    }
  });
});

document.querySelector("#back-to-roles").addEventListener("click", () => {
  moderatorLogin.hidden = true;
  rolePicker.hidden = false;
  document.querySelector("#login-feedback").textContent = "";
});

moderatorLogin.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(moderatorLogin);
  if (formData.get("email") !== "editor@thecommon.edu" || formData.get("password") !== "common2025") {
    document.querySelector("#login-feedback").textContent = "Those sign-in details don’t match. Please try again.";
    return;
  }
  moderatorLogin.reset();
  setRole("moderator");
});

document.querySelector("#switch-role").addEventListener("click", () => {
  closeOverlays();
  magazine.hidden = true;
  welcome.hidden = false;
  rolePicker.hidden = false;
  moderatorLogin.hidden = true;
});

function showDashboard() {
  readerView.hidden = true;
  moderatorDashboard.hidden = false;
  renderModeration();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showMagazine() {
  moderatorDashboard.hidden = true;
  readerView.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelector("#review-nav").addEventListener("click", showDashboard);
document.querySelector("#back-to-magazine").addEventListener("click", showMagazine);

function categoryFromFormat(format) {
  if (format === "Op-ed") return "Perspectives";
  if (format === "Photography" || format === "Poetry") return "Arts & culture";
  if (format === "Other") return "Field notes";
  return "Campus life";
}

function textElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.textContent = text;
  return element;
}

function renderCommunityStories() {
  const grid = document.querySelector("#stories");
  grid.querySelectorAll(".community-story").forEach((card) => card.remove());
  getSubmissions().filter((submission) => submission.status === "Published").forEach((submission) => {
    const key = `community-${submission.id}`;
    const category = categoryFromFormat(submission.format);
    const paragraphs = String(submission.body || "").split(/\n+/).map((text) => text.trim()).filter(Boolean);
    storyData[key] = {
      title: submission.title,
      category: `${category.toUpperCase()} · COMMUNITY STORY`,
      byline: `Words by ${submission.name || "Community contributor"}`,
      image: "image-community",
      paragraphs: paragraphs.length ? paragraphs : ["This community story is ready to read."],
      comments: []
    };

    const card = document.createElement("article");
    card.className = "story-card community-story";
    card.dataset.category = category;
    card.dataset.title = submission.title;
    const image = document.createElement("button");
    image.className = "story-image image-community";
    image.dataset.story = key;
    image.setAttribute("aria-label", `Read ${submission.title}`);
    image.append(textElement("span", "image-label", category.toUpperCase()), textElement("span", "image-arrow", "↗"));
    card.append(image);
    const meta = document.createElement("div");
    meta.className = "story-meta";
    meta.append(textElement("span", "", `Words by ${submission.name || "Community contributor"}`));
    meta.append(textElement("span", "", "Community story"));
    card.append(meta);
    const title = textElement("button", "story-title", submission.title);
    title.dataset.story = key;
    card.append(title);
    const excerpt = String(submission.body || "").replace(/\s+/g, " ").trim();
    card.append(textElement("p", "story-excerpt", excerpt.length > 145 ? `${excerpt.slice(0, 142)}…` : excerpt));
    const footer = document.createElement("div");
    footer.className = "story-footer";
    footer.append(textElement("span", "", "Just published"), textElement("span", "rating", "NEW"));
    card.append(footer);
    grid.append(card);
  });
  filterStories();
}

function renderReviewCard(submission, reviewed) {
  const card = document.createElement("article");
  card.className = "review-card";
  const top = document.createElement("div");
  top.className = "review-card-top";
  const statusClass = submission.status === "Published" ? "review-status-published" : submission.status === "Declined" ? "review-status-declined" : "";
  top.append(textElement("span", "review-format", submission.format || "Story"), textElement("span", `review-status ${statusClass}`, submission.status));
  card.append(top, textElement("h2", "", submission.title || "Untitled submission"));
  const submittedDate = submission.submittedAt ? new Date(submission.submittedAt).toLocaleDateString() : "Date unavailable";
  card.append(textElement("p", "review-author", `${submission.name || "Contributor"} · ${submission.email || "No email provided"} · ${submittedDate}`));
  card.append(textElement("p", "review-body", submission.body || "No draft text was included."));
  if (!reviewed) {
    const actions = document.createElement("div");
    actions.className = "review-actions";
    const approve = textElement("button", "button button-dark", "Approve & publish");
    approve.type = "button";
    approve.addEventListener("click", () => updateSubmission(submission.id, "Published"));
    const decline = textElement("button", "button button-outline", "Decline");
    decline.type = "button";
    decline.addEventListener("click", () => updateSubmission(submission.id, "Declined"));
    actions.append(approve, decline);
    card.append(actions);
  }
  return card;
}

function renderModeration() {
  const submissions = getSubmissions();
  const pending = submissions.filter((submission) => submission.status === "Pending editorial review");
  const reviewed = submissions.filter((submission) => submission.status !== "Pending editorial review");
  document.querySelector("#pending-count").textContent = String(pending.length);
  document.querySelector("#nav-pending").textContent = String(pending.length);
  document.querySelector("#review-empty").hidden = pending.length > 0;
  const pendingList = document.querySelector("#pending-list");
  const reviewedList = document.querySelector("#reviewed-list");
  pendingList.replaceChildren(...pending.map((submission) => renderReviewCard(submission, false)));
  reviewedList.replaceChildren(...reviewed.map((submission) => renderReviewCard(submission, true)));
  renderCommunityStories();
}

function updateSubmission(id, status) {
  const submissions = getSubmissions();
  const submission = submissions.find((item) => item.id === id);
  if (!submission) {
    showToast("Submission not found. Refresh the review queue.");
    return;
  }
  submission.status = status;
  localStorage.setItem("common-submissions", JSON.stringify(submissions));
  renderModeration();
  showToast(status === "Published" ? "Story approved and published." : "Submission declined.");
}

function filterStories() {
  const category = document.querySelector(".category-chip.active")?.dataset.category || "All";
  const query = document.querySelector("#story-search").value.trim().toLowerCase();
  let matches = 0;
  document.querySelectorAll(".story-card").forEach((card) => {
    const categoryMatches = category === "All" || card.dataset.category === category;
    const text = `${card.dataset.title} ${card.dataset.category} ${card.textContent}`.toLowerCase();
    const visible = categoryMatches && (!query || text.includes(query));
    card.hidden = !visible;
    if (visible) matches++;
  });
  document.querySelector("#empty-state").hidden = matches > 0;
}

document.querySelectorAll(".category-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".category-chip").forEach((item) => item.classList.toggle("active", item === chip));
    filterStories();
  });
});
document.querySelector("#story-search").addEventListener("input", filterStories);
document.querySelector("#search-focus").addEventListener("click", () => {
  document.querySelector("#story-search").scrollIntoView({ behavior: "smooth", block: "center" });
  document.querySelector("#story-search").focus({ preventScroll: true });
});

function renderComments(comments) {
  const list = document.querySelector("#comment-list");
  list.replaceChildren(...comments.map(([name, text]) => {
    const row = document.createElement("div");
    row.className = "comment-item";
    row.append(textElement("strong", "", name), textElement("span", "", text));
    return row;
  }));
  document.querySelector("#comment-count").textContent = `(${comments.length})`;
}

function openArticle(key) {
  const story = storyData[key];
  if (!story) return;
  activeStory = key;
  document.querySelector("#dialog-image").className = `dialog-image ${story.image}`;
  document.querySelector("#article-category").textContent = story.category;
  document.querySelector("#article-title").textContent = story.title;
  document.querySelector("#article-byline").textContent = story.byline;
  document.querySelector("#article-body").replaceChildren(...story.paragraphs.map((text) => textElement("p", "", text)));
  const comments = JSON.parse(localStorage.getItem(`comments-${key}`) || "null") || story.comments;
  renderComments(comments);
  document.querySelector("#rating-feedback").textContent = "";
  const savedRating = Number(localStorage.getItem(`rating-${key}`)) || 0;
  document.querySelectorAll(".star-picker button").forEach((star) => {
    star.textContent = Number(star.dataset.rating) <= savedRating ? "★" : "☆";
  });
  openOverlay(articleOverlay);
}

document.querySelector("#stories").addEventListener("click", (event) => {
  const target = event.target.closest("[data-story]");
  if (target) openArticle(target.dataset.story);
});

document.querySelectorAll(".star-picker button").forEach((star) => {
  star.addEventListener("click", () => {
    if (!activeStory) return;
    const value = Number(star.dataset.rating);
    localStorage.setItem(`rating-${activeStory}`, String(value));
    document.querySelectorAll(".star-picker button").forEach((item) => {
      item.textContent = Number(item.dataset.rating) <= value ? "★" : "☆";
    });
    document.querySelector("#rating-feedback").textContent = "Thanks for rating!";
  });
});

document.querySelector("#comment-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = document.querySelector("#comment-input");
  const text = input.value.trim();
  if (!text || !activeStory) return;
  const comments = JSON.parse(localStorage.getItem(`comments-${activeStory}`) || "null") || [...storyData[activeStory].comments];
  comments.push(["Reader", text]);
  localStorage.setItem(`comments-${activeStory}`, JSON.stringify(comments));
  renderComments(comments);
  input.value = "";
});

function openOverlay(overlay) {
  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden", "false");
  document.body.classList.add("locked");
  overlay.querySelector(".close-button").focus();
}

function closeOverlays() {
  [articleOverlay, submitOverlay].forEach((overlay) => {
    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");
  });
  document.body.classList.remove("locked");
}

document.querySelectorAll("[data-close]").forEach((button) => button.addEventListener("click", closeOverlays));
[articleOverlay, submitOverlay].forEach((overlay) => {
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) closeOverlays();
  });
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeOverlays();
});

function openSubmissionForm() {
  document.querySelector("#submission-feedback").textContent = "";
  openOverlay(submitOverlay);
}
document.querySelectorAll("#open-submit,#pitch-submit").forEach((button) => button.addEventListener("click", openSubmissionForm));

function getFormValues(form) {
  return Object.fromEntries(new FormData(form).entries());
}

function fillForm(form, values) {
  Object.entries(values).forEach(([name, value]) => {
    const field = form.elements.namedItem(name);
    if (field) field.value = value;
  });
}

const savedDraft = localStorage.getItem("common-submission-draft");
if (savedDraft) {
  try {
    fillForm(submissionForm, JSON.parse(savedDraft));
  } catch (error) {
    console.error("Could not restore the saved draft.", error);
    localStorage.removeItem("common-submission-draft");
  }
}

document.querySelector("#save-draft").addEventListener("click", () => {
  localStorage.setItem("common-submission-draft", JSON.stringify(getFormValues(submissionForm)));
  document.querySelector("#submission-feedback").textContent = "Draft saved on this device. Pick it up whenever you’re ready.";
});

submissionForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!submissionForm.reportValidity()) return;
  const submissions = getSubmissions();
  submissions.push({
    ...getFormValues(submissionForm),
    id: `submission-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
    submittedAt: new Date().toISOString(),
    status: "Pending editorial review"
  });
  localStorage.setItem("common-submissions", JSON.stringify(submissions));
  localStorage.removeItem("common-submission-draft");
  submissionForm.reset();
  document.querySelector("#submission-feedback").textContent = "Your story is with the editors for review. Thank you for contributing!";
  if (currentRole === "moderator") renderModeration();
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

document.querySelector("#mobile-menu").addEventListener("click", () => {
  const nav = document.querySelector(".main-nav");
  nav.classList.toggle("open");
  document.querySelector("#mobile-menu").setAttribute("aria-expanded", String(nav.classList.contains("open")));
});
document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => document.querySelector(".main-nav").classList.remove("open"));
});
