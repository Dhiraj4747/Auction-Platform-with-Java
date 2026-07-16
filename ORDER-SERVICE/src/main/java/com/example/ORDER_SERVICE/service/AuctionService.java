package com.example.ORDER_SERVICE.service;

import com.example.ORDER_SERVICE.dto.AuctionRequestDto;
import com.example.ORDER_SERVICE.entity.Auction;
import com.example.ORDER_SERVICE.repository.Auctionrepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class AuctionService {

    private final Auctionrepository auctionrepository;

    public AuctionService(Auctionrepository auctionrepository) {
        this.auctionrepository = auctionrepository;
    }

    public Auction createAuction(AuctionRequestDto auctionRequestDto, String userId) {

        Auction auction = new Auction();

        auction.setAuctionId(auctionRequestDto.getAuctionId());
        auction.setProduct(auctionRequestDto.getProduct());
        auction.setPrice(auctionRequestDto.getPrice());
        auction.setQuantity(auctionRequestDto.getQuantity());
        auction.setSide(auctionRequestDto.getSide());
        auction.setStartDate(auctionRequestDto.getStartDate());
        auction.setEndDate(auctionRequestDto.getEndDate());
        auction.setCreatedAt(LocalDateTime.now());
        auction.setStartTime(auctionRequestDto.getStartTime());
        auction.setEndTime(auctionRequestDto.getEndTime());
        auction.setUserId(userId);


        //Logic for the set status




        return auctionrepository.save(auction);
    }

    public List<Auction> getAllAuctions() {
        return auctionrepository.findAll();
    }








}