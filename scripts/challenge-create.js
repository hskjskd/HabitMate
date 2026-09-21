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

/* 카테고리 선택 */

const categoryItems = document.querySelectorAll(".category-item");
const customGoalForm = document.querySelector(".custom-goal-form");

categoryItems.forEach(function (item) {
  item.addEventListener("click", function () {
    categoryItems.forEach(function (category) {
      category.classList.remove("active");
    });

    item.classList.add("active");

    const category = item.dataset.category;

    if (category === "custom") {
      customGoalForm.style.display = "block";
    } else {
      customGoalForm.style.display = "none";
    }
  });
});

/* 목표 설정 */

const goalValue = document.querySelector('input[name="goalValue"]');
const goalUnit = document.querySelector('select[name="goalUnit"]');

/* 제목 글자 수 */

const titleInput = document.querySelector('input[name="title"]');
const titleCount = document.querySelector(".title-count");

titleInput.addEventListener("input", function () {
  titleCount.innerText = titleInput.value.length;
});

/* 목표 설명 글자 수 */

const descriptionInput = document.querySelector('textarea[name="description"]');

const descriptionCount = document.querySelector(".description-count");

descriptionInput.addEventListener("input", function () {
  descriptionCount.innerText = descriptionInput.value.length;
});

/* 시작일, 종료일 */

const startDate = document.querySelector('input[name="startDate"]');
const endDate = document.querySelector('input[name="endDate"]');

/* 기간 선택 */

const periodButtons = document.querySelectorAll(".period-list button");

let selectedPeriod = null;

periodButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    if (button.classList.contains("active")) {
      button.classList.remove("active");

      selectedPeriod = null;
      endDate.value = "";

      return;
    }

    periodButtons.forEach(function (item) {
      item.classList.remove("active");
    });

    button.classList.add("active");

    selectedPeriod = parseInt(button.innerText, 10);

    if (startDate.value !== "") {
      updateEndDate();
    }
  });
});

/* 시작일 변경 */

startDate.addEventListener("change", function () {
  if (selectedPeriod !== null) {
    updateEndDate();
  }
});

/* 종료일 직접 변경 */

endDate.addEventListener("change", function () {
  if (startDate.value === "" || endDate.value === "") {
    return;
  }

  periodButtons.forEach(function (button) {
    button.classList.remove("active");
  });

  selectedPeriod = null;
});

/* 종료일 자동 계산 */

function updateEndDate() {
  if (startDate.value === "" || selectedPeriod === null) {
    return;
  }

  const date = new Date(startDate.value + "T00:00:00");

  date.setDate(date.getDate() + selectedPeriod - 1);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  endDate.value = year + "-" + month + "-" + day;
}

/* 실제 챌린지 기간 계산 */

function calculatePeriod(start, end) {
  const startValue = new Date(start + "T00:00:00");
  const endValue = new Date(end + "T00:00:00");

  const difference = endValue - startValue;

  const dayMilliseconds = 1000 * 60 * 60 * 24;

  return Math.floor(difference / dayMilliseconds) + 1;
}

/* 도전 방식 */

const participationOptions = document.querySelectorAll(".participation-option");

const inviteSection = document.querySelector(".invite-section");

const soloRewardSection = document.querySelector(".solo-reward-section");

const groupPenaltySection = document.querySelector(".group-penalty-section");

let selectedMode = "solo";

participationOptions.forEach(function (button) {
  button.addEventListener("click", function () {
    participationOptions.forEach(function (item) {
      item.classList.remove("active");
    });

    button.classList.add("active");

    selectedMode = button.dataset.mode;

    if (selectedMode === "solo") {
      soloRewardSection.style.display = "block";
      groupPenaltySection.style.display = "none";
      inviteSection.style.display = "none";
    } else {
      soloRewardSection.style.display = "none";
      groupPenaltySection.style.display = "block";
      inviteSection.style.display = "block";
    }
  });
});

/* 성공 보상, 실패 약속 선택 */

const rewardOptions = document.querySelectorAll(".reward-option");

rewardOptions.forEach(function (button) {
  button.addEventListener("click", function () {
    const rewardList = button.closest(".reward-option-list");

    const buttons = rewardList.querySelectorAll(".reward-option");

    buttons.forEach(function (item) {
      item.classList.remove("active");
    });

    button.classList.add("active");

    const section = button.closest(
      ".solo-reward-section, .group-penalty-section",
    );

    const customInput = section.querySelector(".custom-reward-input");

    if (button.classList.contains("custom-reward-option")) {
      customInput.style.display = "block";
    } else {
      customInput.style.display = "none";
    }
  });
});

/* 랜덤 초대 코드 생성 */

function createInviteCode() {
  const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

  let randomCode = "";

  for (let i = 0; i < 6; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);

    randomCode += characters[randomIndex];
  }

  return "HABIT" + randomCode;
}

/* 초대 코드 중복 확인 */

function createUniqueInviteCode() {
  const challenges = JSON.parse(localStorage.getItem("challenges")) || [];

  let inviteCode = createInviteCode();

  let isDuplicate = challenges.some(function (challenge) {
    return challenge.inviteCode === inviteCode;
  });

  while (isDuplicate) {
    inviteCode = createInviteCode();

    isDuplicate = challenges.some(function (challenge) {
      return challenge.inviteCode === inviteCode;
    });
  }

  return inviteCode;
}

