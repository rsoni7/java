package com.vibe.greenbank.service;

import com.vibe.greenbank.entity.Transaction;
import com.vibe.greenbank.entity.Merchant;
import com.vibe.greenbank.entity.User;
import com.vibe.greenbank.repository.TransactionRepository;
import com.vibe.greenbank.repository.MerchantRepository;
import com.vibe.greenbank.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.util.Map;
import java.util.HashMap;
import java.time.LocalDateTime;
import java.util.List;

@Service
@Transactional
public class ConsciousCommerceService {
    
    @Autowired
    private TransactionRepository transactionRepository;
    
    @Autowired
    private MerchantRepository merchantRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Value("${greenbank.merchants.sustainability.high-impact:10.0}")
    private Double highImpactScore;
    
    @Value("${greenbank.merchants.sustainability.medium-impact:5.0}")
    private Double mediumImpactScore;
    
    @Value("${greenbank.merchants.sustainability.low-impact:1.0}")
    private Double lowImpactScore;
    
    /**
     * Process a transaction with environmental impact evaluation
     */
    public Transaction processConsciousTransaction(Long userId, Long merchantId, BigDecimal amount, String description) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Merchant merchant = merchantRepository.findById(merchantId)
                .orElseThrow(() -> new RuntimeException("Merchant not found"));
        
        // Create transaction
        Transaction transaction = new Transaction(user, merchant, amount, description);
        
        // Calculate environmental impact
        calculateEnvironmentalImpact(transaction);
        
        // Update user's carbon score and sustainability level
        updateUserSustainabilityMetrics(user, transaction);
        
        // Save transaction
        Transaction savedTransaction = transactionRepository.save(transaction);
        
        // Update user balance
        user.setAccountBalance(user.getAccountBalance().subtract(amount));
        userRepository.save(user);
        
