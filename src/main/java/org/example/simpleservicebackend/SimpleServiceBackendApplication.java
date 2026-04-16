package org.example.simpleservicebackend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cache.annotation.EnableCaching;

@SpringBootApplication
@EnableCaching
public class SimpleServiceBackendApplication {

    public static void main(String[] args) {

        SpringApplication.run(SimpleServiceBackendApplication.class, args);
        System.out.println("Hello World!");
    }

}
