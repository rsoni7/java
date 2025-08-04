package com.vibe.greenbank.repository;

import com.vibe.greenbank.entity.Merchant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface MerchantRepository extends JpaRepository<Merchant, Long> {
    
    Optional<Merchant> findByName(String name);
    
    List<Merchant> findByCategory(String category);
    
    @Query("SELECT m FROM Merchant m WHERE m.sustainabilityScore >= :minScore ORDER BY m.sustainabilityScore DESC")
    List<Merchant> findMerchantsBySustainabilityScore(@Param("minScore") Double minScore);
    
    @Query("SELECT m FROM Merchant m WHERE m.carbonImpactRating = :rating ORDER BY m.sustainabilityScore DESC")
    List<Merchant> findMerchantsByCarbonImpactRating(@Param("rating") Merchant.CarbonImpactRating rating);
    
    @Query("SELECT DISTINCT m.category FROM Merchant m ORDER BY m.category")
    List<String> findAllCategories();
    
    @Query("SELECT m FROM Merchant m WHERE m.ecoCertification IS NOT NULL ORDER BY m.sustainabilityScore DESC")
    List<Merchant> findEcoCertifiedMerchants();
    
    @Query("SELECT m FROM Merchant m WHERE LOWER(m.name) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR LOWER(m.category) LIKE LOWER(CONCAT('%', :searchTerm, '%'))")
    List<Merchant> searchMerchants(@Param("searchTerm") String searchTerm);
}
