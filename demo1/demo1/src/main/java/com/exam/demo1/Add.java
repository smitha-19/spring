package com.exam.demo1;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class Add {
    @GetMapping("/calc/add/{num1}/{num2}")
    public Integer dis(@PathVariable int num1,@PathVariable int num2){
        int res=num1+num2;
        return res;
    }
    @GetMapping("/calc/sub/{num1}/{num2}")
    public String Subtract(@PathVariable int num1,@PathVariable int num2){
        return "Subraction : "+(num1-num2);
    }
    @GetMapping("/calc/mul/{num1}/{num2}")
    public String Multiplication(@PathVariable int num1,@PathVariable int num2){
        return "Multiplication : "+(num1*num2);
    }
    @GetMapping("/calc/div/{num1}/{num2}")
    public String divide(@PathVariable int num1,@PathVariable int num2){
        return "Division : "+(num1/num2);
    }
    @GetMapping("/calc/mod/{num1}/{num2}")
    public String Modulus(@PathVariable int num1,@PathVariable int num2){
        return "Remainder : "+(num1%num2);
    }
    @GetMapping("/calc/sumEO/{num1}/{num2}")
    public String disp(@PathVariable int num1, @PathVariable int num2){
        int res=num1+num2;
        if(res%2==0){
            return "Sum "+res+"is even";
        }
        else return "Sum "+res+"is odd";
    }
    @GetMapping("/name/{name}")
    public String Name(@PathVariable String name){
        String n=name.toLowerCase();
        if ("smitha".equals(n)) {
            return "its my name";
        }
        else return "its not my name";
    }
    @GetMapping("/climate/{climate}")
    public String Climate(@PathVariable int climate){
        if(climate<0){
            return "Its Shivering";
        }
        else if(climate>=0 && climate<=15){
            return "Its Chill";
        }
        else if(climate>15 && climate<=24){
            return "Happy";
        }
        else if(climate>24 && climate<=30){
            return "Towards hot";
        }
        else if(climate>30 && climate<=32){
            return "Hotter";
        }
        else return "OMG";
    }
    @GetMapping("/intro/{name}/{city}/{course}")
    public String Intro(@PathVariable String name,@PathVariable String city, @PathVariable String course ){
        return "Hello,I am "+name+", from "+ city+ ", welcome to "+course;
    }
    @GetMapping("/myhtml")
    public String sayHelloo(){
        return"""
                <html>
                <body>
                    <h1 style='color:purple; text-align:center'>Dogs</h1>
                    <p style='color:Blue'>Its Cute❤️</p>
                    <button onclick="showMsg()">Click</button><br>
                    <img src='https://hips.hearstapps.com/hmg-prod/images/dog-puppy-on-garden-royalty-free-image-1586966191.jpg?crop=1xw:0.74975xh;0,0.190xh' alt='logo' height='400px' width='550px'>
                    <img src='Tazz.png' alt='img' height='400px' width='550px'>
                    
                    <style>
                        button{
                            background-color: blue;
                            color: white;
                            padding: 10px 20px;
                            border: none;
                            border-radius: 5px;
                        }
                    </style>
                    <script>
                        function showMsg() {
                            alert("Hello dogyy!!!!");
                        }
                    </script>
                </html>
                </body>
                
                """;

    }













//    @GetMapping("/ArmStrong/{num}")
//    public String ArmStrong(@PathVariable int num){
//        int len=String.valueOf(num).length();
//        int temp;
//        int result=0;
//        while(len>0){
//            temp= num%10;
//            result= result+Math.pow(temp,len);
//        }
//    }


}
