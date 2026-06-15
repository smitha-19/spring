package com.example.StudentCourse;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/")
public class StudentController {
    public final StudentService service;
    public StudentController(StudentService service) {
        this.service=service;
    }
    @GetMapping("/students")
    public List<Student> SgetAll(){
        return service.getAllStudent();
    }
    @GetMapping("/course")
    public List<Course> CgetAll(){
        return service.getAllCourse();
    }
    @PostMapping("/students")
    Student addStudent(@RequestBody Student s){
        return addStudent(s);
    }
    @PostMapping("/course")
    Course addCourse(@RequestBody Course c){
        return addCourse(c);
    }
}
