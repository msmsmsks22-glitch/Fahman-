<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>إنشاء حساب - فهمان Ai</title>
  <style>
    body {
      background-color: #fff;
      color: #000;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 100vh;
      padding: 0 15px;
    }
    .container {
      width: 320px;
      display: flex;
      flex-direction: column;
      gap: 15px;
      align-items: center;
    }
    input {
      width: 100%;
      padding: 12px;
      border: 1.5px solid #333;
      border-radius: 6px;
      font-size: 16px;
    }
    button.register-btn {
      width: 100%;
      padding: 12px;
      background-color: transparent;
      border: 1.5px solid #000;
      color: #000;
      font-size: 18px;
      font-weight: 600;
      border-radius: 6px;
      cursor: pointer;
    }
    button.register-btn:hover {
      background-color: #000;
      color: #fff;
    }
    .google-btn {
      background: #000;
      color: #fff;
      border: none;
      padding: 12px;
      border-radius: 6px;
      width: 100%;
      font-size: 16px;
      font-weight: 600;
      margin-top: 10px;
      cursor: pointer;
    }
  </style>
</head>
<body>
  <div class="container">
    <h2>إنشاء حساب جديد</h2>
    <input type="email" id="email" placeholder="البريد الإلكتروني" />
    <input type="password" id="password" placeholder="كلمة السر" />
    <button class="register-btn" onclick="register()">إنشاء</button>
    <button class="google-btn" onclick="registerWithGoogle()">إنشاء عبر Google</button>
  </div>

  <script>
    function register() {
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value.trim();

      if (!email || !password) {
        alert("يرجى إدخال البريد الإلكتروني وكلمة السر");
        return;
      }

      let users = JSON.parse(localStorage.getItem("users")) || [];

      const existingUser = users.find(user => user.email === email);
      if (existingUser) {
        alert("هذا البريد مستخدم مسبقاً!");
        return;
      }

      users.push({ email, password, remainingQuestions: 10 });
      localStorage.setItem("users", JSON.stringify(users));

      alert("تم إنشاء الحساب بنجاح، يمكنك الآن تسجيل الدخول");
      window.location.href = "login.html"; // توجّه المستخدم لصفحة تسجيل الدخول
    }

    function registerWithGoogle() {
      alert("تمت محاكاة إنشاء حساب عبر Google (سيتم الربط لاحقًا)");
    }
  </script>
</body>
</html>
