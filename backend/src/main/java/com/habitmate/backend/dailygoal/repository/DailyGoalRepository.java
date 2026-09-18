package com.habitmate.backend.dailygoal.repository;

import com.habitmate.backend.dailygoal.entity.DailyGoal;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DailyGoalRepository
        extends JpaRepository<DailyGoal, Long> {
}