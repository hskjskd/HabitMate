const challengeList = document.querySelector(".challenge-list");
const tabButtons = document.querySelectorAll(".tab-button");

const inviteCodeInput = document.querySelector("#invite-code");
const inviteCheckButton = document.querySelector("#invite-check-button");
const inviteMessage = document.querySelector("#invite-message");

const joinChallengeBox = document.querySelector("#join-challenge-box");
const joinChallengeTitle = document.querySelector("#join-challenge-title");
const joinChallengePeriod = document.querySelector("#join-challenge-period");
const joinCategory = document.querySelector(".join-category");

const personalGoalInput = document.querySelector("#personal-goal");
const goalUnit = document.querySelector("#goal-unit");
const joinChallengeButton = document.querySelector("#join-challenge-button");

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

let challenges = [];
let participants = [];
let selectedChallenge = null;

const today = new Date();
today.setHours(0, 0, 0, 0);

/* 공통 함수 */

function createDate(dateText) {
  return new Date(dateText + "T00:00:00");
}

function getGoalUnit(unit) {
  if (unit === "step") {
    return "보";
  }

  if (unit === "liter" || unit === "l" || unit === "L") {
    return "L";
  }

  if (unit === "ml") {
    return "ml";
  }

  if (unit === "minute") {
    return "분";
  }

  if (unit === "time") {
    return "회";
  }

  if (unit === "hour") {
    return "시간";
  }

  return unit || "";
}

function getCategoryName(category) {
  if (category === "exercise") {
    return "운동";
  }

  if (category === "diet") {
    return "식단";
  }

  if (category === "water") {
    return "물 마시기";
  }

  if (category === "sleep") {
    return "수면";
  }

  if (category === "custom") {
    return "직접 설정";
  }

  return "챌린지";
}

function getMyParticipant(challengeId) {
  return participants.find(function (participant) {
    return (
      String(participant.challengeId) === String(challengeId) &&
      String(participant.userId) === String(currentUserId)
    );
  });
}

function getSuccessDays(participant) {
  if (!participant) {
    return 0;
  }

  const records = Array.isArray(participant.checkRecords)
    ? participant.checkRecords
    : [];

  return records.filter(function (record) {
    return record.success === true;
  }).length;
}

/* 참여자 목록 조회 */

async function loadParticipants() {
  const response = await fetch(
    "http://127.0.0.1:8080/api/challenge-participants",
  );

  if (!response.ok) {
    throw new Error("참여자 목록 조회 실패: " + response.status);
  }

  participants = await response.json();

  console.log("DB 참여자 목록:", participants);
}

/* 인증 기록 조회 */

async function loadCheckRecords() {
  await Promise.all(
    participants.map(async function (participant) {
      const response = await fetch(
        "http://127.0.0.1:8080/api/challenge-records/member/" +
          participant.memberId,
      );

      if (!response.ok) {
        throw new Error("인증 기록 조회 실패: " + response.status);
      }

      participant.checkRecords = await response.json();

      console.log("DB 인증 기록:", participant.checkRecords);
    }),
  );
}

/* 챌린지 목록 조회 */

async function loadChallenges() {
  try {
    const response = await fetch("http://127.0.0.1:8080/api/challenges");

    if (!response.ok) {
      throw new Error("챌린지 목록 조회 실패: " + response.status);
    }

    challenges = await response.json();

    console.log("DB 챌린지 목록:", challenges);

    challenges = challenges.filter(function (challenge) {
      return (
        challenge &&
        challenge.challengeId !== undefined &&
        challenge.challengeId !== null &&
        challenge.title &&
        challenge.startDate &&
        challenge.endDate
      );
    });

    challenges.forEach(function (challenge) {
      const challengeEndDate = createDate(challenge.endDate);

      if (today > challengeEndDate) {
        challenge.status = "completed";
      } else {
        challenge.status = "ongoing";
      }
    });

    await loadParticipants();

    await loadCheckRecords();

    renderChallenges("ongoing");
  } catch (error) {
    console.error("챌린지 목록 조회 오류:", error);

    challengeList.innerHTML = "";

    const errorMessage = document.createElement("div");

    errorMessage.className = "challenge-empty";
    errorMessage.innerText = "챌린지 목록을 불러오지 못했어요.";

    challengeList.append(errorMessage);
  }
}

/* 챌린지 목록 출력 */

