import { ObsidianConfig as ObsCfg, systemAccentColor } from "frida-java-menu";

export const ObsidianConfig: ObsCfg = {
    color: {
        primaryText: "#000000", 
        secondaryText: "#333333", 
        buttonBg: "#F0F0F0", 
        layoutBg: "#FFFFFF", 
        collapseBg: "#E0E0E0",
        categoryBg: "#000000", 
        menu: "#F9F9F9", 
        tabFocusedBg: "#000000", 
        tabUnfocusedBg: "#CCCCCC", 
        hideFg: "#FF0000",
        closeFg: "#FF0000"
    },
    menu: {
        width: 400, 
        height: 350, 
        x: 100, 
        y: 100,
        cornerRadius: 15 
    },
    icon: {
        size: 60, 
        alpha: 1 
    },
    strings: {
        noOverlayPermission: "Ekranin uzerinde gosterme izni verilmedi!",
        hide: "Gizle",     
        close: "Kapat",    
        hideCallback: "Menu gizlendi.",
        killCallback: "Oyun kapatildi."
    }
} as const;
