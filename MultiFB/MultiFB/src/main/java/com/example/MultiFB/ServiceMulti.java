package com.example.MultiFB;

import org.springframework.stereotype.Service;

@Service
public class ServiceMulti {
    public String getMul(int num){
        String result="";
        for (int i = 1; i <= 10; i++) {
            result += "\n " + i + " * " +num+" = "+(num* i);
        }

        return result;
    }
}
