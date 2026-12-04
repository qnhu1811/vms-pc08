/**
 * Login Page Script
 * Handles i18n dictionary, password visibility toggle, login validation, and forgot-password modal.
 */
(function () {
  const EYE_ICON = '<span class="ioc-icon icon-eye" aria-hidden="true"></span>';
  const EYE_OFF_ICON = '<span class="ioc-icon icon-eye-off" aria-hidden="true"></span>';

  const LOGIN_TRANSLATIONS = {
    vi: {
      heroTitle: "Hệ thống Quản lý Tập trung Camera",
      heroDesc:
        "Giám sát Camera tập trung theo thời gian thực trên nền tảng duy nhất",
      feat1: "Dashboard",
      feat2: "Camera",
      feat3: "Giám sát liên tục",
      feat4: "Phát lại, trích xuất video",
      feat5: "Cảnh báo mất kết nối",
      formTitle: "Đăng nhập hệ thống",
      formSub: "Nhập thông tin tài khoản được cấp để tiếp tục.",
      usernameLabel: "Tài khoản",
      usernamePlaceholder: "Nhập tên đăng nhập hoặc email",
      passwordLabel: "Mật khẩu",
      passwordPlaceholder: "Nhập mật khẩu",
      togglePasswordAria: "Ẩn hiện mật khẩu",
      rememberMe: "Ghi nhớ đăng nhập",
      forgotPassword: "Quên mật khẩu?",
      submitBtn: "Đăng nhập",
      forgotTitle: "Khôi phục Mật khẩu",
      forgotSub: "Nhập Email để nhận mã xác thực OTP",
      forgotLabel: "Email / Tên đăng nhập",
      forgotPlaceholder: "Nhập email hoặc tên đăng nhập...",
      cancelBtn: "Hủy",
      sendOtpBtn: "Gửi mã OTP qua Email",
      closeModalAria: "Đóng",
      errEmpty: "Vui lòng nhập đầy đủ tài khoản và mật khẩu.",
      demoLoginSuccess: "Xác thực demo thành công. Kết nối API đăng nhập tại đây.",
      errForgotEmpty: "Vui lòng nhập email hoặc tên đăng nhập.",
      demoOtpSent: "Đã gửi yêu cầu khôi phục mật khẩu (chế độ giao diện mẫu).",
    },
    en: {
      heroTitle: "Centralized Camera Management System",
      heroDesc:
        "Monitor cameras centrally in real time on a single platform",
      feat1: "Dashboard",
      feat2: "Camera",
      feat3: "Continuous monitoring",
      feat4: "Playback & video export",
      feat5: "Disconnection alerts",
      formTitle: "Sign in",
      formSub: "Enter your assigned account credentials to continue.",
      usernameLabel: "Username",
      usernamePlaceholder: "Enter username or email",
      passwordLabel: "Password",
      passwordPlaceholder: "Enter password",
      togglePasswordAria: "Toggle password visibility",
      rememberMe: "Remember me",
      forgotPassword: "Forgot password?",
      submitBtn: "Login",
      forgotTitle: "Reset Password",
      forgotSub: "Enter your email to receive an OTP verification code",
      forgotLabel: "Email / Username",
      forgotPlaceholder: "Enter email or username...",
      cancelBtn: "Cancel",
      sendOtpBtn: "Send OTP via Email",
      closeModalAria: "Close",
      errEmpty: "Please enter both username and password.",
      demoLoginSuccess: "Demo sign-in validated. Connect your auth API here.",
      errForgotEmpty: "Please enter your email or username.",
      demoOtpSent: "Password reset request submitted (UI template mode).",
    },
  };

  function showAlert(el, message, type) {
    if (!el) return;
    el.textContent = message;
    el.className = "login-alert " + (type === "success" ? "login-alert-success" : "login-alert-error");
    el.hidden = false;
  }

  function hideAlert(el) {
    if (!el) return;
    el.hidden = true;
    el.textContent = "";
  }

  document.addEventListener("DOMContentLoaded", function () {
    window.IOCTheme.init();
    window.IOCI18n.init(LOGIN_TRANSLATIONS);

    // Password visibility toggle
    const passwordInput = document.getElementById("password");
    const togglePasswordBtn = document.getElementById("togglePassword");
    if (passwordInput && togglePasswordBtn) {
      togglePasswordBtn.addEventListener("click", function () {
        const isHidden = passwordInput.type === "password";
        passwordInput.type = isHidden ? "text" : "password";
        togglePasswordBtn.innerHTML = isHidden ? EYE_OFF_ICON : EYE_ICON;
      });
    }

    // Login form submission -> navigate directly to Dashboard page
    const loginForm = document.getElementById("loginForm");
    const loginAlert = document.getElementById("loginAlert");
    const submitBtn = document.getElementById("loginSubmitBtn");

    if (loginForm) {
      loginForm.addEventListener("submit", function (e) {
        e.preventDefault();
        hideAlert(loginAlert);

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.innerHTML = '<span class="spinner" aria-hidden="true"></span>';
        }

        window.location.href = "pages/dashboard.html";
      });
    }

    // Forgot Password Modal
    const forgotBtn = document.getElementById("forgotPasswordBtn");
    const modal = document.getElementById("forgotModal");
    const closeModalBtn = document.getElementById("closeForgotModal");
    const cancelModalBtn = document.getElementById("cancelForgotModal");
    const forgotForm = document.getElementById("forgotForm");
    const forgotInput = document.getElementById("forgotAccount");
    const forgotAlert = document.getElementById("forgotAlert");

    function openModal() {
      if (!modal) return;
      hideAlert(forgotAlert);
      modal.hidden = false;
      if (forgotInput) forgotInput.focus();
    }

    function closeModal() {
      if (!modal) return;
      modal.hidden = true;
      if (forgotForm) forgotForm.reset();
      hideAlert(forgotAlert);
    }

    if (forgotBtn) forgotBtn.addEventListener("click", openModal);
    if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);
    if (cancelModalBtn) cancelModalBtn.addEventListener("click", closeModal);

    if (modal) {
      modal.addEventListener("click", function (e) {
        if (e.target === modal) closeModal();
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && modal && !modal.hidden) {
        closeModal();
      }
    });

    if (forgotForm) {
      forgotForm.addEventListener("submit", function (e) {
        e.preventDefault();
        hideAlert(forgotAlert);
        const value = forgotInput ? forgotInput.value.trim() : "";
        if (!value) {
          showAlert(forgotAlert, window.IOCI18n.t("errForgotEmpty"), "error");
          return;
        }
        showAlert(forgotAlert, window.IOCI18n.t("demoOtpSent"), "success");
      });
    }
  });
})();
