function checkLogin() {
    var user = document.getElementById("username").value;
    var pass = document.getElementById("password").value;
    var errorLabel = document.getElementById("error-msg");

    // ตรวจสอบรหัสผ่าน (admin / admin)
    if (user === "admin" && pass === "admin") {
        errorLabel.innerText = ""; // ล้างข้อความผิดพลาด
        showMenu(); // ไปหน้าเมนู 4 ช่อง
    } else {
        // ถ้าผิด ให้แสดงตัวหนังสือสีแดง
        errorLabel.innerText = "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง!";
    }
}

function showMenu() {
    var mainContent = document.getElementById("main-content");
    mainContent.style.maxWidth = "500px";

    mainContent.innerHTML = `
        <h3>Main Menu</h3>
        <div class="menu-grid">
            <div class="menu-card" onclick="showSubPage('Order')">Order</div>
            <div class="menu-card" onclick="showSubPage('Stock')">Stock</div>
            <div class="menu-card" onclick="showSubPage('Waste MNG & ANA')">Waste MNG & ANA</div>
            <div class="menu-card" onclick="showSubPage('Journal')">Journal</div>
        </div>
        <button onclick="location.reload()" style="background:#95a5a6; margin-top:20px;">Logout</button>
    `;
}

function showSubPage(title) {
    var mainContent = document.getElementById("main-content");
    
    // หน้าโล่งๆ ของแต่ละเมนู
    mainContent.innerHTML = `
        <h2>${title}</h2>
        <div style="height: 200px; display: flex; align-items: center; justify-content: center; border: 1px dashed #ccc; margin: 20px 0; border-radius: 10px; color: #999;">
            หน้าต่างว่าง (${title})
        </div>
        <button onclick="showMenu()" style="background:#3498db;">กลับไปหน้าเมนู</button>
    `;
}

document.addEventListener("keypress", function(event) {
    // เช็คว่าหน้าปัจจุบันมีช่องกรอก Username อยู่ไหม (ป้องกันการทำงานผิดหน้า)
    var loginBox = document.getElementById("username");
    
    if (loginBox && event.key === "Enter") {
        checkLogin();
    }
});