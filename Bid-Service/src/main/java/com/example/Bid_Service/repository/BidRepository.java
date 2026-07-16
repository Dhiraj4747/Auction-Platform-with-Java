package com.example.Bid_Service.repository;

import com.example.Bid_Service.entity.Bid;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BidRepository extends JpaRepository<Bid,Long> {
    List<Bid> findByAuctionIdOrderByPriceDescBidTimeAsc(String auctionId);
    List<Bid> findByUserId(String userId);


}
