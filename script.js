const schoolToPrograms = {
  sciences: [
    "BSc Mathematical Sciences",
    "BSc Biological Science",
    "BSc Computer Science",
    "BSc Information Technology",
    "BSc Nursing",
    "BSc Medical Laboratory Science"
  ],
  engineering: [
    "BSc Agricultural Engineering",
    "BSc Computer Engineering",
    "BSc Electrical & Electronic Engineering",
    "BSc Environmental Engineering",
    "BSc Mechanical Engineering",
    "BSc Civil Engineering",
    "BSc Renewable Energy Engineering",
    "BSc Petroleum Engineering"
  ],
  natural: [
    "BSc Natural Resources Management",
    "BSc Fire & Disaster Management",
    "BSc Hospitality Management",
    "BSc Resource Enterprise & Entrepreneurship",
    "Diploma in Natural Resources Management"
  ],
  management: [
    "BSc Accounting",
    "BSc Economics",
    "BSc Resource Enterprise & Entrepreneurship",
    "BSc Hospitality Management",
    "Diploma in Enterprise Management",
    "Diploma in Hospitality Management"
  ]
};

document.addEventListener("DOMContentLoaded", () => {
  const schoolSelect = document.getElementById("school");
  const programSelect = document.getElementById("program");

  schoolSelect.addEventListener("change", () => {
    const selectedSchool = schoolSelect.value;
    programSelect.innerHTML = '<option value="">Select Program</option>';

    if (schoolToPrograms[selectedSchool]) {
      schoolToPrograms[selectedSchool].forEach(program => {
        const option = document.createElement("option");
        option.value = program;
        option.textContent = program;
        programSelect.appendChild(option);
      });
    }
  });

  const form = document.getElementById("issueForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      window.location.href = "submitted.html";
    });
  }
});
