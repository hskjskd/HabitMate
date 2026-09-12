package com.habitmate.backend.dailygoal.service;

import com.habitmate.backend.dailygoal.repository.DailyGoalRepository;
import org.springframework.stereotype.Service;

@Service
public class DailyGoalService {

    private final DailyGoalRepository dailyGoalRepository;

    public DailyGoalService(DailyGoalRepository dailyGoalRepository) {
        this.dailyGoalRepository = dailyGoalRepository;
    }
}