        return savedTransaction;
    }
    
    /**
     * Calculate environmental impact for a transaction
     */
    private void calculateEnvironmentalImpact(Transaction transaction) {
        Merchant merchant = transaction.getMerchant();
        BigDecimal amount = transaction.getAmount();
        
        // Calculate carbon footprint based on merchant category and amount
        double baseCarbonFootprint = calculateBaseCarbonFootprint(merchant.getCategory(), amount);
        
        // Apply merchant sustainability multiplier
        double sustainabilityMultiplier = getSustainabilityMultiplier(merchant);
        double finalCarbonFootprint = baseCarbonFootprint * sustainabilityMultiplier;
        
        transaction.setCarbonFootprint(finalCarbonFootprint);
        
        // Calculate environmental impact score (lower is better)
        double environmentalImpactScore = calculateEnvironmentalScore(finalCarbonFootprint, merchant.getSustainabilityScore());
        transaction.setEnvironmentalImpactScore(environmentalImpactScore);
        
        // Determine sustainability rating
        transaction.setSustainabilityRating(determineSustainabilityRating(environmentalImpactScore));
    }
    
    /**
     * Calculate base carbon footprint by category
     */
    private double calculateBaseCarbonFootprint(String category, BigDecimal amount) {
        double amountValue = amount.doubleValue();
        
        Map<String, Double> categoryMultipliers = Map.of(
            "Transportation", 0.5,
            "Food & Dining", 0.3,
            "Fashion & Clothing", 0.4,
            "Electronics", 0.6,
            "Home & Garden", 0.2,
            "Health & Fitness", 0.1,
            "Books & Education", 0.05,
            "Renewable Energy", -0.1  // Negative for positive impact
        );
        
        double multiplier = categoryMultipliers.getOrDefault(category, 0.25);
        return amountValue * multiplier;
    }
    
    /**
     * Get sustainability multiplier based on merchant rating
     */
    private double getSustainabilityMultiplier(Merchant merchant) {
        switch (merchant.getCarbonImpactRating()) {
            case VERY_LOW:
                return 0.2;
            case LOW:
                return 0.5;
            case MEDIUM:
                return 1.0;
            case HIGH:
                return 1.5;
            case VERY_HIGH:
                return 2.0;
            default:
                return 1.0;
        }
    }
    
    /**
     * Calculate environmental score
     */
    private double calculateEnvironmentalScore(double carbonFootprint, double merchantSustainabilityScore) {
        // Lower score is better (less environmental impact)
        double baseScore = Math.max(0, carbonFootprint);
        double merchantBonus = merchantSustainabilityScore / 10.0; // Max 10 points bonus
        return Math.max(0, baseScore - merchantBonus);
    }
    
    /**
     * Determine sustainability rating based on environmental score
     */
    private Transaction.SustainabilityRating determineSustainabilityRating(double environmentalScore) {
        if (environmentalScore < 1.0) {
            return Transaction.SustainabilityRating.EXCELLENT;
        } else if (environmentalScore < 5.0) {
            return Transaction.SustainabilityRating.GOOD;
        } else if (environmentalScore < 10.0) {
            return Transaction.SustainabilityRating.NEUTRAL;
        } else if (environmentalScore < 20.0) {
            return Transaction.SustainabilityRating.POOR;
        } else {
            return Transaction.SustainabilityRating.VERY_POOR;
        }
    }
    
    /**
     * Update user's sustainability metrics
     */
    private void updateUserSustainabilityMetrics(User user, Transaction transaction) {
        double currentScore = user.getCarbonScore();
        double transactionImpact = transaction.getEnvironmentalImpactScore();
        
        // Weighted average (70% historical, 30% current transaction)
        double newScore = (currentScore * 0.7) + (transactionImpact * 0.3);
        user.setCarbonScore(newScore);
        
        // Update sustainability level
        updateSustainabilityLevel(user);
    }
    
    /**
     * Update user's sustainability level based on carbon score
     */
    private void updateSustainabilityLevel(User user) {
        double score = user.getCarbonScore();
        
        if (score <= 2.0) {
            user.setSustainabilityLevel(User.SustainabilityLevel.SUSTAINABILITY_EXPERT);
        } else if (score <= 5.0) {
            user.setSustainabilityLevel(User.SustainabilityLevel.GREEN_CHAMPION);
        } else if (score <= 10.0) {
            user.setSustainabilityLevel(User.SustainabilityLevel.ECO_CONSCIOUS);
        } else {
            user.setSustainabilityLevel(User.SustainabilityLevel.BEGINNER);
        }
    }
    
    /**
     * Get user's sustainability dashboard data
     */
    public Map<String, Object> getUserSustainabilityDashboard(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        LocalDateTime lastMonth = LocalDateTime.now().minusMonths(1);
        
        Map<String, Object> dashboard = new HashMap<>();
        dashboard.put("user", user);
        dashboard.put("carbonScore", user.getCarbonScore());
        dashboard.put("sustainabilityLevel", user.getSustainabilityLevel());
        
        // Recent transactions
        List<Transaction> recentTransactions = transactionRepository.findByUserOrderByCreatedAtDesc(user);
        dashboard.put("recentTransactions", recentTransactions.subList(0, Math.min(10, recentTransactions.size())));
        
        // Monthly stats
        BigDecimal monthlySpending = transactionRepository.getTotalAmountByUserSince(user, lastMonth);
        Double monthlyCarbonFootprint = transactionRepository.getAverageCarbonFootprintByUserSince(user, lastMonth);
        Long positiveTransactions = transactionRepository.countPositiveTransactionsByUserSince(user, lastMonth);
        
        dashboard.put("monthlySpending", monthlySpending);
        dashboard.put("monthlyCarbonFootprint", monthlyCarbonFootprint);
        dashboard.put("positiveTransactionsCount", positiveTransactions);
        
        return dashboard;
    }
    
    /**
     * Get environmental impact insights for a transaction
     */
    public Map<String, Object> getTransactionInsights(Long transactionId) {
        Transaction transaction = transactionRepository.findById(transactionId)
                .orElseThrow(() -> new RuntimeException("Transaction not found"));
        
        Map<String, Object> insights = new HashMap<>();
        insights.put("transaction", transaction);
        insights.put("carbonFootprint", transaction.getCarbonFootprint());
        insights.put("sustainabilityRating", transaction.getSustainabilityRating());
        insights.put("environmentalImpactScore", transaction.getEnvironmentalImpactScore());
        
        // Suggestions for improvement
        insights.put("suggestions", generateImprovementSuggestions(transaction));
        
        return insights;
    }
    
    /**
     * Generate improvement suggestions for transactions
     */
    private List<String> generateImprovementSuggestions(Transaction transaction) {
        List<String> suggestions = List.of(
            "Consider choosing merchants with better sustainability ratings",
            "Look for eco-certified businesses in your area", 
            "Try to reduce transaction amounts for high-impact categories",
            "Explore renewable energy and sustainable product options",
            "Use public transportation or eco-friendly travel options"
        );
        
        return suggestions;
    }
}
