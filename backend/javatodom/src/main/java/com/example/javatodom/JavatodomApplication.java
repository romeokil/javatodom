package com.example.javatodom;



import com.example.javatodom.model.Todo;
import com.example.javatodom.repository.TodoRepository;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class JavatodomApplication {

    public static void main(String[] args) {
        SpringApplication.run(JavatodomApplication.class, args);
    }

    // This will run once after the app starts
    @Bean
    CommandLineRunner runner(TodoRepository repository) {
        return args -> {
            Todo todo = new Todo();
            todo.setTitle("Test");
            todo.setDescription("Hello MongoDB Atlas");
            repository.save(todo);   // insert into MongoDB Atlas

            System.out.println("✅ Test Todo saved to MongoDB Atlas!");
        };
    }
}
