let luaChon;
let tenNguoiDung = "";
let tuoiNguoiDung = "";

do {
    luaChon = parseInt(prompt(
        "--- MENU CHƯƠNG TRÌNH ---\n" +
        "1. Nhập tên\n" +
        "2. Nhập tuổi\n" +
        "3. In tên và tuổi\n" +
        "4. In bảng cửu chương\n" +
        "5. Kiểm tra chẵn/lẻ\n" +
        "6. Tính tổng từ 1 đến N\n" +
        "7. In dãy số vừa nhập\n" +
        "8. Kiểm tra số nguyên tố\n" +
        "9. Đảo ngược chuỗi\n" +
        "10. Thoát\n" +
        "Vui lòng nhập lựa chọn của bạn (1-10):"
    ));

    switch (luaChon) {
        case 1:
            tenNguoiDung = prompt("Mời bạn nhập tên:");
            break;
        case 2:
            tuoiNguoiDung = prompt("Mời bạn nhập tuổi:");
            break;
        case 3:
            if (tenNguoiDung === "" || tuoiNguoiDung === "") {
                alert("Bạn chưa nhập đủ thông tin tên hoặc tuổi!");
            } else {
                alert("Thông tin người dùng: " + tenNguoiDung + " - " + tuoiNguoiDung + " tuổi.");
            }
            break;
        case 4:
            let soBCC = parseInt(prompt("Bạn muốn in bảng cửu chương mấy?"));
            let bccStr = "";
            for (let i = 1; i <= 10; i++) {
                bccStr += `${soBCC} x ${i} = ${soBCC * i}\n`;
            }
            alert(bccStr);
            break;
        case 5:
            let soCL = parseInt(prompt("Nhập số cần kiểm tra:"));
            alert(soCL % 2 === 0 ? soCL + " là số chẵn" : soCL + " là số lẻ");
            break;
        case 6:
            let N = parseInt(prompt("Nhập N để tính tổng từ 1 đến N:"));
            let tong = 0;
            for (let i = 1; i <= N; i++) {
                tong += i;
            }
            alert("Tổng từ 1 đến " + N + " là: " + tong);
            break;
        case 7:
            let daySo = prompt("Nhập dãy số (cách nhau bởi dấu phẩy):");
            alert("Dãy số bạn vừa nhập: " + daySo);
            break;
        case 8:
            let soNT = parseInt(prompt("Nhập số để kiểm tra số nguyên tố:"));
            let laSoNT = true;
            if (soNT < 2) laSoNT = false;
            for (let i = 2; i <= Math.sqrt(soNT); i++) {
                if (soNT % i === 0) {
                    laSoNT = false;
                    break;
                }
            }
            alert(laSoNT ? soNT + " là số nguyên tố" : soNT + " không phải số nguyên tố");
            break;
        case 9:
            let chuoi = prompt("Nhập chuỗi cần đảo ngược:");
            let chuoiDaoNguoc = chuoi.split("").reverse().join("");
            alert("Chuỗi đảo ngược: " + chuoiDaoNguoc);
            break;
        case 10:
            alert("Cảm ơn bạn đã sử dụng chương trình. Tạm biệt!");
            break;
        default:
            alert("Lựa chọn không hợp lệ, vui lòng nhập lại!");
    }
} while (luaChon !== 10);