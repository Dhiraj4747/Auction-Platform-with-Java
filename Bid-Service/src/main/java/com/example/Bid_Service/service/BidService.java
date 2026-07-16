package com.example.Bid_Service.service;

import com.example.Bid_Service.dto.BidRankResponseDto;
import com.example.Bid_Service.dto.BidRequestDto;
import com.example.Bid_Service.entity.Bid;
import com.example.Bid_Service.repository.BidRepository;
import org.springframework.stereotype.Service;


import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
public class BidService {
    private final BidRepository bidRepository;

    public BidService(BidRepository bidRepository) {
        this.bidRepository = bidRepository;
    }

    public List<BidRankResponseDto> getRanking(String auctionId){

        List<Bid> bids =
                bidRepository.findByAuctionIdOrderByPriceDescBidTimeAsc(auctionId);

        List<BidRankResponseDto> result = new ArrayList<>();

        int count = 1;

        for(Bid bid : bids){

            BidRankResponseDto dto = new BidRankResponseDto();

            dto.setBidId(bid.getBidId());
            dto.setUserId(bid.getUserId());
            dto.setPrice(bid.getPrice());
            dto.setQuantity(bid.getQuantity());

            dto.setRank("H" + count);

            result.add(dto);

            count++;
        }

        return result;
    }

    public Bid placeBid(BidRequestDto request, String userId) {

        Bid bid = new Bid();

        bid.setAuctionId(request.getAuctionId());
        bid.setUserId(userId);
        bid.setQuantity(request.getQuantity());
        bid.setPrice(request.getPrice());
        bid.setBidTime(LocalDateTime.now());

        return bidRepository.save(bid);
    }

    public List<Bid> getMyOrders(String userId){
        return bidRepository.findByUserId(userId);
    }
}
