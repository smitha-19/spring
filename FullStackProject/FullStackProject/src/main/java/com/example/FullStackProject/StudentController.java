package com.example.FullStackProject;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/students")
public class StudentController {
    @Autowired
    private StudentService service;

    @GetMapping
    public List<Student> add(){
        return service.all();
    }

    @PostMapping
    public Student create(@RequestBody Student s){
        return service.save(s);
    }
}