/* 챌린지 생성 */

const challengeForm = document.querySelector(".challenge-form");

challengeForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  if (titleInput.value.trim() === "") {
    alert("챌린지 제목을 입력해주세요.");
    return;
  }

  const activeCategory = document.querySelector(".category-item.active");

  if (!activeCategory) {
    alert("카테고리를 선택해주세요.");
    return;
  }

  const selectedCategory = activeCategory.dataset.category;

  let customGoalValue = "";

  if (selectedCategory === "custom") {
    const customGoal = document.querySelector('input[name="customGoal"]');

    if (customGoal.value.trim() === "") {
      alert("나만의 목표를 입력해주세요.");
      return;
    }

    customGoalValue = customGoal.value.trim();
  }

  const selectedGoalValue = Number(goalValue.value);

  if (
    goalValue.value === "" ||
    Number.isNaN(selectedGoalValue) ||
    selectedGoalValue <= 0
  ) {
    alert("나의 목표를 설정해주세요.");
    return;
  }

  if (startDate.value === "") {
    alert("챌린지 시작일을 선택해주세요.");
    return;
  }

  if (endDate.value === "") {
    alert("챌린지 종료일을 선택해주세요.");
    return;
  }

  const period = calculatePeriod(startDate.value, endDate.value);

  if (period <= 0) {
    alert("종료일은 시작일 이후로 설정해주세요.");
    return;
  }

  let categoryIcon = "🎯";

  if (selectedCategory === "exercise") {
    categoryIcon = "🏃";
  } else if (selectedCategory === "diet") {
    categoryIcon = "🥗";
  } else if (selectedCategory === "water") {
    categoryIcon = "💧";
  } else if (selectedCategory === "sleep") {
    categoryIcon = "🌙";
  } else if (selectedCategory === "custom") {
    categoryIcon = "✏️";
  }

  let reward = "";
  let promise = "";

  if (selectedMode === "solo") {
    const selectedReward = soloRewardSection.querySelector(
      ".reward-option.active",
    );

    if (
      selectedReward &&
      selectedReward.classList.contains("custom-reward-option")
    ) {
      const customReward = document.querySelector(
        'input[name="soloCustomReward"]',
      );

      reward = customReward.value.trim();
    } else if (selectedReward) {
      reward = selectedReward.innerText.trim();
    }
  } else {
    const selectedPromise = groupPenaltySection.querySelector(
      ".reward-option.active",
    );

    if (
      selectedPromise &&
      selectedPromise.classList.contains("custom-reward-option")
    ) {
      const customPromise = document.querySelector(
        'input[name="togetherCustomPromise"]',
      );

      promise = customPromise.value.trim();
    } else if (selectedPromise) {
      promise = selectedPromise.innerText.trim();
    }
  }

  let inviteCode = null;

  if (selectedMode === "together") {
    inviteCode = createUniqueInviteCode();
  }

  const challengeData = {
    creatorUserId: currentUserId,
    title: titleInput.value.trim(),
    description: descriptionInput.value.trim(),
    category: selectedCategory,
    icon: categoryIcon,
    customGoal: customGoalValue || null,
    goalUnit: goalUnit.value,
    period: period,
    startDate: startDate.value,
    endDate: endDate.value,
    mode: selectedMode,
    reward: reward || null,
    promise: promise || null,
    inviteCode: inviteCode,
  };

  try {
    const response = await fetch("http://127.0.0.1:8080/api/challenges", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(challengeData),
    });

    if (!response.ok) {
      throw new Error(
        "챌린지 생성에 실패했습니다. 상태 코드: " + response.status,
      );
    }

    const savedChallenge = await response.json();

    console.log("저장된 챌린지:", savedChallenge);

    const participantData = {
      challengeId: savedChallenge.challengeId,
      userId: currentUserId,
      role: "owner",
      personalGoal: selectedGoalValue,
      goalUnit: goalUnit.value,
    };

    const participantResponse = await fetch(
      "http://127.0.0.1:8080/api/challenge-participants",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(participantData),
      },
    );

    if (!participantResponse.ok) {
      throw new Error(
        "챌린지 참여자 등록에 실패했습니다. 상태 코드: " +
          participantResponse.status,
      );
    }

    const savedParticipant = await participantResponse.json();

    console.log("저장된 참여자:", savedParticipant);

    if (selectedMode === "together") {
      alert("챌린지가 만들어졌어요!\n초대 코드 : " + inviteCode);
    } else {
      alert("챌린지가 만들어졌어요!");
    }

    location.href = "challenge-list.html";
  } catch (error) {
    console.error("챌린지 생성 오류:", error);

    alert("챌린지를 만드는 중 오류가 발생했습니다.");
  }
});

/* 처음 화면 설정 */

customGoalForm.style.display = "none";
soloRewardSection.style.display = "block";
groupPenaltySection.style.display = "none";
inviteSection.style.display = "none";

periodButtons.forEach(function (button) {
  button.classList.remove("active");
});

selectedPeriod = null;

document.querySelectorAll(".custom-reward-input").forEach(function (input) {
  input.style.display = "none";
});

/* 처음 실행 */

async function init() {
  const isLogin = await loadCurrentUser();


  if (!isLogin) {
    return;
  }
}


init();