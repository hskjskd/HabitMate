/* 선택한 챌린지 */

const params = new URLSearchParams(window.location.search);

const challengeId = Number(params.get("id"));

/* 현재 사용자 */
let currentUserId = null;

/* 로그인 사용자 가져오기 */
async function loadCurrentUser() {
  const response = await fetch("http://127.0.0.1:8080/api/me", {
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error("로그인 사용자 조회 실패");
  }

  const user = await response.json();

  if (!user) {
    location.href = "login.html";
    return false;
  }

  currentUserId = user.userId;

  console.log("현재 로그인 사용자 ID:", currentUserId);

  return true;
}

/* 챌린지 */

let challenge = null;

/* 참여자 */

let participants = [];

/* 현재 사용자 참여 정보 */

let myParticipant = null;

/* 개인 기록 */

const personalRecords =
  JSON.parse(localStorage.getItem("personalRecords")) || [];

/* 날짜 문자열 */

function getDateText(date) {
  const year = date.getFullYear();

  const month = String(date.getMonth() + 1).padStart(2, "0");

  const day = String(date.getDate()).padStart(2, "0");

  return year + "-" + month + "-" + day;
}

/* 요일 */

function getDayName(date) {
  const dayNames = ["일", "월", "화", "수", "목", "금", "토"];

  return dayNames[date.getDay()];
}

/* 최대 연속 성공일 계산 */

function calculateMaxStreak(records) {
  if (!Array.isArray(records) || records.length === 0) {
    return 0;
  }

  const successRecords = records
    .filter(function (record) {
      return record.success === true;
    })
    .sort(function (a, b) {
      return (
        new Date(a.recordDate + "T00:00:00") -
        new Date(b.recordDate + "T00:00:00")
      );
    });

  if (successRecords.length === 0) {
    return 0;
  }

  let maxStreak = 1;
  let currentStreak = 1;

  for (let i = 1; i < successRecords.length; i++) {
    const previousDate = new Date(
      successRecords[i - 1].recordDate + "T00:00:00",
    );

    const currentDate = new Date(successRecords[i].recordDate + "T00:00:00");

    const difference = Math.round(
      (currentDate - previousDate) / (1000 * 60 * 60 * 24),
    );

    if (difference === 1) {
      currentStreak++;

      if (currentStreak > maxStreak) {
        maxStreak = currentStreak;
      }
    } else if (difference > 1) {
      currentStreak = 1;
    }
  }

  return maxStreak;
}

/* 7일 기록 표시 */

function renderWeekRecords() {
  const recordDays = document.querySelector(".record-days");

  if (!recordDays || !challenge || !myParticipant) {
    return;
  }

  recordDays.innerHTML = "";

  const records = Array.isArray(myParticipant.checkRecords)
    ? myParticipant.checkRecords
    : [];

  const startDate = new Date(challenge.startDate + "T00:00:00");

  const period = Number(challenge.period) || 1;

  for (let i = 0; i < period; i++) {
    const date = new Date(startDate);

    date.setDate(startDate.getDate() + i);

    const dateText = getDateText(date);

    const record = records.find(function (item) {
      return item.recordDate === dateText;
    });

    const recordDay = document.createElement("div");

    recordDay.className = "record-day";

    let mark = "-";

    if (record) {
      if (record.success === true) {
        mark = "✓";
      } else {
        mark = "×";

        recordDay.classList.add("fail");
      }
    }

    recordDay.innerHTML = `
      <p>${getDayName(date)}</p>
      <span>${mark}</span>
    `;

    recordDays.append(recordDay);
  }
}

/* 참여자 최종 순위 */

function renderRanking() {
  const rankingList = document.querySelector(".ranking-list");

  if (!rankingList || !challenge) {
    return;
  }

  rankingList.innerHTML = "";

  const rankingData = participants.map(function (participant) {
    const records = Array.isArray(participant.checkRecords)
      ? participant.checkRecords
      : [];

    const successDays = records.filter(function (record) {
      return record.success === true;
    }).length;

    let rate = Math.round(
      (successDays / (Number(challenge.period) || 1)) * 100,
    );

    if (rate > 100) {
      rate = 100;
    }

    return {
      participant: participant,
      successDays: successDays,
      rate: rate,
    };
  });

  /* 달성률 높은 순서 */

  rankingData.sort(function (a, b) {
    if (b.rate !== a.rate) {
      return b.rate - a.rate;
    }

    return b.successDays - a.successDays;
  });

  /* 순위 출력 */

  rankingData.forEach(function (item, index) {
    const participant = item.participant;

    const isMe = String(participant.userId) === String(currentUserId);

    const rankingItem = document.createElement("div");

    rankingItem.className = "ranking-item";

    if (isMe) {
      rankingItem.classList.add("me");
    }

    let participantName = "참여자 " + participant.userId;

    if (isMe) {
      participantName = "나";
    }

    rankingItem.innerHTML = `
      <span>${index + 1}</span>

      <p>${participantName}</p>

      <div class="ranking-progress">
        <div
          class="ranking-progress-bar"
          style="width: ${item.rate}%"
        ></div>
      </div>

      <strong>${item.rate}%</strong>
    `;

    rankingList.append(rankingItem);
  });
}

/* 리포트 표시 */

function renderReport() {
  if (!challenge || !myParticipant) {
    return;
  }

  /* 챌린지 정보 */

  const challengeIcon = document.querySelector(".challenge-icon span");

  const challengeTitle = document.querySelector(".challenge-text h3");

  const challengeDescription =
    document.querySelectorAll(".challenge-text p")[0];

  const challengePeriod = document.querySelectorAll(".challenge-text p")[1];

  /* 아이콘 */

  if (challengeIcon) {
    challengeIcon.innerText = challenge.icon || "🎯";
  }

  /* 제목 */

  if (challengeTitle) {
    challengeTitle.innerText = challenge.title;
  }

  /* 설명 */

  if (challengeDescription) {
    challengeDescription.innerText =
      challenge.description || "설정된 설명이 없습니다.";
  }

  /* 기간 */

  if (challengePeriod) {
    challengePeriod.innerText =
      challenge.startDate +
      " ~ " +
      challenge.endDate +
      " (" +
      challenge.period +
      "일)";
  }

  /* 상단 안내 문구 */

  const reportDescription = document.querySelector(".report-title p");

  if (reportDescription) {
    reportDescription.innerText =
      challenge.period + "일간의 도전, 어떤 변화가 있었는지 확인해보세요.";
  }

  /* 개인 성공 일수 */

  let successDays = 0;

  if (Array.isArray(myParticipant.checkRecords)) {
    successDays = myParticipant.checkRecords.filter(function (record) {
      return record.success === true;
    }).length;
  } else if (myParticipant.successDays) {
    successDays = Number(myParticipant.successDays);
  }

  /* 최종 달성률 */

  let finalRate = Math.round((successDays / (challenge.period || 1)) * 100);

  if (finalRate > 100) {
    finalRate = 100;
  }

  const resultRate = document.querySelector(".result-rate strong");

  if (resultRate) {
    resultRate.innerText = finalRate + "%";
  }

  /* 진행률 바 */

  const progressBar = document.querySelector(".result-progress .progress-bar");

  if (progressBar) {
    progressBar.style.width = finalRate + "%";
  }

  /* 성공일 */

  const resultProgressText = document.querySelector(".result-progress p");

  if (resultProgressText) {
    resultProgressText.innerHTML =
      "<strong>" +
      successDays +
      "일 성공</strong> / " +
      challenge.period +
      "일";
  }

  /* 실패일 */

  let failDays = 0;

  if (Array.isArray(myParticipant.checkRecords)) {
    failDays = myParticipant.checkRecords.filter(function (record) {
      return record.success === false;
    }).length;
  }

  /* 최대 연속 성공일 */

  const maxStreak = calculateMaxStreak(myParticipant.checkRecords || []);

  /* 성공 / 실패 / 연속 성공 */

  const summaryItems = document.querySelectorAll(".summary-item");

  /* 성공 기록 */

  if (summaryItems[0]) {
    const value = summaryItems[0].querySelector("strong");

    if (value) {
      value.innerText = successDays + "일";
    }
  }

  /* 실패 기록 */

  if (summaryItems[1]) {
    const value = summaryItems[1].querySelector("strong");

    if (value) {
      value.innerText = failDays + "일";
    }
  }

  /* 최대 연속 성공 */

  if (summaryItems[2]) {
    const value = summaryItems[2].querySelector("strong");

    if (value) {
      value.innerText = maxStreak + "일";
    }
  }

  /* 종료 날짜 */

  const today = new Date();

  today.setHours(0, 0, 0, 0);

  const endDate = new Date(challenge.endDate + "T00:00:00");

  endDate.setHours(0, 0, 0, 0);

  let passedDays = Math.floor((today - endDate) / (1000 * 60 * 60 * 24));

  if (passedDays < 0) {
    passedDays = 0;
  }

  const challengeEnd = document.querySelector(".challenge-end strong");

  if (challengeEnd) {
    challengeEnd.innerText = "D+" + passedDays;
  }

  /* 체중 / 컨디션 변화 */

  const start = new Date(challenge.startDate + "T00:00:00");

  start.setHours(0, 0, 0, 0);

  /* 챌린지 시작 7일 전 */

  const beforeStart = new Date(start);

  beforeStart.setDate(beforeStart.getDate() - 7);

  /* 챌린지 시작 전 기록 */

  const beforeRecords = personalRecords.filter(function (record) {
    const recordDate = new Date(record.date);

    recordDate.setHours(0, 0, 0, 0);

    return recordDate >= beforeStart && recordDate < start;
  });

  /* 챌린지 기간 기록 */

  const duringRecords = personalRecords.filter(function (record) {
    const recordDate = new Date(record.date);

    recordDate.setHours(0, 0, 0, 0);

    return recordDate >= start && recordDate <= endDate;
  });

  /* 평균 계산 */

  function calculateAverage(records, property) {
    const values = records
      .map(function (record) {
        return record[property];
      })
      .filter(function (value) {
        return (
          value !== null && value !== undefined && !Number.isNaN(Number(value))
        );
      });

    if (values.length === 0) {
      return null;
    }

    const total = values.reduce(function (sum, value) {
      return sum + Number(value);
    }, 0);

    return total / values.length;
  }

  /* 체중 평균 */

  const beforeWeight = calculateAverage(beforeRecords, "weight");

  const duringWeight = calculateAverage(duringRecords, "weight");

  /* 컨디션 평균 */

  const beforeCondition = calculateAverage(beforeRecords, "condition");

  const duringCondition = calculateAverage(duringRecords, "condition");

  /* 변화 카드 */

  const changeCards = document.querySelectorAll(".change-card");

  /* 체중 카드 */

  if (changeCards[0]) {
    const weightValues = changeCards[0].querySelectorAll(
      ".change-value > div strong",
    );

    const weightChange = changeCards[0].querySelector(".change-value > strong");

    /* 챌린지 전 체중 */

    if (weightValues[0]) {
      if (beforeWeight !== null) {
        weightValues[0].innerText = beforeWeight.toFixed(1) + "kg";
      } else {
        weightValues[0].innerText = "기록 없음";
      }
    }

    /* 챌린지 중 체중 */

    if (weightValues[1]) {
      if (duringWeight !== null) {
        weightValues[1].innerText = duringWeight.toFixed(1) + "kg";
      } else {
        weightValues[1].innerText = "기록 없음";
      }
    }

    /* 체중 변화량 */

    if (weightChange) {
      if (beforeWeight !== null && duringWeight !== null) {
        const difference = duringWeight - beforeWeight;

        if (difference < 0) {
          weightChange.innerText = "↓ " + difference.toFixed(1) + "kg";
        } else if (difference > 0) {
          weightChange.innerText = "↑ +" + difference.toFixed(1) + "kg";
        } else {
          weightChange.innerText = "변화 없음";
        }
      } else {
        weightChange.innerText = "-";
      }
    }
  }

  /* 컨디션 카드 */

  if (changeCards[1]) {
    const conditionValues = changeCards[1].querySelectorAll(
      ".change-value > div strong",
    );

    const conditionChange = changeCards[1].querySelector(
      ".change-value > strong",
    );

    /* 챌린지 전 컨디션 */

    if (conditionValues[0]) {
      if (beforeCondition !== null) {
        conditionValues[0].innerText = beforeCondition.toFixed(1);
      } else {
        conditionValues[0].innerText = "기록 없음";
      }
    }

    /* 챌린지 중 컨디션 */

    if (conditionValues[1]) {
      if (duringCondition !== null) {
        conditionValues[1].innerText = duringCondition.toFixed(1);
      } else {
        conditionValues[1].innerText = "기록 없음";
      }
    }

    /* 컨디션 변화량 */

    if (conditionChange) {
      if (beforeCondition !== null && duringCondition !== null) {
        const difference = duringCondition - beforeCondition;

        if (difference > 0) {
          conditionChange.innerText = "↑ +" + difference.toFixed(1);
        } else if (difference < 0) {
          conditionChange.innerText = "↓ " + difference.toFixed(1);
        } else {
          conditionChange.innerText = "변화 없음";
        }
      } else {
        conditionChange.innerText = "-";
      }
    }
  }

  /* 7일 기록 */

  renderWeekRecords();

  /* 참여자 최종 순위 */

  renderRanking();

  /* 리포트 코멘트 */

  const commentTexts = document.querySelectorAll(".comment-bubble p");

  if (commentTexts[0]) {
    commentTexts[0].innerText =
      challenge.period + "일 동안 " + successDays + "일 성공했어요!";
  }

  if (commentTexts[1]) {
    commentTexts[1].innerText = "최종 달성률은 " + finalRate + "%예요.";
  }

  if (commentTexts[2]) {
    commentTexts[2].innerText = "다음 챌린지도 꾸준히 도전해봐요!";
  }
}

/* 챌린지 삭제 */

const deleteButton = document.querySelector(".delete-button");

/* 챌린지 삭제 */

if (deleteButton) {
  deleteButton.addEventListener("click", async function () {
    if (!myParticipant || myParticipant.role !== "owner") {
      alert("챌린지를 만든 사람만 삭제할 수 있어요.");

      return;
    }

    const result = confirm("이 챌린지와 종료 리포트를 삭제하시겠어요?");

    if (result === false) {
      return;
    }

    try {
      const response = await fetch(
        "http://127.0.0.1:8080/api/challenges/" + challengeId,
        {
          method: "DELETE",
        },
      );

      if (!response.ok) {
        throw new Error("챌린지 삭제 실패: " + response.status);
      }

      alert("챌린지가 삭제되었어요.");

      location.href = "challenge-list.html";
    } catch (error) {
      console.error("챌린지 삭제 오류:", error);

      alert("챌린지를 삭제하는 중 오류가 발생했습니다.");
    }
  });
}

/* 리포트 데이터 불러오기 */

async function loadChallengeReport() {
  if (!challengeId) {
    alert("챌린지 정보가 올바르지 않아요.");

    location.href = "challenge-list.html";

    return;
  }

  try {
    /* 챌린지 DB 조회 */

    const challengeResponse = await fetch(
      "http://127.0.0.1:8080/api/challenges/" + challengeId,
    );

    if (!challengeResponse.ok) {
      throw new Error("챌린지 조회 실패: " + challengeResponse.status);
    }

    challenge = await challengeResponse.json();

    console.log("DB 챌린지:", challenge);

    /* 참여자 DB 조회 */

    const participantResponse = await fetch(
      "http://127.0.0.1:8080/api/challenge-participants/challenge/" +
        challengeId,
    );

    if (!participantResponse.ok) {
      throw new Error("참여자 조회 실패: " + participantResponse.status);
    }

    participants = await participantResponse.json();

    console.log("DB 참여자:", participants);

    /* 현재 사용자 참여 정보 */

    myParticipant = participants.find(function (participant) {
      return (
        String(participant.challengeId) === String(challengeId) &&
        String(participant.userId) === String(currentUserId)
      );
    });

    /* 참여 정보 없음 */

    if (!myParticipant) {
      alert("참여 정보를 찾을 수 없어요.");

      location.href = "challenge-list.html";

      return;
    }

    /* 모든 참여자의 인증 기록 DB 조회 */

    await Promise.all(
      participants.map(async function (participant) {
        const recordResponse = await fetch(
          "http://127.0.0.1:8080/api/challenge-records/member/" +
            participant.memberId,
        );

        if (!recordResponse.ok) {
          throw new Error("인증 기록 조회 실패: " + recordResponse.status);
        }

        participant.checkRecords = await recordResponse.json();

        console.log(
          "참여자 " + participant.userId + " 인증 기록:",
          participant.checkRecords,
        );
      }),
    );

    /* 현재 사용자 참여 정보 다시 확인 */

    myParticipant = participants.find(function (participant) {
      return (
        String(participant.challengeId) === String(challengeId) &&
        String(participant.userId) === String(currentUserId)
      );
    });

    /* 방장이 아니면 삭제 버튼 숨김 */

    if (deleteButton && myParticipant.role !== "owner") {
      deleteButton.style.display = "none";
    }

    /* 리포트 출력 */

    renderReport();
  } catch (error) {
    console.error("챌린지 리포트 조회 오류:", error);

    alert("챌린지 정보를 찾을 수 없어요.");

    location.href = "challenge-list.html";
  }
}

/* 처음 실행 */
async function init() {
  const isLogin = await loadCurrentUser();

  if (!isLogin) {
    return;
  }

  await loadChallengeReport();
}

init();
