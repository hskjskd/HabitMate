/* 현재 사용자 */
let currentUser = null;

/* 화면 */
const profileImage = document.querySelector(".profile-image");
const emailInput = document.querySelector("#email");
const nicknameInput = document.querySelector("#nickname");
const profileForm = document.querySelector("#profile-form");
const cancelButton = document.querySelector(".cancel-button");

/* 로그인 사용자 조회 */
async function loadCurrentUser() {
  try {
    const response = await fetch("http://127.0.0.1:8080/api/me", {
      credentials: "include",
    });

    if (!response.ok) {
      throw new Error("로그인 사용자 조회 실패");
    }

    currentUser = await response.json();

    if (!currentUser) {
      window.location.href = "login.html";
      return;
    }

    emailInput.value = currentUser.email;
    nicknameInput.value = currentUser.nickname;

    if (currentUser.nickname) {
      profileImage.innerText = currentUser.nickname.charAt(0);
    }
  } catch (error) {
    console.error("사용자 조회 오류:", error);
  }
}

/* 프로필 수정 */
profileForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  const nickname = nicknameInput.value.trim();

  if (!nickname) {
    alert("닉네임을 입력해주세요.");
    return;
  }

  try {
    const response = await fetch(
      "http://127.0.0.1:8080/api/users/" + currentUser.userId,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          nickname: nickname,
        }),
      },
    );

    if (!response.ok) {
      throw new Error("프로필 수정 실패");
    }

    alert("프로필이 수정되었습니다.");

    window.location.href = "my-page.html";
  } catch (error) {
    console.error("프로필 수정 오류:", error);
    alert("프로필 수정 중 오류가 발생했습니다.");
  }
});

/* 취소 */
cancelButton.addEventListener("click", function () {
  window.location.href = "my-page.html";
});

/* 처음 화면 */
loadCurrentUser();