/* 현재 사용자 */
let user = null;
let currentUserId = null;

/* 챌린지 */
let challenges = [];

/* 챌린지 참여자 */
let participants = [];

/* 프로필 화면 */
const profileImage = document.querySelector(".profile-image");
const profileName = document.querySelector(".profile-text h2");
const profileEmail = document.querySelector(".profile-text p");

/* 로그인 사용자 가져오기 */
async function loadCurrentUser() {
  const response = await fetch("http://127.0.0.1:8080/api/me", {
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error("로그인 사용자 조회 실패");
  }

  user = await response.json();

  /* 로그인하지 않은 경우 */
  if (!user) {
    window.location.href = "login.html";
    return false;
  }

  currentUserId = user.userId;

  console.log("현재 로그인 사용자:", user);
  console.log("현재 로그인 사용자 ID:", currentUserId);

  /* 회원 정보 표시 */
  profileName.innerText = user.nickname;
  profileEmail.innerText = user.email;

  /* 프로필 첫 글자 */
  if (user.nickname) {
    profileImage.innerText = user.nickname.charAt(0);
  }

  return true;
}

/* 챌린지 통계 */
const statisticItems = document.querySelectorAll(".statistic-item");

/* 내 챌린지 참여 정보 가져오기 */
function getMyParticipant(challengeId) {
  return participants.find(function (participant) {
    return (
      String(participant.challengeId) === String(challengeId) &&
      String(participant.userId) === String(currentUserId)
    );
  });
}

/* 날짜 문자열 */
function getDateText(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return year + "-" + month + "-" + day;
}

/* 챌린지 참여자 DB 조회 */
async function loadParticipants() {
  const response = await fetch(
    "http://127.0.0.1:8080/api/challenge-participants",
  );

  if (!response.ok) {
    throw new Error("참여자 조회 실패: " + response.status);
  }

  participants = await response.json();

  console.log("DB 참여자 목록:", participants);
}

/* 인증 기록 DB 조회 */
async function loadCheckRecords() {
  const myParticipants = participants.filter(function (participant) {
    return String(participant.userId) === String(currentUserId);
  });

  await Promise.all(
    myParticipants.map(async function (participant) {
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

/* 챌린지 DB 조회 */
async function loadChallenges() {
  try {
    const response = await fetch(
      "http://127.0.0.1:8080/api/challenges",
    );

    if (!response.ok) {
      throw new Error("챌린지 조회 실패: " + response.status);
    }

    const allChallenges = await response.json();

    console.log("DB 챌린지 목록:", allChallenges);

    await loadParticipants();

    await loadCheckRecords();

    /* 내가 참여한 챌린지만 가져오기 */
    challenges = allChallenges.filter(function (challenge) {
      return getMyParticipant(challenge.challengeId);
    });

    /* 챌린지 상태 계산 */
    const today = new Date();

    today.setHours(0, 0, 0, 0);

    challenges.forEach(function (challenge) {
      const endDate = new Date(challenge.endDate + "T00:00:00");

      if (today > endDate) {
        challenge.status = "completed";
      } else {
        challenge.status = "ongoing";
      }
    });

    renderStatistics();
  } catch (error) {
    console.error("마이페이지 챌린지 조회 오류:", error);
  }
}

/* 챌린지 통계 출력 */
function renderStatistics() {
  /* 총 참여 챌린지 */
  const totalChallenges = challenges.length;

  /* 완료한 챌린지 */
  const completedChallenges = challenges.filter(function (challenge) {
    return challenge.status === "completed";
  });

  const completedCount = completedChallenges.length;

  /* 완주율 */
  let completionRate = 0;

  if (totalChallenges > 0) {
    completionRate = Math.round((completedCount / totalChallenges) * 100);
  }

  /* 모든 챌린지 인증 날짜 */
  let successDates = [];

  challenges.forEach(function (challenge) {
    const participant = getMyParticipant(challenge.challengeId);

    if (!participant) {
      return;
    }

    const records = Array.isArray(participant.checkRecords)
      ? participant.checkRecords
      : [];

    records.forEach(function (record) {
      if (record.success === true && record.recordDate) {
        successDates.push(record.recordDate);
      }
    });
  });

  /* 중복 날짜 제거 */
  successDates = [...new Set(successDates)];

  /* 날짜 순서 정렬 */
  successDates.sort();

  /* 최고 연속 성공 계산 */
  let maxStreak = 0;
  let currentStreak = 0;

  for (let i = 0; i < successDates.length; i++) {
    if (i === 0) {
      currentStreak = 1;
      maxStreak = 1;

      continue;
    }

    const previousDate = new Date(successDates[i - 1] + "T00:00:00");

    const currentDate = new Date(successDates[i] + "T00:00:00");

    previousDate.setHours(0, 0, 0, 0);

    currentDate.setHours(0, 0, 0, 0);

    const difference = Math.round(
      (currentDate - previousDate) / (1000 * 60 * 60 * 24),
    );

    if (difference === 1) {
      currentStreak++;
    } else {
      currentStreak = 1;
    }

    if (currentStreak > maxStreak) {
      maxStreak = currentStreak;
    }
  }

  /* 현재 연속 성공 계산 */
  let streak = 0;

  if (successDates.length > 0) {
    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const sortedDates = successDates.slice().sort().reverse();

    let checkDate = new Date(today);

    const todayText = getDateText(today);

    /* 오늘 성공 기록이 없으면 어제부터 계산 */
    if (sortedDates[0] !== todayText) {
      checkDate.setDate(checkDate.getDate() - 1);
    }

    while (true) {
      const expectedDate = getDateText(checkDate);

      if (successDates.includes(expectedDate)) {
        streak++;

        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        break;
      }
    }
  }

  /* 총 참여 챌린지 표시 */
  statisticItems[0].querySelector("strong").innerHTML =
    totalChallenges + "<span>개</span>";

  /* 완료한 챌린지 표시 */
  statisticItems[1].querySelector("strong").innerHTML =
    completedCount + "<span>개</span>";

  /* 완주율 표시 */
  statisticItems[2].querySelector("strong").innerHTML =
    completionRate + "<span>%</span>";

  /* 현재 연속 성공 표시 */
  statisticItems[3].querySelector("strong").innerHTML =
    streak + "<span>일</span>";

  /* 최고 연속 성공 표시 */
  statisticItems[3].querySelector("small").innerText =
    "최고 " + maxStreak + "일";
}

/* 프로필 수정 버튼 */
const editButton = document.querySelector(".edit-button");

/* 설정 메뉴 */
const settingItems = document.querySelectorAll(".setting-item");

/* 로그아웃 버튼 */
const logoutButton = document.querySelector(".logout");

/* 프로필 수정 */
editButton.addEventListener("click", function () {
  window.location.href = "profile-edit.html";
});

/* 설정 메뉴 */
settingItems.forEach(function (item) {
  item.addEventListener("click", function () {
    const menuName = item.querySelector("span").textContent;

    if (item.classList.contains("logout")) {
      return;
    }

    if (menuName === "프로필 수정") {
      window.location.href = "profile-edit.html";
      return;
    }

    alert(menuName + " 기능은 준비 중입니다.");
  });
});

/* 로그아웃 */
logoutButton.addEventListener("click", async function () {
  const isLogout = confirm("로그아웃하시겠습니까?");

  if (!isLogout) {
    return;
  }

  try {
    const response = await fetch(
      "http://127.0.0.1:8080/api/logout",
      {
        method: "POST",
        credentials: "include",
      },
    );

    if (!response.ok) {
      throw new Error("로그아웃 실패");
    }

    alert("로그아웃되었습니다.");

    window.location.href = "login.html";
  } catch (error) {
    console.error(error);
    alert("로그아웃 중 오류가 발생했습니다.");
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