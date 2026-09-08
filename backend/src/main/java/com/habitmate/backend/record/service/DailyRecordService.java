package com.habitmate.backend.record.service;

import com.habitmate.backend.record.entity.DailyRecord;
import com.habitmate.backend.record.repository.DailyRecordRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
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

    // 새 일일 기록 저장
    public DailyRecord saveRecord(DailyRecord dailyRecord) {
        return dailyRecordRepository.save(dailyRecord);
    }

    // 일일 기록 수정
    public DailyRecord updateRecord(
            Long id,
            BigDecimal weight,
            Short condition,
            String memo
    ) {
        DailyRecord record = dailyRecordRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("기록을 찾을 수 없습니다."));

        record.updateRecord(weight, condition, memo);

        return dailyRecordRepository.save(record);
    }
    // 일일 기록 삭제
    public void deleteRecord(Long id) {
        dailyRecordRepository.deleteById(id);
    }
}