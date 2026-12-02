import { ObsidianConfig as ObsCfg, systemAccentColor } from "frida-java-menu";

export const ObsidianConfig: ObsCfg = {
    color: {
        primaryText: "#000000", // Siyah yazı
        secondaryText: "#333333", // Koyu gri
        buttonBg: "#F0F0F0", // Butonlar açık gri
        layoutBg: "#FFFFFF", // Beyaz arka plan
        collapseBg: "#E0E0E0",
        categoryBg: "#000000", // Kategoriler siyah
        menu: "#F9F9F9", 
        tabFocusedBg: "#000000", // Seçili sekme siyah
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
        hide: "Gizle",     // Hide yerine Gizle
        close: "Kapat",    // Close yerine Kapat
        hideCallback: "Menu gizlendi.",
        killCallback: "Oyun kapatildi."
    }
} as const;
