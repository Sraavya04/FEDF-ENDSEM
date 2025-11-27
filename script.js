let attendanceData = [];

const form = document.getElementById("attendanceForm");
const list = document.getElementById("attendanceList");
const percentageDisplay = document.getElementById("percentage");

// ✅ Add Attendance
form.addEventListener("submit", (e) => {
  e.preventDefault();

  let student = document.getElementById("student").value;
  let subject = document.getElementById("subject").value;
  let total = parseInt(document.getElementById("total").value);
  let attended = parseInt(document.getElementById("attended").value);

  if (attended > total) {
    alert("Attended cannot be more than total classes!");
    return;
  }

  let data = {
    id: Date.now(),
    student,
    subject,
    total,
    attended,
    percentage: Math.round((attended / total) * 100)
  };

  attendanceData.push(data);
  form.reset();
  render();
});

// ✅ Delete Record
function deleteRecord(id) {
  attendanceData = attendanceData.filter(item => item.id !== id);
  render();
}

// ✅ Render Table & Overall %
function render() {
  list.innerHTML = "";
  let totalClasses = 0, totalAttended = 0;

  attendanceData.forEach(item => {
    totalClasses += item.total;
    totalAttended += item.attended;

    let row = `
      <tr>
        <td>${item.student}</td>
        <td>${item.subject}</td>
        <td>${item.total}</td>
        <td>${item.attended}</td>
        <td>${item.percentage}%</td>
        <td><button onclick="deleteRecord(${item.id})">Delete</button></td>
      </tr>
    `;
    list.innerHTML += row;
  });

  let overall = totalClasses > 0
    ? Math.round((totalAttended / totalClasses) * 100)
    : 0;

  percentageDisplay.innerText = overall + "%";
}

// ✅ Chart Example — You can update later
new Chart(document.getElementById("monthlyChart"), {
  type: "bar",
  data: {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
    datasets: [{
      label: "Students Present",
      data: [25, 28, 27, 30]
    }]
  }
});
