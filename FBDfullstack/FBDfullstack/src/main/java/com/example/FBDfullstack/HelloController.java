package com.example.FBDfullstack;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
public class HelloController {

    private final MessageRepository repo;

    public HelloController(MessageRepository repo) {
        this.repo = repo;
    }

    @GetMapping("/hello")
    public String sayHello() {
        // Return first message from DB, or default if empty
        List<Message> all = repo.findAll();
        if (all.isEmpty()) {
            repo.save(new Message("Hello from Spring Boot + DB!"));
            return "Hello from Spring Boot + DB!";
        }
        return all.get(0).getText();
    }

    @GetMapping("/helloo")
    public List<Message> getAllMessages() {
        return repo.findAll();
    }
    @GetMapping("/hello/{id}")
    public Message getAllMessagesID(@PathVariable Long id) {
        return repo.findById(id).orElseThrow(()-> new RuntimeException("Error"));
    }

    @PostMapping("/hello")
    public String addMessage(@RequestBody Message msg) {
        repo.save(msg);
        return "Saved: " + msg.getText();
    }
}
