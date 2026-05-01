package com.example.taskmanager.controller;

import com.example.taskmanager.model.Task;
import com.example.taskmanager.model.Employee;
import com.example.taskmanager.repository.TaskRepository;
import com.example.taskmanager.repository.EmployeeRepository;
import com.example.taskmanager.service.EmailService; 
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tasks")
public class TaskController {

    @Autowired
    private TaskRepository taskRepository;

    @Autowired
    private EmployeeRepository employeeRepository;

    @Autowired
    private EmailService emailService; 
    @GetMapping
    public List<Task> getAllTasks() {
        return taskRepository.findAll();
    }

    
    @PostMapping("/{employeeId}")
    public Task createTask(@PathVariable Long employeeId, @RequestBody Task task) {
        
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("Employee not found with id: " + employeeId));
        
        
        task.setEmployee(employee);
        task.setStatus("Active"); 
        
        
        Task savedTask = taskRepository.save(task);

        try {
            emailService.sendTaskEmail(
                employee.getEmail(), 
                employee.getName(), 
                task.getDescription(), 
                task.getDeadline().toString()
            );
        } catch (Exception e) {
            
            System.out.println("Error sending email: " + e.getMessage());
        }

        return savedTask;
    }
}