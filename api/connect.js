import mysql from "mysql"

export const db = mysql.createConnection({
  
  host:"localhost",
  user:"root",
  password:"",
  database:"social"
})
db.connect((err) => {
  if (err) {
    console.error("❌ Kết nối MySQL thất bại:", err);
    return;
  }
  console.log("✅ Đã kết nối MySQL thành công!");
});
