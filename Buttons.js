const sharp = require("sharp");

const thumbnail = await sharp("./media/menu.jpg")
    .resize(300, 300)
    .jpeg({ quality: 90 })
    .toBuffer();

await sock.sendMessage(m.chat, {
    buttonsMessage: {
        locationMessage: {
            degreesLatitude: 0,
            degreesLongitude: 0,
            name,
            address: "Title Address",
            jpegThumbnail: thumbnail
        },
        contentText: "Teks",
        footerText: "Footer",
        buttons: [
            {
                buttonId: "menu",
                buttonText: {
                    displayText: " MENU"
                },
                type: 1,
                nativeFlowInfo: {
                    name: "single_select",
                    paramsJson: JSON.stringify({
                        title: "Lihat List Menu",
                        sections: [
                            {
                                title: "Menu List",
                                highlight_label: name,
                                rows: [
                                    {
                                        title: "All",
                                        description: "Semua menu",
                                        id: ".menu all"
                                    },
                                    {
                                        title: "Menu",
                                        description: "Menu utama",
                                        id: ".menu list"
                                    },
                                    {
                                        title: "Main",
                                        description: "Main menu",
                                        id: ".menu main"
                                    },
                                    {
                                        title: "RestApi",
                                        description: "Menu RestApi",
                                        id: ".menu restapi"
                                    },
                                    {
                                        title: "Owner",
                                        description: "Menu Owner",
                                        id: ".menu owner"
                                    },
                                    {
                                        title: "Group",
                                        description: "Menu Group",
                                        id: ".menu group"
                                    },
                                    {
                                        title: "AI",
                                        description: "Menu AI",
                                        id: ".menu ai"
                                    },
                                    {
                                        title: "Download",
                                        description: "Menu Download",
                                        id: ".menu download"
                                    },
                                    {
                                        title: "Search",
                                        description: "Menu Search",
                                        id: ".menu search"
                                    },
                                    {
                                        title: "Tools",
                                        description: "Menu Tools",
                                        id: ".menu tools"
                                    },
                                    {
                                        title: "Edit Image",
                                        description: "Menu Edit Image",
                                        id: ".menu editimg"
                                    },
                                    {
                                        title: "Ephoto",
                                        description: "Menu Ephoto",
                                        id: ".menu ephoto"
                                    },
                                    {
                                        title: "Maker",
                                        description: "Menu Maker",
                                        id: ".menu maker"
                                    },
                                    {
                                        title: "Convert",
                                        description: "Menu Convert",
                                        id: ".menu convert"
                                    },
                                    {
                                        title: "Asupan",
                                        description: "Menu Asupan",
                                        id: ".menu asupan"
                                    },
                                    {
                                        title: "NSFW",
                                        description: "Menu NSFW",
                                        id: ".menu nsfw"
                                    },
                                    {
                                        title: "Install",
                                        description: "Menu Install",
                                        id: ".menu install"
                                    },
                                    {
                                        title: "Panel",
                                        description: "Menu Panel",
                                        id: ".menu panel"
                                    },
                                    {
                                        title: "Primbon",
                                        description: "Menu Primbon",
                                        id: ".menu primbon"
                                    },
                                    {
                                        title: "Fun",
                                        description: "Menu Fun",
                                        id: ".menu fun"
                                    },
                                    {
                                        title: "Quotes",
                                        description: "Menu Quotes",
                                        id: ".menu quotes"
                                    },
                                    {
                                        title: "Linode",
                                        description: "Menu Linode",
                                        id: ".menu linode"
                                    },
                                    {
                                        title: "Genshin",
                                        description: "Menu Genshin",
                                        id: ".menu genshin"
                                    },
                                    {
                                        title: "github",
                                        description: "Menu github",
                                        id: ".menu github"
                                    },
                                    {
                                        title: "Digitalo",
                                        description: "Menu Digitalo",
                                        id: ".menu digitalo"
                                    },
                                    {
                                        title: "PPOB",
                                        description: "Menu PPOB",
                                        id: ".menu ppob"
                                    },
                                    {
                                        title: "Enc",
                                        description: "Menu Enc",
                                        id: ".menu enc"
                                    },
                                    {
                                        title: "Game",
                                        description: "Menu Game",
                                        id: ".menu game"
                                    },
                                    {
                                        title: "Playground",
                                        description: "Menu playground",
                                        id: ".menu playground"
                                    },
                                    {
                                        title: "RPG",
                                        description: "Menu RPG",
                                        id: ".menu rpg"
                                    },
                                    {
                                        title: "ESM",
                                        description: "Menu ESM",
                                        id: ".menu esm"
                                    },
                                    {
                                        title: "CJS",
                                        description: "Menu CJS",
                                        id: ".menu cjs"
                                    },
                                    {
                                        title: "TS",
                                        description: "Menu TS",
                                        id: ".menu ts"
                                    },
                                    {
                                        title: "Case",
                                        description: "Menu Case",
                                        id: ".menu case"
                                    }
                                ]
                            }
                        ]
                    })
                }
            },
            {
                buttonId: ".owner",
                buttonText: {
                    displayText: "Owner"
                },
                type: 1
            }
        ],
        headerType: 6,
        viewOnce: true
    }
});