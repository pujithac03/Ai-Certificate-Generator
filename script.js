function generateCertificate() {

    let name = document.getElementById("name").value;
    let course = document.getElementById("course").value;
    let date = document.getElementById("date").value;

    document.getElementById("studentName").innerText = name;
    document.getElementById("courseName").innerText = course;
    document.getElementById("certificateDate").innerText = date;

    const id = "CERT-" + Math.floor(1000 + Math.random() * 9000);

    document.getElementById("certificateId").innerHTML = "Certificate ID : " + id;

    document.getElementById("certificate").style.display = "block";
}

function downloadPDF() {
    window.print();
}

function printCertificate() {
    window.print();
}