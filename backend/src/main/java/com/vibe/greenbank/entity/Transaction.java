package com.vibe.greenbank.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import java.time.LocalDateTime;
import java.math.BigDecimal;

@Entity
@Table(name = "transactions")
public class Transaction {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @NotNull(message = "User is required")
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;
    
    @NotNull(message = "Merchant is required")
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "merchant_id", nullable = false)
    private Merchant merchant;
    
    @NotNull(message = "Amount is required")
    @Positive(message = "Amount must be positive")
    @Column(precision = 10, scale = 2)
    private BigDecimal amount;
    
    @NotBlank(message = "Description is required")
    @Column(length = 500)
    private String description;
    
    @Column(name = "carbon_footprint")
    private Double carbonFootprint;
    
    @Column(name = "environmental_impact_score")
    private Double environmentalImpactScore;
    
    @Column(name = "sustainability_rating")
    @Enumerated(EnumType.STRING)
    private SustainabilityRating sustainabilityRating;
    
    @Column(name = "transaction_type")
    @Enumerated(EnumType.STRING)
    private TransactionType transactionType = TransactionType.PURCHASE;
    
    @Column(name = "status")
    @Enumerated(EnumType.STRING)
    private TransactionStatus status = TransactionStatus.COMPLETED;
    
    @Column(name = "created_at")
    private LocalDateTime createdAt;
    
    public enum SustainabilityRating {
        EXCELLENT, GOOD, NEUTRAL, POOR, VERY_POOR
    }
    
    public enum TransactionType {
        PURCHASE, REFUND, TRANSFER, DEPOSIT, WITHDRAWAL
    }
    
    public enum TransactionStatus {
        PENDING, COMPLETED, CANCELLED, FAILED
    }
    
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }
    
    // Constructors
    public Transaction() {}
    
    public Transaction(User user, Merchant merchant, BigDecimal amount, String description) {
        this.user = user;
        this.merchant = merchant;
        this.amount = amount;
        this.description = description;
    }
    
    // Getters and Setters
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public User getUser() {
        return user;
    }
    
    public void setUser(User user) {
        this.user = user;
    }
    
    public Merchant getMerchant() {
        return merchant;
    }
    
    public void setMerchant(Merchant merchant) {
        this.merchant = merchant;
    }
    
    public BigDecimal getAmount() {
        return amount;
    }
    
    public void setAmount(BigDecimal amount) {
        this.amount = amount;
    }
    
    public String getDescription() {
        return description;
    }
    
    public void setDescription(String description) {
        this.description = description;
    }
    
    public Double getCarbonFootprint() {
        return carbonFootprint;
    }
    
    public void setCarbonFootprint(Double carbonFootprint) {
        this.carbonFootprint = carbonFootprint;
    }
    
    public Double getEnvironmentalImpactScore() {
        return environmentalImpactScore;
    }
    
    public void setEnvironmentalImpactScore(Double environmentalImpactScore) {
        this.environmentalImpactScore = environmentalImpactScore;
    }
    
    public SustainabilityRating getSustainabilityRating() {
        return sustainabilityRating;
    }
    
    public void setSustainabilityRating(SustainabilityRating sustainabilityRating) {
        this.sustainabilityRating = sustainabilityRating;
    }
    
    public TransactionType getTransactionType() {
        return transactionType;
    }
    
    public void setTransactionType(TransactionType transactionType) {
        this.transactionType = transactionType;
    }
    
    public TransactionStatus getStatus() {
        return status;
    }
    
    public void setStatus(TransactionStatus status) {
        this.status = status;
    }
    
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
    
    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
