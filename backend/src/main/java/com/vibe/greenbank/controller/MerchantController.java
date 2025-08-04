package com.vibe.greenbank.controller;

import com.vibe.greenbank.entity.Merchant;
import com.vibe.greenbank.repository.MerchantRepository;
import com.vibe.greenbank.dto.ApiResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/merchants")
@CrossOrigin(origins = "http://localhost:4200")
public class MerchantController {
    
    @Autowired
    private MerchantRepository merchantRepository;
    
    @GetMapping
    public ResponseEntity<ApiResponse<List<Merchant>>> getAllMerchants() {
        try {
            List<Merchant> merchants = merchantRepository.findAll();
            return ResponseEntity.ok(new ApiResponse<>(true, "Merchants retrieved successfully", merchants));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Merchant>> getMerchantById(@PathVariable Long id) {
        try {
            Optional<Merchant> merchantOpt = merchantRepository.findById(id);
            
            if (merchantOpt.isPresent()) {
                return ResponseEntity.ok(new ApiResponse<>(true, "Merchant found", merchantOpt.get()));
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }
    
    @GetMapping("/category/{category}")
    public ResponseEntity<ApiResponse<List<Merchant>>> getMerchantsByCategory(@PathVariable String category) {
        try {
            List<Merchant> merchants = merchantRepository.findByCategory(category);
            return ResponseEntity.ok(new ApiResponse<>(true, "Merchants by category retrieved", merchants));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }
    
    @GetMapping("/sustainable")
    public ResponseEntity<ApiResponse<List<Merchant>>> getSustainableMerchants(@RequestParam(defaultValue = "7.0") Double minScore) {
        try {
            List<Merchant> merchants = merchantRepository.findMerchantsBySustainabilityScore(minScore);
            return ResponseEntity.ok(new ApiResponse<>(true, "Sustainable merchants retrieved", merchants));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }
    
    @GetMapping("/categories")
    public ResponseEntity<ApiResponse<List<String>>> getAllCategories() {
        try {
            List<String> categories = merchantRepository.findAllCategories();
            return ResponseEntity.ok(new ApiResponse<>(true, "Categories retrieved successfully", categories));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }
    
    @GetMapping("/search")
    public ResponseEntity<ApiResponse<List<Merchant>>> searchMerchants(@RequestParam String query) {
        try {
            List<Merchant> merchants = merchantRepository.searchMerchants(query);
            return ResponseEntity.ok(new ApiResponse<>(true, "Search results retrieved", merchants));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }
}
