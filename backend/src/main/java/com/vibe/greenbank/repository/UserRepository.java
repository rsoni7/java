package com.vibe.greenbank.repository;

import com.vibe.greenbank.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.Optional;
import java.util.List;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    
    Optional<User> findByUsername(String username);
    
    Optional<User> findByEmail(String email);
    
    boolean existsByUsername(String username);
    
    boolean existsByEmail(String email);
    
    @Query("SELECT u FROM User u WHERE u.sustainabilityLevel = :level ORDER BY u.carbonScore DESC")
    List<User> findUsersBySustainabilityLevel(@Param("level") User.SustainabilityLevel level);
    
    @Query("SELECT u FROM User u WHERE u.carbonScore >= :minScore ORDER BY u.carbonScore DESC")
    List<User> findUsersByMinCarbonScore(@Param("minScore") Double minScore);
    
    @Query("SELECT COUNT(u) FROM User u WHERE u.sustainabilityLevel = :level")
    Long countUsersBySustainabilityLevel(@Param("level") User.SustainabilityLevel level);
}
