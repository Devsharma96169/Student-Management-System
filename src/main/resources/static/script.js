const API_URL="http://localhost:9090/students";

async function saveStudent(){

    let id=document.getElementById("studentId").value;
    let name=document.getElementById("name").value;
    let email=document.getElementById("email").value;

    const student={
        name:name,
        email:email
    };

    let url=API_URL;
    let method="POST";

    if(id){
        url=`${API_URL}/${id}`;
        method="PUT";
        student.id=id;
    }

    await fetch(url,{
        method:method,
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(student)
    });

    clearForm();
    loadStudents();
}

async function loadStudents(){

    const response=await fetch(API_URL);

    const students=await response.json();

    displayStudents(students);
}

function displayStudents(students){

    let table=document.getElementById("studentTable");

    table.innerHTML="";

    students.forEach(student=>{

        table.innerHTML+=`

        <tr>

        <td>${student.id}</td>
        <td>${student.name}</td>
        <td>${student.email}</td>

        <td>

        <button class="edit-btn"
        onclick="editStudent(${student.id},
        '${student.name}',
        '${student.email}')">

        Edit

        </button>

        <button class="delete-btn"
        onclick="deleteStudent(${student.id})">

        Delete

        </button>

        </td>

        </tr>
        `;
    });
}

function editStudent(id,name,email){

    document.getElementById("studentId").value=id;
    document.getElementById("name").value=name;
    document.getElementById("email").value=email;
}

async function deleteStudent(id){

    await fetch(`${API_URL}/${id}`,{
        method:"DELETE"
    });

    loadStudents();
}

async function searchStudent(){

    let text=document.getElementById("search")
    .value.toLowerCase();

    const response=await fetch(API_URL);

    const students=await response.json();

    let filtered=students.filter(student=>
    student.name.toLowerCase().includes(text));

    displayStudents(filtered);
}

function clearForm(){

    document.getElementById("studentId").value="";
    document.getElementById("name").value="";
    document.getElementById("email").value="";
}

window.onload=loadStudents;