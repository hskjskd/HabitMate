package com.habitmate.backend.challenge.repository;

import com.habitmate.backend.challenge.entity.Challenge;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ChallengeRepository extends JpaRepository<Challenge, Long> {
}