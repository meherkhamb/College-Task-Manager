document.addEventListener("DOMContentLoaded", () => {

    // --- 1. UI Elements ---
    const employeeForm = document.getElementById("employeeForm");
    const taskForm = document.getElementById("taskForm");
    const taskModal = document.getElementById("taskModal");
    const employeeSelect = document.getElementById("employeeSelect");
    const taskTableBody = document.getElementById("taskTableBody");

    // Buttons
    const openTaskModalBtn = document.getElementById("openTaskModalBtn");
    const closeModalBtn = document.getElementById("closeModalBtn");
    const refreshTasksBtn = document.getElementById("refreshTasksBtn");

    // --- 2. Employee Registration Logic ---
    employeeForm.addEventListener("submit", async(e) => {
        e.preventDefault();

        const name = document.getElementById("empName").value;
        const department = document.getElementById("empDept").value;
        const email = document.getElementById("empEmail").value;

        const employeeData = { name, department, email };

        try {
            const response = await fetch('/api/employees', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(employeeData)
            });

            if (response.ok) {
                alert("Faculty Member Registered! 🎉");
                employeeForm.reset();
            } else {
                alert("Failed to register faculty.");
            }
        } catch (error) {
            console.error("Error:", error);
            alert("Connection error. Is the server running?");
        }
    });

    // --- 3. Modal & Dynamic Employee List Logic ---
    // ओपन मॉडेल आणि डेटाबेसमधून एम्प्लॉयी लिस्ट ओढणे
    openTaskModalBtn.addEventListener("click", async() => {
        taskModal.classList.remove("hidden");

        try {
            const response = await fetch('/api/employees');
            const employees = await response.json();

            // ड्रॉपडाऊन रिसेट करा
            employeeSelect.innerHTML = '<option value="" disabled selected>-- Select Faculty --</option>';

            // डेटाबेसमधील प्रत्येक एम्प्लॉयी लिस्टमध्ये ॲड करा
            employees.forEach(emp => {
                const option = document.createElement('option');
                option.value = emp.id;
                option.textContent = `${emp.name} (${emp.department})`;
                employeeSelect.appendChild(option);
            });

        } catch (error) {
            console.error("Error fetching staff list:", error);
            employeeSelect.innerHTML = '<option value="">Error loading staff</option>';
        }
    });

    // मॉडेल बंद करणे
    closeModalBtn.addEventListener("click", () => {
        taskModal.classList.add("hidden");
        taskForm.reset();
    });

    // --- 4. Task Assignment Logic ---
    taskForm.addEventListener("submit", async(e) => {
        e.preventDefault();

        const empId = employeeSelect.value;
        const desc = document.getElementById("taskDesc").value;
        const deadline = document.getElementById("taskDeadline").value;

        if (!empId) {
            alert("Please select a faculty member!");
            return;
        }

        const taskData = { description: desc, deadline: deadline };

        try {
            const response = await fetch(`/api/tasks/${empId}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(taskData)
            });

            if (response.ok) {
                alert("Task Successfully Assigned! ✅");
                taskForm.reset();
                taskModal.classList.add("hidden");
                loadTasks(); // डॅशबोर्ड अपडेट करा
            } else {
                alert("Error assigning task.");
            }
        } catch (error) {
            console.error("Error:", error);
            alert("Server connection failed.");
        }
    });

    // --- 5. Task Dashboard (View Tasks) Logic ---
    const loadTasks = async() => {
        try {
            const response = await fetch('/api/tasks');
            const tasks = await response.json();

            taskTableBody.innerHTML = ""; // जुना डेटा पुसा

            tasks.forEach(task => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>#${task.id}</td>
                    <td><strong>${task.employee ? task.employee.name : 'N/A'}</strong></td>
                    <td>${task.description}</td>
                    <td>${task.deadline}</td>
                    <td><span class="status-badge">${task.status || 'Active'}</span></td>
                `;
                taskTableBody.appendChild(row);
            });
        } catch (error) {
            console.error("Error loading dashboard:", error);
        }
    };

    // रिफ्रेश बटन क्लिक इव्हेंट
    refreshTasksBtn.addEventListener("click", loadTasks);

    // पेज लोड झाल्यावर लगेच टास्क लिस्ट दाखवा
    loadTasks();
});