document.getElementById("resumeForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const resumeData = {
        fullName: document.getElementById("fullName").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        address: document.getElementById("address").value,
        degree: document.getElementById("degree").value,
        school: document.getElementById("school").value,
        gradYear: document.getElementById("gradYear").value,
        jobTitle: document.getElementById("jobTitle").value,
        company: document.getElementById("company").value,
        yearsWorked: document.getElementById("yearsWorked").value,
        skills: document.getElementById("skills").value
    };

    console.log("Resume Data:", resumeData);

    alert("Your resume details have been captured! Check the console for the data.");
});
