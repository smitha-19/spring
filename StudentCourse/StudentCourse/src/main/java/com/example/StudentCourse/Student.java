package com.example.StudentCourse;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Student {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long stdid;
    private Long Courseid;
    private String stdname;

    public Student(){}
    public Student(String stdname ){
        this.stdname=stdname;
    }
    public Long getId(){
        return stdid;
    }
    public Long getCourseId(){
        return Courseid;
    }
    public String getName(){
        return stdname;
    }

}