function renderChallenges(status) {
  challengeList.innerHTML = "";

  const filteredChallenges = challenges.filter(function (challenge) {
    const myParticipant = getMyParticipant(challenge.challengeId);

    return challenge.status === status && myParticipant;
  });

  if (filteredChallenges.length === 0) {
    const emptyMessage = document.createElement("div");

    emptyMessage.className = "challenge-empty";

    if (status === "ongoing") {
      emptyMessage.innerText = "진행 중인 챌린지가 없어요.";
    } else {
      emptyMessage.innerText = "완료한 챌린지가 없어요.";
    }

    challengeList.append(emptyMessage);

    return;
  }

  filteredChallenges.forEach(function (challenge) {
    const challengeCard = document.createElement("article");

    challengeCard.className = "challenge-card";

    const challengeEndDate = createDate(challenge.endDate);

    let remainingDays = Math.ceil(
      (challengeEndDate - today) / (1000 * 60 * 60 * 24),
    );

    if (remainingDays < 0) {
      remainingDays = 0;
    }

    const myParticipant = getMyParticipant(challenge.challengeId);

    const successDays = getSuccessDays(myParticipant);

    if (myParticipant) {
      myParticipant.successDays = successDays;
    }

    const period = Number(challenge.period) || 1;

    let progress = Math.round((successDays / period) * 100);

    if (progress > 100) {
      progress = 100;
    }

    let dateText = "";

    if (challenge.status === "completed") {
      dateText = "완료";
    } else {
      dateText = "D-" + remainingDays;
    }

    let participationText = "";

    if (challenge.status === "completed") {
      participationText = successDays + " / " + period + "일 완료";
    } else {
      participationText = successDays + " / " + period + "일 참여 중";
    }

    let detailPage = "";

    if (challenge.status === "completed") {
      detailPage =
        "challenge-report.html?id=" + encodeURIComponent(challenge.challengeId);
    } else {
      detailPage =
        "challenge-detail.html?id=" + encodeURIComponent(challenge.challengeId);
    }

    challengeCard.innerHTML = `
      <div class="challenge-icon">
        <span>${challenge.icon || "🎯"}</span>
      </div>

      <div class="challenge-info">
        <div class="challenge-title">
          <h2>${challenge.title}</h2>
          <strong>${dateText}</strong>
        </div>

        <p>${participationText}</p>

        <div class="challenge-progress-area">
          <div class="challenge-progress">
            <div
              class="challenge-progress-bar"
              style="width: ${progress}%;"
            ></div>
          </div>

          <strong>${progress}%</strong>
        </div>
      </div>

      <a
        href="${detailPage}"
        class="detail-button"
        aria-label="챌린지 상세 보기"
      >
        &gt;
      </a>
    `;

    challengeList.append(challengeCard);
  });
}

/* 탭 */

tabButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    tabButtons.forEach(function (item) {
      item.classList.remove("active");
    });

    button.classList.add("active");

    const status = button.dataset.status;

    renderChallenges(status);
  });
});

/* 초대코드 확인 */

inviteCheckButton.addEventListener("click", function () {
  const inputCode = inviteCodeInput.value.trim().toUpperCase();

  if (!inputCode) {
    inviteMessage.innerText = "초대코드를 입력해주세요.";

    selectedChallenge = null;
    joinChallengeBox.classList.add("hidden");

    return;
  }

  selectedChallenge = challenges.find(function (challenge) {
    return (
      challenge.inviteCode && challenge.inviteCode.toUpperCase() === inputCode
    );
  });

  if (!selectedChallenge) {
    inviteMessage.innerText = "일치하는 초대코드가 없어요.";

    joinChallengeBox.classList.add("hidden");

    return;
  }

  if (selectedChallenge.status === "completed") {
    inviteMessage.innerText = "이미 종료된 챌린지예요.";

    joinChallengeBox.classList.add("hidden");

    selectedChallenge = null;

    return;
  }

  const myParticipant = getMyParticipant(selectedChallenge.challengeId);

  if (myParticipant) {
    inviteMessage.innerText = "이미 참여 중인 챌린지예요.";

    joinChallengeBox.classList.add("hidden");

    selectedChallenge = null;

    return;
  }

  inviteMessage.innerText = "참여할 챌린지를 확인했어요.";

  if (joinCategory) {
    const categoryName = getCategoryName(selectedChallenge.category);

    joinCategory.innerText =
      (selectedChallenge.icon || "🎯") + " " + categoryName;
  }

  joinChallengeTitle.innerText = selectedChallenge.title;

  joinChallengePeriod.innerText =
    selectedChallenge.startDate + " ~ " + selectedChallenge.endDate;

  const selectedUnit = selectedChallenge.goalUnit || "";

  goalUnit.innerText = getGoalUnit(selectedUnit);

  personalGoalInput.value = "";

  joinChallengeBox.classList.remove("hidden");
});

inviteCodeInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    inviteCheckButton.click();
  }
});

/* 챌린지 참여 */

joinChallengeButton.addEventListener("click", async function () {
  if (!selectedChallenge) {
    alert("초대코드를 먼저 확인해주세요.");

    return;
  }

  const personalGoal = Number(personalGoalInput.value);

  if (Number.isNaN(personalGoal) || personalGoal <= 0) {
    alert("나의 목표를 입력해주세요.");

    personalGoalInput.focus();

    return;
  }

  const alreadyJoined = participants.some(function (participant) {
    return (
      String(participant.challengeId) ===
        String(selectedChallenge.challengeId) &&
      String(participant.userId) === String(currentUserId)
    );
  });

  if (alreadyJoined) {
    alert("이미 참여 중인 챌린지예요.");

    return;
  }

  const selectedUnit = selectedChallenge.goalUnit || "";

  const participantData = {
    challengeId: selectedChallenge.challengeId,
    userId: currentUserId,
    role: "member",
    personalGoal: personalGoal,
    goalUnit: selectedUnit,
  };

  try {
    const response = await fetch(
      "http://127.0.0.1:8080/api/challenge-participants",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(participantData),
      },
    );

    if (!response.ok) {
      throw new Error("챌린지 참여 실패: " + response.status);
    }

    const savedParticipant = await response.json();

    participants.push(savedParticipant);

    console.log("저장된 참여자:", savedParticipant);

    alert("챌린지에 참여했어요!");

    location.href =
      "challenge-detail.html?id=" +
      encodeURIComponent(selectedChallenge.challengeId);
  } catch (error) {
    console.error("챌린지 참여 오류:", error);

    alert("챌린지 참여 중 오류가 발생했습니다.");
  }
});

/* 처음 화면 */
async function init() {
  const isLogin = await loadCurrentUser();

  if (!isLogin) {
    return;
  }

  await loadChallenges();
}

init();
