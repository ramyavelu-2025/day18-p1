 // 🔹 1. Store employees in an object
    const employees = {
      emp1: {
        id: 101,
        name: "RAJESHWARI",
        department: "HR",
        salary: 50000,
        address: { city: "New York", country: "USA" }
      },
      emp2: {
        id: 102,
        name: "BALAJI",
        department: "Finance",
        salary: 60000
        // Missing address field (to test optional chaining)
      },
      emp3: {
        id: 103,
        name: "CHANDRA",
        department: "IT",
        salary: 70000,
        address: { city: "Los Angeles", country: "USA" }
      }
    };

    // 🔹 2. Object Destructuring + 5. Template Literals
    function showEmployees() {
      const container = document.getElementById("employeeCards");
      container.innerHTML = "";

      for (let key in employees) {
        const { name, department, salary, address } = employees[key];
        const city = address?.city || "Not Provided"; // Optional chaining

        const cardHTML = `
          <div class="card">
            <h3>${name}</h3>
            <p><strong>Department:</strong> ${department}</p>
            <p><strong>Salary:</strong> ₹${salary}</p>
            <p><strong>City:</strong> ${city}</p>
          </div>
        `;
        container.innerHTML += cardHTML;
      }
    }

    // 🔹 3. Spread Operator — Add new employee without mutating original data
    function addNewEmployee() {
      const newEmployee = {
        id: 104,
        name: "Diana Prince",
        department: "Marketing",
        salary: 55000,
        address: { city: "Chicago", country: "USA" }
      };

      // Use spread to clone and add new entry
      const updatedEmployees = { ...employees, emp4: newEmployee };

      document.getElementById("output").innerText =
        `✅ New employee added successfully!\n` +
        `Total Employees Now: ${Object.keys(updatedEmployees).length}`;

      console.log("Original Employees:", employees);
      console.log("Updated Employees:", updatedEmployees);
    }

    // 🔹 4. Rest Parameter — Calculate total salary
    function calculateTotalSalary(...salaries) {
      return salaries.reduce((total, amount) => total + amount, 0);
    }

    // 🔹 Function to display total salary in UI
    function showTotalSalary() {
      const total = calculateTotalSalary(
        employees.emp1.salary,
        employees.emp2.salary,
        employees.emp3.salary
      );

      document.getElementById("output").innerText =
        `💰 Total Salary of All Employees: ₹${total}`;
    }