package com.prathamesh.Todo_List.controller;

import com.prathamesh.Todo_List.model.Task;
import com.prathamesh.Todo_List.service.TaskService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.RequestEntity;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
public class TaskController {

    @Autowired
    TaskService taskService;

    @GetMapping("/api/todos")
    public ResponseEntity<List<Task>> showAllTasks() {
        List<Task> allTasks = taskService.showAllTasks();
        return new ResponseEntity<>(allTasks, HttpStatus.OK);
    }

    @PostMapping("/api/todos")
    public ResponseEntity<Task> addTask(@RequestBody Task task) {
        Task createdTask = taskService.addTask(task);
        return new ResponseEntity<>(createdTask, HttpStatus.CREATED);
    }

    @DeleteMapping("/api/todos/{taskId}")
    public void deleteTask(@PathVariable("taskId") int taskId) {
        taskService.deleteTask(taskId);
    }

    @PutMapping("/api/todos/{taskId}")
    public ResponseEntity<Task> updateTaskDoneStatus(
            @PathVariable Integer taskId,
            @RequestBody Map<String, Object> updates) {

        Task existingTask = taskService.findById(taskId);
        if (existingTask == null) {
            return ResponseEntity.notFound().build();
        }

        if (updates.containsKey("done")) {
            existingTask.setDone((Boolean) updates.get("done"));
        }

        // Update other fields if necessary

        Task updatedTask = taskService.save(existingTask);
        return ResponseEntity.ok(updatedTask);
    }
}
