package com.vibe.greenbank.repository;

import com.vibe.greenbank.entity.Transaction;
import com.vibe.greenbank.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.time.LocalDateTime;
import java.util.List;
import java.math.BigDecimal;

@Repository
public interface TransactionRepository extends JpaRepository<Transaction, Long> {
    
    List<Transaction> findByUserOrderByCreatedAtDesc(User user);
    
    List<Transaction> findByUserAndCreatedAtBetweenOrderByCreatedAtDesc(User user, LocalDateTime startDate, LocalDateTime endDate);
    
    @Query("SELECT t FROM Transaction t WHERE t.user = :user AND t.sustainabilityRating = :rating ORDER BY t.createdAt DESC")
    List<Transaction> findByUserAndSustainabilityRating(@Param("user") User user, @Param("rating") Transaction.SustainabilityRating rating);
    
    @Query("SELECT SUM(t.amount) FROM Transaction t WHERE t.user = :user AND t.createdAt >= :fromDate")
    BigDecimal getTotalAmountByUserSince(@Param("user") User user, @Param("fromDate") LocalDateTime fromDate);
    
    @Query("SELECT AVG(t.carbonFootprint) FROM Transaction t WHERE t.user = :user AND t.createdAt >= :fromDate")
    Double getAverageCarbonFootprintByUserSince(@Param("user") User user, @Param("fromDate") LocalDateTime fromDate);
    
    @Query("SELECT COUNT(t) FROM Transaction t WHERE t.user = :user AND t.sustainabilityRating IN ('EXCELLENT', 'GOOD') AND t.createdAt >= :fromDate")
    Long countPositiveTransactionsByUserSince(@Param("user") User user, @Param("fromDate") LocalDateTime fromDate);
    
    @Query("SELECT t FROM Transaction t WHERE t.merchant.category = :category ORDER BY t.createdAt DESC")
    List<Transaction> findByMerchantCategory(@Param("category") String category);
}
