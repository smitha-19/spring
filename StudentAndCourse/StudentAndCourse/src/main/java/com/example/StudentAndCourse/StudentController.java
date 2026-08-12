package com.example.StudentAndCourse;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class StudentController {
    @GetMapping("/student")
    public String getStudent(){
        return "student:Smitha";
    }
}