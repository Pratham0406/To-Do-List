package com.prathamesh.Todo_List.service;

import com.prathamesh.Todo_List.model.Task;
import com.prathamesh.Todo_List.repo.TaskRepo;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TaskService {

    @Autowired
    private TaskRepo taskRepo;

    public List<Task> showAllTasks() {

        return taskRepo.findAll();
    }


    public Task addTask(Task task) {

        return taskRepo.save(task);
    }


    public void deleteTask(int taskId) {
        taskRepo.deleteById(taskId);
    }

    public Task findById(Integer taskId) {
        return taskRepo.findById(taskId).orElse(null);
    }

    public Task save(Task existingTask) {
        return taskRepo.save(existingTask);
    }
}
