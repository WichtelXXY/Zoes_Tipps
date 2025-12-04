function TestResult() {
    
    
    const ErgebnisField = document.getElementById("ErgebnisField").value
        .replace(/\s+/g, "")  
        .toLowerCase();        

    if (ErgebnisField === "2x-3") {
        window.location.href = "index.Tipp.html";
    } else {
        Output.innerHTML += '<li>Tut mir leid, versuch es noch einmal</li>';
    }
}