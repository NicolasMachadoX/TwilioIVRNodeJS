
const phone_tree = {
    label: "audio/Main Menu/Main Menu Greeting.m4a",
    submenu: [
        {
            key: "1",
            label: "audio/Main Menu/Custom Software Dev 1.m4a",
            submenu: [
                {key:'main', audio: "audio/Custom Software Development/Custom Software Menu.m4a"},
                { key: '1', audio: "audio/Custom Software Development/Web app 1.m4a" },
                { key: '2', audio: "audio/Custom Software Development/Mobile 2.m4a" },
                { key: '3', audio: "audio/Custom Software Development/API Dev 3.m4a" },
                { key: '9', audio: "audio/Custom Software Development/Billing 9.m4a" },
                { key: '#', audio: "audio/Custom Software Development/Return #.m4a" },
                { key: '*', audio: "audio/Custom Software Developmen/Repeat star.m4a" }
               
            ]
                
        },
        {
            key: "2",
            label: "audio/Main Menu/Healthcare 2.m4a",
            submenu: [
                {key:'main', audio: "audio/Healthcare Products/Healtcare Main.m4a"},
                { key: '1', audio:"audio/Healthcare Products/Customer Service 1.m4a"},
                { key: '2', audio: "audio/Healthcare Products/Bugs reports 2.m4a" },
                { key: '9', audio: "audio/Healthcare Products/Billing 9.m4a" },
                { key: '#', audio: "audio/Healthcare Products/Return #.m4a" },
                { key: '*', audio: "audio/Healthcare Products/Repeat star.m4a" }
                
            ]
        },
        {
            key: "3",
            label: "audio/Main Menu/Component Prod 3.m4a",
            submenu: [
                { key: 'main', audio: "audio/Component Products/Component Products Main.m4a" },
                { key: '1', audio: "audio/Component Products/component sales 1.m4a" },
                { key: '2', audio: "audio/Component Products/Inventory Capture 2.m4a" },
                { key: '3', audio: "audio/Component Products/Component News 3.m4a" },
                { key: '4', audio: "audio/Component Products/Customer Support 4.m4a" },
                { key: '9', audio: "audio/Component Products/Billing 9.m4a" },
                { key: '#', audio: "audio/Component Products/Return #.m4a" },
                { key: '*', audio: "audio/Component Products/Repeat star.m4a" },
            ]
        },
        {
            key: "4",
            label: "audio/Main Menu/Warehouse prod 4.m4a",
            submenu: [
                { key: 'main', audio: "audio/Warehousing Products/Warehouse Main.m4a" },
                { key: '1', audio: "audio/Warehousing Products/Warehouse mgmt 1.m4a" },
                { key: '2', audio: "audio/Warehousing Products/Inventory tracking 2.m4a" },
                { key: '3', audio: "audio/Warehousing Products/Logistics 3.m4a" },
                { key: '9', audio: "audio/Warehousing Products/Billing 9.m4a" },
                { key: '#', audio: "audio/Warehousing Products/Return #.m4a" },
                { key: '*', audio: "audio/Warehousing Products/Repeat star.m4a" },
            ]
        },
        {
            key: "5",
            label: "audio/Main Menu/Credit Prod 5.m4a",
            submenu: [
                { key: 'main', audio: "audio/Credit Products/Credict Products Main.m4a" },
                { key: '1', audio: "audio/Credit Products/Warehouse mgmt 1.m4a" },
                { key: '2', audio: "audio/Credit Products/Credit Customer Service 2.m4a" },
                { key: '9', audio: "audio/Credit Products/Billing 9.m4a" },
                { key: '#', audio: "audio/Credit Products/Return #.m4a" },
                { key: '*', audio: "audio/Credit Products/Repeat star.m4a" },
            ]
        },
        {
            key: "6",
            label: "audio/Main Menu/News Prod 6.m4a",
            submenu: [
                { key: 'main', audio: "audio/News Products/News Main.m4a" },
                { key: '1', audio: "audio/News Products/Save Newport 1.m4a" },
                { key: '2', audio: "audio/News Products/Component News 2.m4a" },
                { key: '3', audio: "audio/News Products/Ads 3.m4a" },
                { key: '9', audio: "audio/News Products/Billing 9.m4a" },
                { key: '#', audio: "audio/News Products/Return #.m4a" },
                { key: '*', audio: "audio/News Products/Repeat star.m4a" },
            ]
        },
        {
            key: "7",
            label: "audio/Main Menu/Traffic Tix and Registration 7.m4a",
            submenu: [
                { key: 'main', audio: "audio/Traffic ticket disputes and license plate registration/Traffic Ticket- License Main.m4a" },
                { key: '1', audio: "audio/Traffic ticket disputes and license plate registration/Traffict Ticket 1.m4a" },
                { key: '2', audio: "audio/Traffic ticket disputes and license plate registration/License Plate 2.m4a" },
                { key: '3', audio: "audio/Traffic ticket disputes and license plate registration/Ads 3.m4a" },
                { key: '9', audio: "audio/Traffic ticket disputes and license plate registration/Billing 9.m4a" },
                { key: '#', audio: "audio/Traffic ticket disputes and license plate registration/Return #.m4a" },
                { key: '*', audio: "audio/Traffic ticket disputes and license plate registration/Repeat star.m4a" },
            ]
        },
        {
            key: "8",
            label: "audio/Main Menu/Pet Products 8.m4a",
            submenu: [
                { key: 'main', audio: "audio/Pet Products/Pet Products Main.m4a" },
                { key: '1', audio: "audio/Pet Products/Register Pet 1.m4a" },
                { key: '9', audio: "audio/Pet Products/Billing 9.m4a" },
                { key: '#', audio: "audio/Pet Products/Return #.m4a" },
                { key: '*', audio: "audio/Pet Products/Repeat star.m4a" },
            ]
        },
        {
            key: "9",
            label: "audio/Main Menu/Billing 9.m4a",
        },
        {
            key: "#",
            label: "audio/Main Menu/Hear menu #.m4a",
        }
    ]
};





