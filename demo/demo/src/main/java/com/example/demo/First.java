package com.example.demo;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class First {
    @GetMapping("/hello")
    public String sayHello(){
        return "hellooooo";
    }
    @GetMapping("/name")
    public String sayName(){
        return "Smitha";
    }
    @GetMapping("/address")
    public String sayAddress(){
        return "Coimbatore";
    }
    @GetMapping("/favcolor")
    public String sayColor(){
        return "Black";
    }
}
