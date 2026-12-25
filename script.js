const rightsData = {
  equality: {
    title: "Right to Equality",
    description: "The Constitution guarantees equality before the law and equal protection of the laws. It also addresses discrimination and equality of opportunity.",
    article: "Constitutional Articles: 14–18.",
    example: "Example: Government authorities must treat people equally under the law.",
    help: "Learn more: https://legislative.gov.in/"
  },

  freedom: {
    title: "Right to Freedom",
    description: "The Constitution protects several freedoms, including speech and expression, assembly and movement, subject to constitutional restrictions.",
    article: "Constitutional Articles: 19–22.",
    example: "Example: Citizens can express their opinions within the limits of applicable law.",
    help: "Learn more: https://legislative.gov.in/"
  },

  life: {
    title: "Right to Life",
    description: "Article 21 protects life and personal liberty except according to procedure established by law.",
    article: "Constitutional Article: 21.",
    example: "Example: The protection of life and personal liberty is a fundamental constitutional safeguard.",
    help: "Learn more: https://legislative.gov.in/"
  },

  education: {
    title: "Right to Education",
    description: "The Constitution provides free and compulsory education for children aged 6 to 14.",
    article: "Constitutional Article: 21A.",
    example: "Example: Eligible children have a constitutional right to elementary education.",
    help: "Learn more: https://www.education.gov.in/"
  },

  exploitation: {
    title: "Right Against Exploitation",
    description: "The Constitution prohibits trafficking in human beings, forced labour and certain forms of child labour.",
    article: "Constitutional Articles: 23–24.",
    example: "Example: Forced labour is prohibited under Article 23.",
    help: "Learn more: https://nhrc.nic.in/"
  },

  remedies: {
    title: "Constitutional Remedies",
    description: "Article 32 guarantees the right to approach the Supreme Court for enforcement of Fundamental Rights.",
    article: "Constitutional Article: 32.",
    example: "Example: A person may seek an appropriate constitutional remedy when a Fundamental Right is violated.",
    help: "Learn more: https://www.sci.gov.in/"
  }
};

// Search functionality
const searchInput = document.getElementById("rightsSearch");
const searchButton = document.getElementById("searchButton");
const cards = document.querySelectorAll(".right-card");
const searchMessage = document.getElementById("searchMessage");

function searchRights() {
  const query = searchInput.value.trim().toLowerCase();
  let found = 0;

  cards.forEach(card => {
    const matches = card.textContent.toLowerCase().includes(query);

    card.hidden = !matches;
    if (matches) found++;
  });

  searchMessage.textContent =
    found === 0 ? "No matching rights found. Try another keyword." :
    query ? `${found} result(s) found.` : "";
}

searchButton.addEventListener("click", searchRights);

searchInput.addEventListener("input", searchRights);

searchInput.addEventListener("keydown", event => {
  if (event.key === "Enter") searchRights();
});

// Read More functionality
const details = document.getElementById("rightDetails");

document.querySelectorAll(".read-more").forEach(button => {
  button.addEventListener("click", () => {
    const data = rightsData[button.dataset.right];

    document.getElementById("detailTitle").textContent = data.title;
    document.getElementById("detailDescription").textContent = data.description;
    document.getElementById("detailArticle").textContent = data.article;
    document.getElementById("detailExample").textContent = data.example;

    const help = document.getElementById("detailHelp");
    help.replaceChildren();

    const label = document.createElement("span");
    label.textContent = "Official information: ";
    const link = document.createElement("a");
    link.href = data.help.replace("Learn more: ", "");
    link.textContent = "Visit official source";
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    help.append(label, link);

    details.hidden = false;
    details.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
});

// Close details
document.getElementById("closeDetails").addEventListener("click", () => {
  details.hidden = true;
});