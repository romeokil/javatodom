package com.example.javatodom.service;

import com.example.javatodom.model.Todo;
import com.example.javatodom.repository.TodoRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TodoService {
    private final TodoRepository repo;

    public TodoService(TodoRepository repo) {
        this.repo = repo;
    }

    public List<Todo> findAll() {
        return repo.findAll();
    }

    public Optional<Todo> findById(String id) {
        return repo.findById(id);
    }

    public Todo save(Todo todo) {
        return repo.save(todo);
    }

    public void deleteById(String id) {
        repo.deleteById(id);
    }
}
