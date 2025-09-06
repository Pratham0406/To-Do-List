package com.prathamesh.Todo_List.model;

import jakarta.persistence.*;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "tasks") // Optional: explicitly name the table
public class Task {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int taskId;

    @Column(nullable = false)
    private String taskName;

    @Column(nullable = false)
    private boolean done = false;
}