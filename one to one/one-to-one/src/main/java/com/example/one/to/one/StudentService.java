package com.example.one.to.one;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {
    @Autowired
    private StudentRepository studentRepo;
    public Student save(Student s) { return studentRepo.save(s); }
    public List<Student> findAll() { return studentRepo.findAll(); }
}
