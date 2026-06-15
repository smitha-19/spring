package com.example.orderRepo;

import java.security.SecureRandom;

public class Order {
    private Long id;
    private String item;
    public Order(Long id, String item){
        this.id=id;
        this.item=item;
    }
    public Long getId(){
        return id;
    }
}
