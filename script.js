// --- 1. ميزة إظهار وإخفاء كلمة المرور ---
// نختار جميع مربعات الاختيار (checkbox) التي لها كلاس معين أو موجودة داخل check_box
const showPassCheckboxes = document.querySelectorAll(
  '.check_box input[type="checkbox"]',
);

showPassCheckboxes.forEach(function (checkbox) {
  checkbox.addEventListener("change", function () {
    // الوصول لجميع حقول كلمة المرور في الصفحة الحالية
    const passwordFields = document.querySelectorAll('input[type="password"]');

    passwordFields.forEach(function (field) {
      // إذا تم تفعيل الاختيار، حول النوع لنص، وإذا ألغي حوله لـ password
      if (checkbox.checked) {
        field.type = "text";
      } else {
        field.type = "password";
      }
    });
  });
});

// --- 2. التحقق من البيانات عند الضغط على الزر ---
// نختار الزرار الموجود داخل الكلاس signin
const actionBtn = document.querySelector(".signin button");

if (actionBtn) {
  actionBtn.addEventListener("click", function () {
    // نختار كل حقول الإدخال في الصفحة
    const inputs = document.querySelectorAll(".login_input input");
    let allValid = true;

    inputs.forEach(function (input) {
      // التأكد أن الحقل ليس فارغاً
      if (input.value.trim() === "") {
        input.style.borderColor = "red"; // تغيير الإطار للأحمر للتنبيه
        allValid = false;
      } else {
        input.style.borderColor = "rgb(10, 120, 118)"; // إعادة اللون الأصلي
      }
    });

    if (allValid) {
      alert("Action Successful!");
      // هنا يمكنك إضافة كود لإرسال البيانات أو الانتقال لصفحة أخرى
    } else {
      alert("Please fill all fields correctly.");
    }
  });
}
