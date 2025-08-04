package com.vibe.greenbank.controller;

import com.vibe.greenbank.entity.Transaction;
import com.vibe.greenbank.service.ConsciousCommerceService;
import com.vibe.greenbank.dto.TransactionRequest;
import com.vibe.greenbank.dto.ApiResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import java.util.Map;

@RestController
@RequestMapping("/conscious-commerce")
@CrossOrigin(origins = "http://localhost:4200")
public class ConsciousCommerceController {
    
    @Autowired
    private ConsciousCommerceService consciousCommerceService;
    
    @PostMapping("/transaction")
    public ResponseEntity<ApiResponse<Transaction>> processTransaction(@Valid @RequestBody TransactionRequest request) {
        try {
            Transaction transaction = consciousCommerceService.processConsciousTransaction(
                request.getUserId(),
                request.getMerchantId(),
                request.getAmount(),
                request.getDescription()
            );
            
            return ResponseEntity.ok(new ApiResponse<>(true, "Transaction processed successfully", transaction));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }
    
    @GetMapping("/dashboard/{userId}")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getUserDashboard(@PathVariable Long userId) {
        try {
            Map<String, Object> dashboard = consciousCommerceService.getUserSustainabilityDashboard(userId);
            return ResponseEntity.ok(new ApiResponse<>(true, "Dashboard data retrieved successfully", dashboard));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }
    
    @GetMapping("/transaction/{transactionId}/insights")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getTransactionInsights(@PathVariable Long transactionId) {
        try {
            Map<String, Object> insights = consciousCommerceService.getTransactionInsights(transactionId);
            return ResponseEntity.ok(new ApiResponse<>(true, "Transaction insights retrieved successfully", insights));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }
}
