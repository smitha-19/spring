package com.example.Assessment;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
public class Controller {

    @Autowired
    private Repository repo;
    public int count = 1;
    @GetMapping("/task")
    public List<Login> getAllMessages() {
        return repo.findAll();
    }
    @PostMapping("/taskk")
    public String saveMsg(@RequestBody Login msg){
        msg.setId(count++);
        repo.save(msg);
        return "Task Saved Successfully";
    }

}