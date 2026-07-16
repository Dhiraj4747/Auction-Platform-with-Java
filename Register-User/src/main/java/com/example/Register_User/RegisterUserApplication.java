package com.example.Register_User;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;

@SpringBootApplication
@EnableDiscoveryClient
public class RegisterUserApplication {

	public static void main(String[] args) {
		SpringApplication.run(RegisterUserApplication.class, args);
	}

}
