//console.log("HELLO MONALISHA");
/*let name=prompt("ENTER YOUR NAME: ")

console.log(name)

alert("Welcome " + name);
*/
/*
function fun(){
    let name=document.getElementById("name").value;
    alert("hello "+name);
}*/

/*function preview(){
    let name=document.getElementById("name").value;
    let email=document.getElementById("email").value;
    let address=document.getElementById("address").value;
    let linkedin=document.getElementById("linkedin").value;
    let num=document.getElementById("num").value;
    let summary=document.getElementById("summary").value;
    let skill=document.getElementById("skill").value;
    let interest=document.getElementById("interest").value;

    alert(
        "name: "+name+
        "\nemail: "+email+
        "\naddress: "+address+
        "\nlinkedin: "+linkedin+
        "\nnum: "+num+
        "\nsummary: "+summary+
        "\nskill: "+skill+
        "\ninterest: "+interest
         );
}*/

//function preview(){
/*let name=document.getElementById("name").value;
let email=document.getElementById("email").value;
let num=document.getElementById("num").value;
let summary=document.getElementById("summary").value;
if(name==""){
    alert("PLEASE ENTER YOUR NAME.");
}
else if(email==""){
    alert("PLEASE ENTER YOUR EMAIL");
}
else if(num==""){
    alert("PLEASE ENTRT YOUR PHONE NUMBER");
}
else if(summary==""){
    alert("PLEASE ENTER YOUR PROFESSIONAL SUMMARY");
}
else{
    alert("READY FOR PREVIEW");
}*/

/*function preview(){
    let summary=document.getElementById("summary").value;
    let name=document.getElementById("name").value;
    let email=document.getElementById("email").value;
    let address=document.getElementById("address").value;
    let num=document.getElementById("num").value;
    let linkedin=document.getElementById("linkedin").value;
    let college=document.getElementById("college").value;
    let degree=document.getElementById("degree").value;
    let special=document.getElementById("special").value;
    let cgpa=document.getElementById("cgpa").value;
    let skill=document.getElementById("skill").value;
    let project=document.getElementById("project").value;
    let Certificate=document.getElementById("Certificate").value;
    let interest=document.getElementById("interest").value;


    document.getElementById("preview_summary").textContent=summary;
    document.getElementById("preview_name").textContent=name;
    document.getElementById("preview_email").textContent=email;
    document.getElementById("preview_address").textContent=address;
    document.getElementById("preview_num").textContent=num;
    document.getElementById("preview_linkedin").textContent=linkedin;
    document.getElementById("preview_college").textContent=college;
    document.getElementById("preview_degree").textContent=degree;
    document.getElementById("preview_special").textContent=special;
    document.getElementById("preview_cgpa").textContent=cgpa;
    //document.getElementById("").textContent=skill;
    document.getElementById("preview_project").textContent=project;
    document.getElementById("preview_Certificate").textContent=Certificate;
    document.getElementById("preview_interest").textContent=interest;
}*/

function preview(){
    let summary=document.getElementById("summary").value;
    let name=document.getElementById("name").value;
    let email=document.getElementById("email").value;
    let address=document.getElementById("address").value;
    let num=document.getElementById("num").value;
    let linkedin=document.getElementById("linkedin").value;
    let interest=document.getElementById("interest").value;

    if(summary==""||name==""||email==""||address==""||num==""||linkedin==""||interest==""){
        alert("PLEASE FILL THE REQUIRED INFORMATION");
        return;
    }

    document.getElementById("preview_summary").textContent=summary;
    document.getElementById("preview_name").textContent=name;
    document.getElementById("preview_email").textContent=email;
    document.getElementById("preview_address").textContent=address;
    document.getElementById("preview_num").textContent=num;
    document.getElementById("preview_linkedin").textContent=linkedin;
    document.getElementById("preview_interest").textContent=interest;
}
    

let skills = [];
function addskill() {
    let skillInput = document.getElementById("skill");
    let skill = skillInput.value.trim();

    if (skill === "") {
        return;
    }
    skills.push(skill);
    // Show skills in preview
    let list = document.getElementById("preview_skill");
    list.innerHTML = "";

    for (let i = 0; i < skills.length; i++) {
        let li = document.createElement("li");
        li.textContent = skills[i];
        list.appendChild(li);
    }
    // Send skills to Flask
    document.getElementById("skills_data").value = skills.join(", ");
    // Clear input
    skillInput.value = "";
}
    

let Certificates = [];
function addcertificate() {
    let Certificatename =document.getElementById("Certificatename").value;
    let Certificatedesc =document.getElementById("Certificatedesc").value;
    let Certificate =
        Certificatename + "<br>" +
        Certificatedesc +
        "<br><br>";

    Certificates.push(Certificate);

    let preview =document.getElementById("preview_Certificate");

    preview.innerHTML = "";

    for (let i = 0; i < Certificates.length; i++) {

        let div = document.createElement("div");

        div.innerHTML = Certificates[i];

        div.style.marginBottom = "20px";

        preview.appendChild(div);
    }

    document.getElementById("certificates_data").value =
        Certificates.join("");

    document.getElementById("Certificatename").value = "";
    document.getElementById("Certificatedesc").value = "";
}

let educations=[];
function addeducation(){
    let college=document.getElementById("college").value;
    let year=document.getElementById("year").value;
    let degree=document.getElementById("degree").value;
    let special=document.getElementById("special").value;
    let cgpa=document.getElementById("cgpa").value;
    if(college==""||year=="" || degree==""||special==""||cgpa==""){
        alert(" PLEASE FILL THE REQUIRED INFORMATIONS");
        return;
    }
    let education=college +"("+year+")" + " - "+degree+" - "+special+" - "+cgpa;
    educations.push(education);
    document.getElementById("education_data").value=educations.join("\n\n");
    
    let list=document.getElementById("preview_education");
    list.innerHTML="";
    for(let i=0;i<educations.length;i++){
        let li=document.createElement("li");
        li.textContent=educations[i];
        li.style.whiteSpace="pre-line";
        list.appendChild(li);
    }
    
    document.getElementById("college").value="";
    document.getElementById("year").value="";
    document.getElementById("degree").value="";
    document.getElementById("special").value="";
    document.getElementById("cgpa").value="";
}


let projects = [];
function addproject() {
    let projectname = document.getElementById("projectname").value;
    let projectdesc = document.getElementById("projectdesc").value;
    let projecttech = document.getElementById("projecttech").value;

    if (projectname == "" || projectdesc == "" || projecttech == "") {
        alert("PLEASE FILL THE REQUIRED INFORMATION");
        return;
    }

    let project =
        projectname + "<br>" +
        projectdesc + "<br>" +
        "<b>Technologies:</b> " + projecttech +
        "<br><br>";

    projects.push(project);

    let preview = document.getElementById("preview_project");
    preview.innerHTML = "";

    for (let i = 0; i < projects.length; i++) {
        let div = document.createElement("div");
        div.innerHTML = projects[i];
        div.style.marginBottom = "20px";
        preview.appendChild(div);
    }

    document.getElementById("projects_data").value = projects.join("");

    document.getElementById("projectname").value = "";
    document.getElementById("projectdesc").value = "";
    document.getElementById("projecttech").value = "";
}