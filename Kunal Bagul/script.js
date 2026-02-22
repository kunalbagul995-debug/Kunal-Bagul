const PASSWORD="admin123";

function enableLogin(){
    document.getElementById("loginBtn").disabled=false;
}

function login(){
    if(document.getElementById("password").value===PASSWORD){
        document.getElementById("loginPage").style.display="none";
        document.getElementById("dashboard").style.display="block";
        loadStudents();
    }else{
        document.getElementById("loginMsg").innerText="Wrong Password";
    }
}

function logout(){
    location.reload();
}

/* ---------- STUDENTS ---------- */
const students=[
{roll:1,name:"HIRAL AVINASH MORE"},
{roll:2,name:"KAPADNIS NANDINI SOMNATH"},
{roll:3,name:"DATIR AADITYA DEVIDAS"},
{roll:4,name:"RAJPUT JAYDEVSING DILIPSING"},
{roll:5,name:"THAIL DIVYA CHUNILAL"},
{roll:6,name:"PATIL JAGRUTI ASHOK"},
{roll:7,name:"SHIMPI MAYURI KAMALESH"},
{roll:8,name:"PADVI SWAMI RAJESH"},
{roll:9,name:"KUNAL DILIP BAGUL"},
{roll:10,name:"PATIL MAYURI DHANRAJ"},
{roll:11,name:"VALVI KARTIK AANTU"},
{roll:12,name:"PADVI ANKUSH JITENDRA"},
{roll:13,name:"SONAWANE DEVIDAS BHAUSAHEB"},
{roll:14,name:"SONI KUMARI"},
{roll:15,name:"BEDSE RUPESH SANDIP"},
{roll:16,name:"DHANGAR DARSHANA SATISH"},
{roll:17,name:"PADVI SUMIT VIKRAMSING"},
{roll:18,name:"PAWAR ASHWINI KISHOR"},
{roll:19,name:"GAVIT SUMIT VISHNU"},
{roll:20,name:"BHIL AADARSH VISHNU"},
{roll:21,name:"GAVIT NIKHIL IRVAS"},
{roll:22,name:"GAVIT RUTIK ANAND"},
{roll:23,name:"GAVIT PRERNA RANJIT"},
{roll:24,name:"GANGURDE PRABHAT GANESH"},
{roll:25,name:"PATIL BHARATI BHASKAR"},
{roll:26,name:"FAKIR SOHEL RASHIDSHAH"},
{roll:27,name:"PATIL KIRTI VISHWAS"},
{roll:28,name:"NAIK SUMIT MAHENDRA"},
{roll:29,name:"PATIL RUCHITA VAKIL"},
{roll:30,name:"GAVIT PALLAVI ANIL"},
{roll:31,name:"VASAVE AASHISH KISHOR"},
{roll:32,name:"KOKANI SHIVAM DEVIDAS"},
{roll:33,name:"VASAVE RAJ DILIP"},
{roll:34,name:"PATIL CHIRAG SATISH"},
{roll:35,name:"PATIL KHUSHABU RATILAL"},
{roll:36,name:"DHANGAR PRAGATI AANANDA"},
{roll:37,name:"GAVIT ASHISH SURESH"},
{roll:38,name:"PATIL ROHINI DINESH"},
{roll:39,name:"SONAR ROHAN VIJAY"},
{roll:40,name:"GANESH SURESH SURYAVANSHI"},
{roll:41,name:"MORE SHUBHAM KAILAS"},
{roll:42,name:"GAVIT SHITAL SURESH"},
{roll:43,name:"ZAID SHAH AASIF SHAH"},
{roll:44,name:"SHAIKH ASMA AASIF"},
{roll:45,name:"SONAR CHETAN SANJAY"},
{roll:46,name:"SHAH RAHIL AARIF"},
{roll:47,name:"KHAIRNAR HARSHAL SHANTARAM"},
{roll:48,name:"PADVI GANESH AMARSING"},
{roll:49,name:"PATIL MAYURI HIRALAL"},
{roll:50,name:"MIRZA MOHAMMAD ADNAN"},
{roll:51,name:"NAIK ROSHANI RAJESH"},
{roll:52,name:"PADVI PARVATI JITENDRA"},
{roll:53,name:"SHINTRE PRATHAMESH PRAMOD"},
{roll:54,name:"GAVIT RITESH VASANT"},
{roll:55,name:"SIKLIKAR ABDUL MATIN"},
{roll:56,name:"MANSURI TANVEER QASIM"},
{roll:57,name:"CHAUDHARI PAVAN MANOJ"}
];

function loadStudents(){
const list=document.getElementById("studentList");
list.innerHTML="";
students.forEach(s=>{
list.innerHTML+=`
<div class="student">
<span>${s.roll} - ${s.name}</span>
<input type="checkbox" id="s${s.roll}">
</div>`;
});
}

function searchStudent(){
const value=document.getElementById("search").value.toLowerCase();
document.querySelectorAll(".student").forEach(r=>{
r.style.display=r.innerText.toLowerCase().includes(value)?"flex":"none";
});
}

function markAllPresent(){
students.forEach(s=>document.getElementById("s"+s.roll).checked=true);
}

function clearAll(){
students.forEach(s=>document.getElementById("s"+s.roll).checked=false);
}

function saveAttendance(){
let present=0;
students.forEach(s=>{
if(document.getElementById("s"+s.roll).checked)present++;
});
const total=students.length;
const absent=total-present;
const percent=(present*100/total).toFixed(2);

document.getElementById("summary").innerText=
`Present: ${present} | Absent: ${absent} | Attendance: ${percent}%`;

localStorage.setItem("report",
`MKDIOT College
Subject: ${document.getElementById("subject").value}
Date: ${new Date().toLocaleString()}
Total: ${total}
Present: ${present}
Absent: ${absent}
Attendance: ${percent}%`);
}

function downloadReport(){
const data=localStorage.getItem("report");
if(!data){alert("Save attendance first");return;}
const blob=new Blob([data],{type:"text/plain"});
const link=document.createElement("a");
link.href=URL.createObjectURL(blob);
link.download="MKDIOT_Report.txt";
link.click();
}