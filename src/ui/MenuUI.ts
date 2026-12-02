import Java from "frida-java-bridge";
import { add, CENTER, ObsidianLayout, waitForInit, Composer } from "frida-java-menu";
import { Constants } from "../data/Constants";
import { ObsidianConfig } from "../data/LayoutConfig";
import { Logger } from "../logger/Logger";

import { DebugTab } from "./tabs/DebugTab";
import { MovementTab } from "./tabs/MovementTab";
import { ESPTab } from "./tabs/ESPTab";
import { RolesTab } from "./tabs/RolesTab";
import { ShipTab } from "./tabs/ShipTab";
import { ChatTab } from "./tabs/ChatTab";
import { HostTab } from "./tabs/HostTab";
import { PassiveTab } from "./tabs/PassiveTab";
import { OtherTab } from "./tabs/OtherTab";

export class MenuUI {
    private static readonly tag = "MenuUI";
    static layout: ObsidianLayout;

    static init(): void {
        if (Java.available) {
            Java.perform(() => {
                waitForInit(MenuUI.build);
            });
            Logger.info(`[${this.tag}::init] Initialized`);
        }
    }

    private static build(): void {
        MenuUI.layout = new ObsidianLayout(ObsidianConfig);
        
        // MENÜ İSMİ VE ALT YAZISI
        const title = "Mobilclub"; 
        const desc = "MobilMenü";
        
        const composer = new Composer(title, desc, MenuUI.layout);
        
        // MENÜ LOGOSU
        composer.icon("https://i.hizliresim.com/2cqr1mat.png", "Web");

        DebugTab.draw(MenuUI.layout);
        MovementTab.draw(MenuUI.layout);
        ESPTab.draw(MenuUI.layout);
        RolesTab.draw(MenuUI.layout);
        ShipTab.draw(MenuUI.layout);
        ChatTab.draw(MenuUI.layout);
        HostTab.draw(MenuUI.layout);
        PassiveTab.draw(MenuUI.layout);
        OtherTab.draw(MenuUI.layout);

        composer.show();
    }

    static addCenterText(text: string): void {}
}