const submenuActions = {
    // Custom Software Development
    "1.1": () => callNumber("+573000000000", "Web application selected."),
    "1.2": () => callNumber("+573000000000", "Mobile application selected."),
    "1.3": () => callNumber("+573000000000", "API development selected."),
    "1.9": () => callNumber("+573000000000", "Returning to the main menu from Custom Software Development."),

    // Healthcare Products
    "2.9": () => callNumber("+573000000000", "Billing for Healthcare Products selected."),
    "2.0": () => callNumber("+573000000000", "Waiting for a representative for Healthcare Products."),

    // Component Products
    "3.1": () => callNumber("+573000000000", "ComponentCRM sales selected."),
    "3.2": () => callNumber("+573000000000", "InventoryCapture selected."),
    "3.3": () => callNumber("+573000000000", "Customer support for Component Products selected."),

    // Warehousing Products
    "4.1": () => callNumber("+573000000000", "Warehouse management systems selected."),
    "4.2": () => callNumber("+573000000000", "Inventory tracking software selected."),
    "4.3": () => callNumber("+573000000000", "Logistics solutions selected."),
    "4.9": () => callNumber("+573000000000", "Returning to the main menu from Warehousing Products."),

    // Credit Products
    "5.1": () => callNumber("+573000000000", "Credit Products sales selected."),
    "5.2": () => callNumber("+573000000000", "Customer service for Credit Products selected."),

    // News Products
    "6.1": () => callNumber("+573000000000", "SaveNewport selected."),
    "6.2": () => callNumber("+573000000000", "Component News selected."),

    // Traffic Ticket Disputes and License Plate Registration
    "7.1": () => callNumber("+573000000000", "Traffic tickets selected."),
    "7.2": () => callNumber("+573000000000", "License plates selected."),

    // Pet Products
    "8.1": () => callNumber("+573000000000", "Registering an animal as an emotional support animal selected."),
    "8.2": () => callNumber("+573000000000", "Pet health monitoring selected."),
    "8.3": () => callNumber("+573000000000", "Pet insurance selected."),
    "8.4": () => callNumber("+573000000000", "Pet supplies selected."),

    // Main Menu Shortcuts
    "0": () => callNumber("+573000000000", "Operator assistance selected."),
    "9": () => callNumber("+573000000000", "Billing selected."),
};

module.exports = phone_tree,submenuActions;
