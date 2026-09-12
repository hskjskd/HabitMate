package com.habitmate.backend.dailygoal.service;

import com.habitmate.backend.dailygoal.entity.DailyGoal;
import com.habitmate.backend.dailygoal.repository.DailyGoalRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DailyGoalService {

    private final DailyGoalRepository dailyGoalRepository;

    public DailyGoalService(DailyGoalRepository dailyGoalRepository) {
        this.dailyGoalRepository = dailyGoalRepository;
    }

    // 전체 목표 조회
    public List<DailyGoal> findAllGoals() {
        return dailyGoalRepository.findAll();
    }
}