package com.example.Repo1;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/students")
public class StudentController {
    private final StudentRepository repo=new StudentRepository();
    @GetMapping
    public List<Student> getStudent(){
        return repo.findAll();
    }
    @PostMapping
    public Student addStudent(@RequestBody Student s){
        repo.save(s);
        return s;
    }
}
