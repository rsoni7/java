package com.vibe.greenbank.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "merchants")
public class Merchant {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @NotBlank(message = "Merchant name is required")
    @Size(max = 100)
    @Column(name = "name", nullable = false)
    private String name;
    
    @Size(max = 200)
    @Column(name = "category")
    private String category;
    
    @Size(max = 500)
    @Column(name = "description")
    private String description;
    
    @Column(name = "sustainability_score")
    private Double sustainabilityScore = 0.0;
    
    @Column(name = "carbon_impact_rating")
    @Enumerated(EnumType.STRING)
    private CarbonImpactRating carbonImpactRating = CarbonImpactRating.MEDIUM;
    
    @Column(name = "eco_certification")
    private String ecoCertification;
    
    @Column(name = "renewable_energy_usage")
    private Double renewableEnergyUsage = 0.0;
    
    @Column(name = "waste_reduction_score")
    private Double wasteReductionScore = 0.0;
    
    @Column(name = "location")
    private String location;
    
    @Column(name = "website")
    private String website;
    
    @Column(name = "created_at")
    private LocalDateTime createdAt;
    
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
    
    @OneToMany(mappedBy = "merchant", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<Transaction> transactions;
    
    public enum CarbonImpactRating {
        VERY_LOW, LOW, MEDIUM, HIGH, VERY_HIGH
    }
    
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }
    
    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
    
    // Constructors
    public Merchant() {}
    
    public Merchant(String name, String category, String description) {
        this.name = name;
        this.category = category;
        this.description = description;
    }
    
    // Getters and Setters
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public String getName() {
        return name;
    }
    
    public void setName(String name) {
        this.name = name;
    }
    
    public String getCategory() {
        return category;
    }
    
    public void setCategory(String category) {
        this.category = category;
    }
    
    public String getDescription() {
        return description;
    }
    
    public void setDescription(String description) {
        this.description = description;
    }
    
    public Double getSustainabilityScore() {
        return sustainabilityScore;
    }
    
    public void setSustainabilityScore(Double sustainabilityScore) {
        this.sustainabilityScore = sustainabilityScore;
    }
    
    public CarbonImpactRating getCarbonImpactRating() {
        return carbonImpactRating;
    }
    
    public void setCarbonImpactRating(CarbonImpactRating carbonImpactRating) {
        this.carbonImpactRating = carbonImpactRating;
    }
    
    public String getEcoCertification() {
        return ecoCertification;
    }
    
    public void setEcoCertification(String ecoCertification) {
        this.ecoCertification = ecoCertification;
    }
    
    public Double getRenewableEnergyUsage() {
        return renewableEnergyUsage;
    }
    
    public void setRenewableEnergyUsage(Double renewableEnergyUsage) {
        this.renewableEnergyUsage = renewableEnergyUsage;
    }
    
    public Double getWasteReductionScore() {
        return wasteReductionScore;
    }
    
    public void setWasteReductionScore(Double wasteReductionScore) {
        this.wasteReductionScore = wasteReductionScore;
    }
    
    public String getLocation() {
        return location;
    }
    
    public void setLocation(String location) {
        this.location = location;
    }
    
    public String getWebsite() {
        return website;
    }
    
    public void setWebsite(String website) {
        this.website = website;
    }
    
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
    
    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
    
    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
    
    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
    
    public List<Transaction> getTransactions() {
        return transactions;
    }
    
    public void setTransactions(List<Transaction> transactions) {
        this.transactions = transactions;
    }
}
