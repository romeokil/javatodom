package com.example.javatodom.repository;

import com.example.javatodom.model.Todo;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TodoRepository extends MongoRepository<Todo, String> {
    // MongoRepository provides CRUD methods (findAll, findById, save, deleteById, ...)
}
