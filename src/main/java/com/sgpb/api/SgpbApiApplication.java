package com.sgpb.api;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling // Ativa o verificador automático de pedidos expirados
public class SgpbApiApplication {

    public static void main(String[] args) {
        SpringApplication.run(SgpbApiApplication.class, args);
    }
}