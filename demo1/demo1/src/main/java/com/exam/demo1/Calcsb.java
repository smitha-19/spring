package com.exam.demo1;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class Calcsb {
    @GetMapping("/calc/{n1}/{n2}")
    public String sayCalc(@PathVariable int n1,@PathVariable int n2){
        StringBuilder sb=new StringBuilder();
        sb.append("add :").append(n1+n2).append("\n");
        sb.append("sub :").append(n1-n2).append("\n");
        sb.append("mul :").append(n1*n2).append("\n");
        if(n2!=0){
            sb.append("quo :").append(n1/n2).append("\n");
            sb.append("rem :").append(n1%n2).append("\n");
        }
        else{
            sb.append("quo Division by zero not allowed \n");
            sb.append("rem Division by zero not allowed \n");
        }
        return "<pre>"+ sb.toString()+ "</pre>";

    }

}
