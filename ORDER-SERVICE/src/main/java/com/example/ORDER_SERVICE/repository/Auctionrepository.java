package com.example.ORDER_SERVICE.repository;

import com.example.ORDER_SERVICE.entity.Auction;
import jakarta.persistence.criteria.Order;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface Auctionrepository extends JpaRepository<Auction,Long> {
    List<Auction> findByUserId(String userId);
}
