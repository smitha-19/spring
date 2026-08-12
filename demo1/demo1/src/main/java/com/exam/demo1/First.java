package com.exam.demo1;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class First {
    @GetMapping("/hi")
    public String displayHi(){
        return "hi";
    }
    @GetMapping("/Smitha")
    public String display(){
        return "Smitha";
    }
    @GetMapping("/hello/{name}")
    public String dis(@PathVariable String name) {
        return "Hi " + name;
    }

}
