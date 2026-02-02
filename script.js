let squad = [

    { id: 1, name: "Nguyen Van A", goals: 10, position: "FW" },

    { id: 2, name: "Tran Van B", goals: 5,  position: "MF" },

    { id: 3, name: "Le Van C",   goals: 0,  position: "DF" },

    { id: 4, name: "Pham Van D", goals: 12, position: "FW" },

    { id: 5, name: "Dang Van E", goals: 0,  position: "GK" }

];


let choice;

do {
    choice = +prompt(
        "--- FOOTBALL MANAGER PRO ---\n"+
        "1. Xem đội hình\n"+
        "2. Thêm cầu thủ\n"+
        "3. Tìm kiếm (theo ID)\n"+
        "4. Cập nhật bàn thắng\n"+
        "5. Xóa cầu thủ (Chuyển nhượng)\n"+
        "0. Thoát\n"+
        "\n"+
        "\n"+
        "Vui lòng nhập lựa chọn của bạn: ")
    switch (choice) {
        case 1:{
            console.log("=> Danh sách");
            let result = squad.forEach((value) =>{
                console.log(`Mã ${value.id} - ${value.name} : ${value.goals} Bàn  `);
                
            })
            break;
        }

        case 2:{
        
            let newPlayer = {
                id: Math.random(squad.length + 2),
                name: "Đỗ Xuân Tân",
                goals: 40,
                position: "Tiền đạo",
            }


            squad.push(newPlayer)
            console.log(squad);
            
            break;
        }
        case 3:{
           
            let checkID = +prompt("Nhập id cầu thủ muốn xem")
           let result =  squad.find((value) => value.id === checkID) 
    
            if (result){
                console.log(`ID được tìm thấy: ${result.id} - ${result.name} - ${result.goals} - ${result.position} `);
            }else{
                alert("Không tìm thấy id cầu thủ")
            }
                    break;
        }
        case 4:{
            let updateIdGoals = +prompt("Nhập id cầu thủ vừa ghi bàn")
            let result =  squad.find((value) => value.id === updateIdGoals) 
             if (result){
             result.goals += 1
                 console.log(`=> Đã cập nhật bàn thắng cho cầu thủ ${result.name} thành ${result.goals} bàn`);
            
            }else{
                alert("Không tìm thấy id cầu thủ")
            }
            break
        }

        case 5:{
             let checkID = +prompt("Nhập id cầu thủ muốn xóa")
             let result =  squad.findIndex((value) => value.id === checkID) 
    
            if (result !== -1){
                squad.splice(result, 1)
                alert("đã xóa id cầu thủ")
            }else{
                alert("Không tìm thấy id cầu thủ")
            }
            break;
        }

        case 0:{
            alert("Thoát chương trình!!")
            break;
        }
        default:
            alert("Số bạn chọn không hợp lệ!! vui lòng nhập lại số từ (0- 5)")
            break;
    }
} while (choice !== 0);