package com.example.Bid_Service.controller;

import com.example.Bid_Service.dto.BidRequestDto;
import com.example.Bid_Service.entity.Bid;
import com.example.Bid_Service.service.BidService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/bid")
public class BidController {

    private final BidService bidService;

    public BidController(BidService bidService) {
        this.bidService = bidService;
    }

    @PostMapping("/place")
    public Bid placeBid(@RequestBody BidRequestDto request,
                        @RequestHeader("X-User-Id") String userId) {

        return bidService.placeBid(request, userId);
    }

    @GetMapping("/my-orders")
    public List<Bid> myOrders(
            @RequestHeader("X-User-Id") String userId){

        return bidService.getMyOrders(userId);
    }
}
