const listMenu = [
    "Nasi Goreng","Cap Jay","Kwetiaw","Fuyung Hai"
]

function add_menu(menu) {
    listMenu.push(menu)
}

function del_change_menu(choice,menu_id,new_name_menu) {
    switch (choice) {
        case 1:
            listMenu.splice(menu_id,1)
            console.log("Menu Successfull Delete!!!!")
        case 2:
            listMenu.splice(menu_id,1,new_name_menu)
            console.log("Successfull Change Name of Menu")

    }
}
add_menu("Mie Goreng")
del_change_menu(2,0,"Fried Rice")
for (let x = 0; x < listMenu.length; x++){
        console.log((x+1) + " " + listMenu[x])
    }