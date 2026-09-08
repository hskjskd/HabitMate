package com.habitmate.backend.record.service;

import com.habitmate.backend.record.entity.DailyRecord;
import com.habitmate.backend.record.repository.DailyRecordRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DailyRecordService {

    // DB 작업을 담당하는 Repository
    private final DailyRecordRepository dailyRecordRepository;

    // Repository를 Service에 연결
    public DailyRecordService(DailyRecordRepository dailyRecordRepository) {
        this.dailyRecordRepository = dailyRecordRepository;
    }

    // 전체 일일 기록 조회
    public List<DailyRecord> findAllRecords() {
        return dailyRecordRepository.findAll();

    }

    // 기록 한 개 조회
    public DailyRecord findRecordById(Long id) {
        return dailyRecordRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("기록을 찾을 수 없습니다."));
    }
}