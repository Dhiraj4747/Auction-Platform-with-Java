package com.example.ORDER_SERVICE.controller;

import com.example.ORDER_SERVICE.dto.AuctionRequestDto;
import com.example.ORDER_SERVICE.entity.Auction;
import com.example.ORDER_SERVICE.repository.Auctionrepository;
import com.example.ORDER_SERVICE.service.AuctionService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/auction")
public class AuctionController {
    private final AuctionService auctionService;
    private final Auctionrepository auctionrepository;

    public AuctionController(AuctionService auctionService, Auctionrepository auctionrepository) {
        this.auctionService = auctionService;
        this.auctionrepository = auctionrepository;
    }

    @PostMapping("/create")
    public Auction createAuction(@RequestBody AuctionRequestDto auctionRequestDto,
                                 @RequestHeader("X-User-Id")String userId){
        return auctionService.createAuction(auctionRequestDto,userId);
    }

    @GetMapping("/all")
    public List<Auction> getAllAuctions() {
        return auctionService.getAllAuctions();
    }

    @GetMapping("/my-orders")
    public List<Auction> getMyOrders(
            @RequestHeader("X-User-Id") String userId){

        return auctionrepository.findByUserId(userId);
    }

}

