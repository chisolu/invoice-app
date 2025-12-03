let records = [];
let editIndex = -1;

function formSubmit() {
    let sno = document.getElementById("sno").value;
    let date = document.getElementById("date").value;
    let phone = document.getElementById("phone").value;
    let customer = document.getElementById("customer").value;
    let invoice = document.getElementById("invoice").value;
    let folio = document.getElementById("folio").value;
    let expenses = document.getElementById("expenses").value;
    let amount = document.getElementById("amount").value;
    let credit  = document.getElementById("credit").value;

let record = {
    sno, date, phone,customer,invoice,folio, expenses, amount, credit
};
// editing existing row
if(editIndex >= 0){
    records[editIndex] = record;
    editIndex = -1;
}else{
     // adding new row
    records.push(record);
}
  displaySavedData();
  cleanInput();  
}
function  cleanInput(){
    let ids = [
        "sno", "date", "phone", "customer", "invoice","folio", 
        "expenses", "amount", "credit"
    ];
    ids.forEach(id => document.getElementById(id).value = "");
}

function  displaySavedData() {
    let  tableHTML = `
     <table class="sales-book">
        <tr>
            <th>S/NO</th>
            <th>Date</th>
            <th>Phone No</th>
            <th>Customer <br>Name/Address</th>
            <th>Invoice <br>Number</th>
            <th>Folio/LF</th>
            <th>Expenses</th>                   
            <th>Amount(UGX)</th>                   
            <th>Credit Sales</th>                   
        </tr>    
    `;

    records.forEach((rec, index) =>{
        tableHTML += `
            <tr>
            <td>${rec.sno}</td>
            <td>${rec.date}</td>
            <td>${rec.phone}</td>
            <td>${rec.customer}</td>
            <td>${rec.invoice}</td>
            <td>${rec.folio}</td>
            <td>${rec.expenses}</td>
            <td>${rec.amount}</td>
            <td>${rec.credit}</td>

             <td>
             <button class="edit-btn" onclick="editRow(${index})">edit</button>
             <button class="delete-btn" onclick="deleteRow(${index})">delete</button>
       </div>
             </td>
            </tr>
        `;
    });
         tableHTML += "</table>";
         document.getElementById("savedDataList").innerHTML = tableHTML;
}
function deleteRow(index){
    records.splice(index, 1);
    displaySavedData();
}
function editRow(index) {
    let rec = records[index];

    document.getElementById("sno").value = rec.nos;
    document.getElementById("dete").value = rec.date;
    document.getElementById("phone").value = rec.phone;
    document.getElementById("customer").value = rec.customer;
    document.getElementById("invoice").value = rec.invoice;
    document.getElementById("folio").value = rec.folio;
    document.getElementById("expenses").value = rec.expenses;
    document.getElementById("amount").value = rec.amount;
    document.getElementById("credit").value = rec.credit;

    editIndex = index;
}