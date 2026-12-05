
let listMenu = [
    "Nasi Goreng","Cap Jay","Kwetiaw","Fuyung Hai"
]
let newlistMenu = []
// Build-in Method
function addMenu(menu) {
    listMenu.push(menu)
}

function delChangeMenu(menuId,newNameMenu) {
        listMenu.splice(menuId,1,newNameMenu)
        console.log("Successfull Change Name of Menu")
}
//Manual
function addMenuM(menu) {
    newlistMenu = [
        ...listMenu,
        menu
    ]

}

function delChangeMenuM(menuId,newNameMenu) {
        for ( let x = 0; x < listMenu.length; x++) {
            if (x == menuId) {
                newlistMenu = [
                    ...listMenu
                ]
                newlistMenu[x] = newNameMenu
             }
        }
            console.log("Successfull Change Name of Menu")
}

// addMenuM("Mie Goreng")
delChangeMenuM(1,3)
for (let x = 0; x < newlistMenu.length; x++){
    console.log((x+1) + " " + newlistMenu[x])
    }