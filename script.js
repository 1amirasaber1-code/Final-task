// زر رسالة الترحيب
document.getElementById("welcome-btn").addEventListener("click", function() {
    document.getElementById("welcome-text").textContent = "أهلاً وسهلاً بك! سعدت كثيراً بزيارتك لصفحتي، أتمنى أن ينال التقرير إعجابك.";
  });
  
  // زر تغيير لون الخلفية
  document.getElementById("theme-btn").addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");
  });
  
  // زر إظهار / إخفاء المثال
  document.getElementById("toggle-btn").addEventListener("click", function() {
    document.getElementById("extra-section").classList.toggle("show");
  });